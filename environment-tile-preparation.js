/* BBP Core v3.11.23 — production Environment tile asset pipeline.
   Every imported or migrated Environment image can be staged, previewed, tiled,
   resumed, restored, and cleaned through this single IndexedDB-backed source. */
(() => {
  'use strict';

  const active = typeof indexedDB !== 'undefined';
  const DB_NAME = 'bbp-environment-tile-assets-422';
  const LEGACY_TEST_DB_NAME = 'bbp-environment-tile-assets-420';
  const DB_VERSION = 1;
  const TILE_SIZE = 512;
  const TILE_OVERLAP = 2;
  const PREVIEW_MAX_DIMENSION = 1024;
  const PREFERRED_INITIAL_LEVEL_DIMENSION = 2048;
  // Keep the persisted asset-format version stable so v3.11.22 pyramids remain reusable.
  const VERSION = '3.11.22-production-tile-assets-v1';
  const OVERVIEW_PROCESSING_VERSION = 'rounded-alpha-feather-v3';
  const manifestReferences = new Map();
  const jobs = new Map();
  const canceledManifestIds = new Set();
  const mainThreadTasks = new Map();
  const workerCancellationWaiters = new Map();
  let databasePromise = null;
  let worker = null;
  let workerUnavailable = false;
  let prunePromise = null;
  let pendingPruneReferences = null;
  let lastPruneSignature = null;

  // v3.11.21 used a query-gated test database. It has no production references
  // and can otherwise remain in browser storage after the fixture is removed.
  if(active){
    try{
      const legacyDelete = indexedDB.deleteDatabase(LEGACY_TEST_DB_NAME);
      legacyDelete.addEventListener('error', () => {}, { once:true });
    }catch{}
  }

  const dispatch = (name, detail) => window.dispatchEvent(new CustomEvent(name, { detail }));

  const requestResult = request => new Promise((resolve, reject) => {
    request.addEventListener('success', () => resolve(request.result), { once:true });
    request.addEventListener('error', () => reject(request.error || new Error('IndexedDB request failed.')), { once:true });
  });

  const transactionDone = transaction => new Promise((resolve, reject) => {
    transaction.addEventListener('complete', resolve, { once:true });
    transaction.addEventListener('abort', () => reject(transaction.error || new Error('IndexedDB transaction aborted.')), { once:true });
    transaction.addEventListener('error', () => reject(transaction.error || new Error('IndexedDB transaction failed.')), { once:true });
  });

  const openDatabase = async () => {
    if(databasePromise) return databasePromise;
    databasePromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.addEventListener('upgradeneeded', () => {
        const database = request.result;
        if(!database.objectStoreNames.contains('sources')) database.createObjectStore('sources', { keyPath:'id' });
        if(!database.objectStoreNames.contains('manifests')) database.createObjectStore('manifests', { keyPath:'id' });
        if(!database.objectStoreNames.contains('tiles')){
          const tiles = database.createObjectStore('tiles', { keyPath:'key' });
          tiles.createIndex('manifestId', 'manifestId', { unique:false });
        }
      });
      request.addEventListener('success', () => resolve(request.result), { once:true });
      request.addEventListener('error', () => reject(request.error || new Error('Unable to open tile database.')), { once:true });
    });
    return databasePromise;
  };

  const getRecord = async (storeName, key) => {
    const database = await openDatabase();
    const transaction = database.transaction(storeName, 'readonly');
    const result = await requestResult(transaction.objectStore(storeName).get(key));
    await transactionDone(transaction);
    return result || null;
  };

  const putRecord = async (storeName, value) => {
    const database = await openDatabase();
    const transaction = database.transaction(storeName, 'readwrite');
    transaction.objectStore(storeName).put(value);
    await transactionDone(transaction);
  };

  const deleteRecord = async (storeName, key) => {
    const database = await openDatabase();
    const transaction = database.transaction(storeName, 'readwrite');
    transaction.objectStore(storeName).delete(key);
    await transactionDone(transaction);
  };

  const getAllKeys = async storeName => {
    const database = await openDatabase();
    const transaction = database.transaction(storeName, 'readonly');
    const keys = await requestResult(transaction.objectStore(storeName).getAllKeys());
    await transactionDone(transaction);
    return (keys || []).map(String);
  };

  const deleteTilesForManifest = async manifestId => {
    const database = await openDatabase();
    const transaction = database.transaction('tiles', 'readwrite');
    const store = transaction.objectStore('tiles');
    const index = store.index('manifestId');
    await new Promise((resolve, reject) => {
      const cursorRequest = index.openKeyCursor(IDBKeyRange.only(manifestId));
      cursorRequest.addEventListener('success', () => {
        const cursor = cursorRequest.result;
        if(!cursor){ resolve(); return; }
        store.delete(cursor.primaryKey);
        cursor.continue();
      });
      cursorRequest.addEventListener('error', () => reject(cursorRequest.error || new Error('Unable to delete prepared tiles.')), { once:true });
    });
    await transactionDone(transaction);
  };

  const getTileKeysForManifest = async manifestId => {
    const database = await openDatabase();
    const transaction = database.transaction('tiles', 'readonly');
    const index = transaction.objectStore('tiles').index('manifestId');
    const keys = new Set();
    await new Promise((resolve, reject) => {
      const cursorRequest = index.openKeyCursor(IDBKeyRange.only(String(manifestId)));
      cursorRequest.addEventListener('success', () => {
        const cursor = cursorRequest.result;
        if(!cursor){ resolve(); return; }
        keys.add(String(cursor.primaryKey));
        cursor.continue();
      });
      cursorRequest.addEventListener('error', () => reject(cursorRequest.error || new Error('Unable to inspect prepared tiles.')), { once:true });
    });
    await transactionDone(transaction);
    return keys;
  };

  const blobToDataUrl = blob => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener('load', () => resolve(String(reader.result || '')), { once:true });
    reader.addEventListener('error', () => reject(reader.error || new Error('Unable to read preview image.')), { once:true });
    reader.readAsDataURL(blob);
  });

  const canvasToBlob = (canvas, type, quality) => new Promise((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Unable to encode Environment preview.')), type, quality);
  });

  const decodeBlob = async blob => {
    if(typeof createImageBitmap === 'function'){
      const bitmap = await createImageBitmap(blob, { imageOrientation:'from-image' });
      return {
        image:bitmap,
        width:bitmap.width,
        height:bitmap.height,
        release:() => bitmap.close?.()
      };
    }
    const url = URL.createObjectURL(blob);
    const image = new Image();
    image.decoding = 'async';
    await new Promise((resolve, reject) => {
      image.addEventListener('load', resolve, { once:true });
      image.addEventListener('error', () => reject(new Error('Unable to decode Environment image.')), { once:true });
      image.src = url;
    });
    return {
      image,
      width:image.naturalWidth,
      height:image.naturalHeight,
      release:() => URL.revokeObjectURL(url)
    };
  };

  const smoothStep = value => {
    const t = Math.max(0, Math.min(1, Number(value) || 0));
    return t * t * (3 - 2 * t);
  };

  const createPerimeterMask = ({ width, height, edgeWidth, globalX = 0, globalY = 0, fullWidth = width, fullHeight = height }) => {
    const maskCanvas = document.createElement('canvas');
    maskCanvas.width = width;
    maskCanvas.height = height;
    const maskContext = maskCanvas.getContext('2d', { alpha:true, desynchronized:true });
    if(!maskContext) throw new Error('Unable to create the Environment rounded perimeter alpha mask.');
    const imageData = maskContext.createImageData(width, height);
    const pixels = imageData.data;
    const safeFullWidth = Math.max(1, Number(fullWidth) || 1);
    const safeFullHeight = Math.max(1, Number(fullHeight) || 1);
    const halfWidth = safeFullWidth / 2;
    const halfHeight = safeFullHeight / 2;
    const cornerRadius = Math.max(1, Math.min(halfWidth, halfHeight, Math.min(safeFullWidth, safeFullHeight) * .093));
    const innerHalfWidth = Math.max(0, halfWidth - cornerRadius);
    const innerHalfHeight = Math.max(0, halfHeight - cornerRadius);
    const safeEdgeWidth = Math.max(1, Number(edgeWidth) || 1);

    for(let y = 0; y < height; y += 1){
      const absoluteY = globalY + y + .5;
      const centeredY = Math.abs(absoluteY - halfHeight) - innerHalfHeight;
      for(let x = 0; x < width; x += 1){
        const absoluteX = globalX + x + .5;
        const centeredX = Math.abs(absoluteX - halfWidth) - innerHalfWidth;
        const outsideX = Math.max(centeredX, 0);
        const outsideY = Math.max(centeredY, 0);
        const signedDistance = Math.hypot(outsideX, outsideY)
          + Math.min(Math.max(centeredX, centeredY), 0)
          - cornerRadius;
        const insideDistance = -signedDistance;
        const alpha = insideDistance <= 0
          ? 0
          : Math.round(255 * smoothStep(insideDistance / safeEdgeWidth));
        const offset = (y * width + x) * 4;
        pixels[offset] = 255;
        pixels[offset + 1] = 255;
        pixels[offset + 2] = 255;
        pixels[offset + 3] = alpha;
      }
    }
    maskContext.putImageData(imageData, 0, 0);
    return maskCanvas;
  };

  const applyPerimeterFeather = (canvas, context, sourceImage, sourceWidth, sourceHeight) => {
    const width = Math.max(1, Number(canvas.width) || 1);
    const height = Math.max(1, Number(canvas.height) || 1);
    const minimumDimension = Math.max(1, Math.min(width, height));
    const edgeWidth = Math.max(12, Math.min(64, Math.round(minimumDimension * .055)));
    const blurRadius = Math.max(5, Math.min(28, Math.round(edgeWidth * .44)));

    const blurCanvas = document.createElement('canvas');
    blurCanvas.width = width;
    blurCanvas.height = height;
    const blurContext = blurCanvas.getContext('2d', { alpha:true, desynchronized:true });
    if(!blurContext) throw new Error('Unable to create the Environment perimeter blur buffer.');
    blurContext.imageSmoothingEnabled = true;
    blurContext.imageSmoothingQuality = 'high';
    blurContext.filter = `blur(${blurRadius}px)`;
    blurContext.drawImage(sourceImage, 0, 0, sourceWidth, sourceHeight, 0, 0, width, height);
    blurContext.filter = 'none';

    const edgeMask = createPerimeterMask({ width, height, edgeWidth });
    const inverseMask = document.createElement('canvas');
    inverseMask.width = width;
    inverseMask.height = height;
    const inverseContext = inverseMask.getContext('2d', { alpha:true, desynchronized:true });
    if(!inverseContext) throw new Error('Unable to create the Environment edge-blend mask.');
    inverseContext.fillStyle = '#fff';
    inverseContext.fillRect(0, 0, width, height);
    inverseContext.globalCompositeOperation = 'destination-out';
    inverseContext.drawImage(edgeMask, 0, 0);

    blurContext.save();
    blurContext.globalCompositeOperation = 'destination-in';
    blurContext.drawImage(inverseMask, 0, 0);
    blurContext.restore();
    context.drawImage(blurCanvas, 0, 0);

    context.save();
    context.globalCompositeOperation = 'destination-in';
    context.drawImage(edgeMask, 0, 0);
    context.restore();
  };

  const createPreview = async blob => {
    const decoded = await decodeBlob(blob);
    try{
      const naturalWidth = Math.max(1, Number(decoded.width) || 1);
      const naturalHeight = Math.max(1, Number(decoded.height) || 1);
      const scale = Math.min(1, PREVIEW_MAX_DIMENSION / Math.max(naturalWidth, naturalHeight));
      const width = Math.max(1, Math.round(naturalWidth * scale));
      const height = Math.max(1, Math.round(naturalHeight * scale));
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext('2d', { alpha:true, desynchronized:true });
      if(!context) throw new Error('Unable to create the preview canvas.');
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = 'high';
      context.drawImage(decoded.image, 0, 0, naturalWidth, naturalHeight, 0, 0, width, height);
      applyPerimeterFeather(canvas, context, decoded.image, naturalWidth, naturalHeight);
      let previewBlob;
      try{ previewBlob = await canvasToBlob(canvas, 'image/webp', .9); }
      catch{ previewBlob = await canvasToBlob(canvas, 'image/png'); }
      return {
        naturalWidth,
        naturalHeight,
        previewBlob,
        previewDataUrl:await blobToDataUrl(previewBlob)
      };
    }finally{
      decoded.release();
    }
  };

  const createLevels = (naturalWidth, naturalHeight) => {
    const maxDimension = Math.max(naturalWidth, naturalHeight);
    const initialScale = Math.min(1, TILE_SIZE / maxDimension);
    const levels = [];
    let width = Math.max(1, Math.round(naturalWidth * initialScale));
    let height = Math.max(1, Math.round(naturalHeight * initialScale));
    while(true){
      const index = levels.length;
      levels.push({
        index,
        width,
        height,
        cols:Math.max(1, Math.ceil(width / TILE_SIZE)),
        rows:Math.max(1, Math.ceil(height / TILE_SIZE)),
        extension:'jpg'
      });
      if(width === naturalWidth && height === naturalHeight) break;
      const nextWidth = Math.min(naturalWidth, width * 2);
      const nextHeight = Math.min(naturalHeight, height * 2);
      if(nextWidth === width && nextHeight === height) break;
      width = nextWidth;
      height = nextHeight;
    }
    return levels;
  };

  const preferredLevel = levels => {
    let bestIndex = 0;
    let bestDistance = Infinity;
    levels.forEach((level, index) => {
      const distance = Math.abs(Math.max(level.width, level.height) - PREFERRED_INITIAL_LEVEL_DIMENSION);
      if(distance < bestDistance){ bestDistance = distance; bestIndex = index; }
    });
    return bestIndex;
  };

  const createManifest = ({ id, naturalWidth, naturalHeight, preview, sourceUrl = '', sourceName = '' }) => {
    const levels = createLevels(Math.max(1, naturalWidth), Math.max(1, naturalHeight));
    const totalTiles = levels.reduce((total, level) => total + level.cols * level.rows, 0);
    return {
      id:String(id),
      naturalWidth:Math.max(1, Number(naturalWidth) || 1),
      naturalHeight:Math.max(1, Number(naturalHeight) || 1),
      tileSize:TILE_SIZE,
      overlap:TILE_OVERLAP,
      preview:String(preview || ''),
      sourceUrl:String(sourceUrl || ''),
      sourceName:String(sourceName || ''),
      overviewProcessing:{ version:OVERVIEW_PROCESSING_VERSION, edgeMode:'rounded-alpha-feather-before-rendering' },
      storage:{ type:'indexeddb', database:DB_NAME, id:String(id) },
      levels,
      preparation:{
        version:VERSION,
        status:'queued',
        completedTiles:0,
        totalTiles,
        completedLevels:[],
        preferredLevel:preferredLevel(levels),
        updatedAt:Date.now(),
        error:''
      }
    };
  };

  const registerManifest = manifest => {
    if(!manifest?.id) return;
    const id = String(manifest.id);
    if(!manifestReferences.has(id)) manifestReferences.set(id, new Set());
    manifestReferences.get(id).add(manifest);
  };

  const mutateManifestReferences = (manifestId, patch) => {
    const references = manifestReferences.get(String(manifestId));
    if(!references) return;
    references.forEach(manifest => {
      manifest.preparation ||= {};
      Object.assign(manifest.preparation, patch);
    });
  };

  const jobSnapshot = manifestId => {
    const job = jobs.get(String(manifestId));
    return job ? { ...job, completedLevels:[...(job.completedLevels || [])] } : null;
  };

  const updateJob = (manifestId, patch) => {
    const id = String(manifestId);
    const current = jobs.get(id) || { manifestId:id, status:'queued', completedTiles:0, totalTiles:0, completedLevels:[] };
    const next = { ...current, ...patch };
    if(patch.completedLevels) next.completedLevels = [...patch.completedLevels];
    jobs.set(id, next);
    mutateManifestReferences(id, {
      status:next.status,
      completedTiles:Number(next.completedTiles) || 0,
      totalTiles:Number(next.totalTiles) || 0,
      completedLevels:[...(next.completedLevels || [])],
      updatedAt:Date.now(),
      error:String(next.error || '')
    });
    dispatch('bbp:environment-tile-preparation-status', next);
    return next;
  };

  const settleWorkerCancellation = manifestId => {
    const id = String(manifestId || '');
    const resolve = workerCancellationWaiters.get(id);
    if(!resolve) return;
    workerCancellationWaiters.delete(id);
    resolve();
  };

  const startMainThreadPreparation = manifest => {
    const manifestId = String(manifest?.id || '');
    if(!manifestId || canceledManifestIds.has(manifestId)) return Promise.resolve();
    const current = mainThreadTasks.get(manifestId);
    if(current) return current;
    const task = generateOnMainThread(manifest)
      .catch(error => {
        if(!canceledManifestIds.has(manifestId)) handlePreparationError(manifestId, error);
      })
      .finally(() => mainThreadTasks.delete(manifestId));
    mainThreadTasks.set(manifestId, task);
    return task;
  };

  const fallbackActiveJobsToMainThread = () => {
    workerUnavailable = true;
    worker?.terminate();
    worker = null;
    workerCancellationWaiters.forEach(resolve => resolve());
    workerCancellationWaiters.clear();
    [...jobs.values()].forEach(job => {
      if(job?.manifest && !canceledManifestIds.has(String(job.manifestId || ''))){
        startMainThreadPreparation(job.manifest);
      }
    });
  };

  const workerMessage = event => {
    const message = event.data || {};
    const manifestId = String(message.manifestId || '');
    if(!manifestId) return;

    if(canceledManifestIds.has(manifestId)){
      if(['paused','complete','error','unsupported'].includes(message.type)) settleWorkerCancellation(manifestId);
      return;
    }
    if(message.type === 'unsupported'){
      fallbackActiveJobsToMainThread();
      return;
    }
    if(message.type === 'error'){
      handlePreparationError(manifestId, new Error(message.error || 'Tile preparation failed.'));
      return;
    }
    const status = message.type === 'complete' ? 'ready'
      : message.type === 'paused' ? 'paused'
      : 'preparing';
    const next = updateJob(manifestId, {
      status,
      completedTiles:Number(message.completedTiles) || 0,
      totalTiles:Number(message.totalTiles) || jobs.get(manifestId)?.totalTiles || 0,
      completedLevels:message.completedLevels || jobs.get(manifestId)?.completedLevels || []
    });
    if(message.type === 'tile-ready'){
      dispatch('bbp:environment-tile-asset-ready', {
        manifestId,
        levelIndex:Number(message.levelIndex),
        row:Number(message.row),
        col:Number(message.col)
      });
    }
    if(message.type === 'level-complete'){
      dispatch('bbp:environment-tile-level-ready', {
        manifestId,
        levelIndex:Number(message.levelIndex),
        completedLevels:[...(next.completedLevels || [])]
      });
    }
    if(message.type === 'complete'){
      jobs.delete(manifestId);
      dispatch('bbp:environment-tile-preparation-complete', { manifestId, ...next });
    }
  };

  const getWorker = () => {
    if(workerUnavailable) return null;
    if(typeof Worker !== 'function'){
      workerUnavailable = true;
      return null;
    }
    if(worker) return worker;
    try{
      worker = new Worker(new URL('tile-preparation-worker.js?v=3.11.39', document.baseURI));
      worker.addEventListener('message', workerMessage);
      worker.addEventListener('error', event => {
        fallbackActiveJobsToMainThread();
        event.preventDefault?.();
      });
      return worker;
    }catch{
      workerUnavailable = true;
      return null;
    }
  };

  const nextIdleTurn = () => new Promise(resolve => {
    if(typeof requestIdleCallback === 'function'){
      requestIdleCallback(() => resolve());
    }else{
      requestAnimationFrame(() => resolve());
    }
  });

  const mainThreadLevelOrder = manifest => {
    const preferred = Math.max(0, Math.min(manifest.levels.length - 1, Number(manifest.preparation?.preferredLevel) || 0));
    const order = [preferred];
    for(let index = preferred + 1; index < manifest.levels.length; index += 1) order.push(index);
    for(let index = preferred - 1; index >= 0; index -= 1) order.push(index);
    return order;
  };

  const tileKey = (manifestId, levelIndex, row, col) => `${manifestId}:${levelIndex}:${row}:${col}`;

  const applyTilePerimeterFeather = ({ context, decodedImage, manifest, level, x0, y0, width, height }) => {
    const levelMinimum = Math.max(1, Math.min(level.width, level.height));
    const edgeWidth = Math.max(10, Math.min(58, Math.round(levelMinimum * .055)));
    const touchesEdge = x0 < edgeWidth || y0 < edgeWidth || x0 + width > level.width - edgeWidth || y0 + height > level.height - edgeWidth;
    if(!touchesEdge) return false;

    const blurRadius = Math.max(4, Math.min(26, Math.round(edgeWidth * .44)));
    const padding = blurRadius * 2;
    const blurCanvas = document.createElement('canvas');
    blurCanvas.width = width + padding * 2;
    blurCanvas.height = height + padding * 2;
    const blurContext = blurCanvas.getContext('2d', { alpha:true, desynchronized:true });
    if(!blurContext) throw new Error('Unable to create the tile perimeter blur buffer.');

    const expandedX0 = Math.max(0, x0 - padding);
    const expandedY0 = Math.max(0, y0 - padding);
    const expandedX1 = Math.min(level.width, x0 + width + padding);
    const expandedY1 = Math.min(level.height, y0 + height + padding);
    const destinationX = padding - (x0 - expandedX0);
    const destinationY = padding - (y0 - expandedY0);
    const destinationWidth = expandedX1 - expandedX0;
    const destinationHeight = expandedY1 - expandedY0;

    blurContext.imageSmoothingEnabled = true;
    blurContext.imageSmoothingQuality = 'high';
    blurContext.filter = `blur(${blurRadius}px)`;
    blurContext.drawImage(
      decodedImage,
      expandedX0 / level.width * manifest.naturalWidth,
      expandedY0 / level.height * manifest.naturalHeight,
      destinationWidth / level.width * manifest.naturalWidth,
      destinationHeight / level.height * manifest.naturalHeight,
      destinationX,
      destinationY,
      destinationWidth,
      destinationHeight
    );
    blurContext.filter = 'none';

    const mask = createPerimeterMask({ width, height, edgeWidth, globalX:x0, globalY:y0, fullWidth:level.width, fullHeight:level.height });
    const inverseMask = document.createElement('canvas');
    inverseMask.width = width;
    inverseMask.height = height;
    const inverseContext = inverseMask.getContext('2d', { alpha:true, desynchronized:true });
    if(!inverseContext) throw new Error('Unable to create the tile edge-blend mask.');
    inverseContext.fillStyle = '#fff';
    inverseContext.fillRect(0, 0, width, height);
    inverseContext.globalCompositeOperation = 'destination-out';
    inverseContext.drawImage(mask, 0, 0);

    const croppedBlur = document.createElement('canvas');
    croppedBlur.width = width;
    croppedBlur.height = height;
    const croppedContext = croppedBlur.getContext('2d', { alpha:true, desynchronized:true });
    if(!croppedContext) throw new Error('Unable to create the cropped tile blur buffer.');
    croppedContext.drawImage(blurCanvas, padding, padding, width, height, 0, 0, width, height);
    croppedContext.globalCompositeOperation = 'destination-in';
    croppedContext.drawImage(inverseMask, 0, 0);
    context.drawImage(croppedBlur, 0, 0);

    context.save();
    context.globalCompositeOperation = 'destination-in';
    context.drawImage(mask, 0, 0);
    context.restore();
    return true;
  };

  async function generateOnMainThread(manifest){
    const manifestId = String(manifest.id);
    const sourceRecord = await getRecord('sources', manifestId);
    if(!sourceRecord?.blob) throw new Error('The original Environment image is unavailable.');
    const decoded = await decodeBlob(sourceRecord.blob);
    const completedLevels = new Set(manifest.preparation?.completedLevels || []);
    const existingTileKeys = await getTileKeysForManifest(manifestId);
    let completedTiles = existingTileKeys.size;
    updateJob(manifestId, { status:'preparing', completedTiles, completedLevels:[...completedLevels] });
    try{
      for(const levelIndex of mainThreadLevelOrder(manifest)){
        const level = manifest.levels[levelIndex];
        for(let row = 0; row < level.rows; row += 1){
          for(let col = 0; col < level.cols; col += 1){
            if(!jobs.has(manifestId)) return;
            const key = tileKey(manifestId, levelIndex, row, col);
            if(existingTileKeys.has(key)) continue;
            await nextIdleTurn();
            const x0 = Math.max(0, col * manifest.tileSize - manifest.overlap);
            const y0 = Math.max(0, row * manifest.tileSize - manifest.overlap);
            const x1 = Math.min(level.width, (col + 1) * manifest.tileSize + manifest.overlap);
            const y1 = Math.min(level.height, (row + 1) * manifest.tileSize + manifest.overlap);
            const width = Math.max(1, x1 - x0);
            const height = Math.max(1, y1 - y0);
            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const context = canvas.getContext('2d', { alpha:true, desynchronized:true });
            if(!context) throw new Error('Unable to create a tile canvas.');
            context.imageSmoothingEnabled = true;
            context.imageSmoothingQuality = 'high';
            context.drawImage(
              decoded.image,
              x0 / level.width * manifest.naturalWidth,
              y0 / level.height * manifest.naturalHeight,
              width / level.width * manifest.naturalWidth,
              height / level.height * manifest.naturalHeight,
              0, 0, width, height
            );
            const hasAlphaEdge = applyTilePerimeterFeather({ context, decodedImage:decoded.image, manifest, level, x0, y0, width, height });
            let blob;
            if(hasAlphaEdge){
              try{ blob = await canvasToBlob(canvas, 'image/webp', .9); }
              catch{ blob = await canvasToBlob(canvas, 'image/png'); }
            }else{
              try{ blob = await canvasToBlob(canvas, 'image/jpeg', .86); }
              catch{ blob = await canvasToBlob(canvas, 'image/png'); }
            }
            await putRecord('tiles', { key, manifestId, levelIndex, row, col, blob, width, height, updatedAt:Date.now() });
            existingTileKeys.add(key);
            completedTiles += 1;
            updateJob(manifestId, { status:'preparing', completedTiles, completedLevels:[...completedLevels] });
            dispatch('bbp:environment-tile-asset-ready', { manifestId, levelIndex, row, col });
          }
        }
        completedLevels.add(levelIndex);
        manifest.preparation.completedTiles = completedTiles;
        manifest.preparation.completedLevels = [...completedLevels].sort((a,b) => a - b);
        await putRecord('manifests', manifest);
        updateJob(manifestId, { status:'preparing', completedTiles, completedLevels:manifest.preparation.completedLevels });
        dispatch('bbp:environment-tile-level-ready', { manifestId, levelIndex, completedLevels:manifest.preparation.completedLevels });
      }
      manifest.preparation.status = 'ready';
      manifest.preparation.updatedAt = Date.now();
      await putRecord('manifests', manifest);
      const next = updateJob(manifestId, { status:'ready', completedTiles, completedLevels:[...completedLevels] });
      jobs.delete(manifestId);
      dispatch('bbp:environment-tile-preparation-complete', { manifestId, ...next });
    }finally{
      decoded.release();
    }
  }

  const handlePreparationError = (manifestId, error) => {
    if(canceledManifestIds.has(String(manifestId))) return;
    const next = updateJob(manifestId, { status:'error', error:String(error?.message || error || 'Tile preparation failed.') });
    jobs.delete(String(manifestId));
    dispatch('bbp:environment-tile-preparation-error', { manifestId:String(manifestId), ...next });
  };

  const startPreparation = async (manifest, sourceBlob = null, sourceName = '') => {
    const manifestId = String(manifest.id);
    canceledManifestIds.delete(manifestId);
    registerManifest(manifest);
    if(jobs.has(manifestId)) return jobSnapshot(manifestId);
    const completedTiles = Number(manifest.preparation?.completedTiles) || 0;
    const totalTiles = Number(manifest.preparation?.totalTiles) || manifest.levels.reduce((total, level) => total + level.cols * level.rows, 0);
    const job = updateJob(manifestId, {
      manifestId,
      manifest,
      status:'preparing',
      completedTiles,
      totalTiles,
      completedLevels:manifest.preparation?.completedLevels || [],
      error:''
    });
    const preparationWorker = getWorker();
    if(preparationWorker){
      preparationWorker.postMessage({ type:'prepare', manifest, sourceBlob, sourceName });
    }else{
      startMainThreadPreparation(manifest);
    }
    return job;
  };

  const preparedAsset = manifest => ({
    manifest,
    previewDataUrl:String(manifest?.preview || ''),
    naturalWidth:Math.max(1, Number(manifest?.naturalWidth) || 1),
    naturalHeight:Math.max(1, Number(manifest?.naturalHeight) || 1)
  });

  const rebuildOverviewAsset = async (id, sourceRecord, existingManifest = null) => {
    if(!sourceRecord?.blob) return null;
    const sourceName = String(sourceRecord.name || existingManifest?.sourceName || 'Environment');
    const preview = await createPreview(sourceRecord.blob);
    const manifest = createManifest({
      id,
      naturalWidth:preview.naturalWidth,
      naturalHeight:preview.naturalHeight,
      preview:preview.previewDataUrl,
      sourceName
    });
    await deleteTilesForManifest(id);
    await putRecord('sources', {
      ...sourceRecord,
      id,
      overviewProcessingVersion:OVERVIEW_PROCESSING_VERSION,
      naturalWidth:preview.naturalWidth,
      naturalHeight:preview.naturalHeight,
      updatedAt:Date.now()
    });
    await putRecord('manifests', manifest);
    jobs.delete(id);
    startPreparation(manifest, null, sourceName);
    return manifest;
  };

  const restore = async manifestOrId => {
    if(!active) return null;
    const requestedManifest = typeof manifestOrId === 'object' ? manifestOrId : null;
    const id = String(requestedManifest?.id || manifestOrId || '');
    if(!id) return null;
    let storedManifest = await getRecord('manifests', id);
    if(storedManifest?.overviewProcessing?.version !== OVERVIEW_PROCESSING_VERSION){
      const sourceRecord = await getRecord('sources', id);
      const migratedManifest = await rebuildOverviewAsset(id, sourceRecord, storedManifest || requestedManifest);
      if(migratedManifest) storedManifest = migratedManifest;
    }
    const manifest = storedManifest || requestedManifest;
    if(!manifest) return null;
    registerManifest(manifest);
    if(requestedManifest && storedManifest){
      Object.assign(requestedManifest, storedManifest);
      registerManifest(requestedManifest);
    }
    if(manifest.preparation?.status !== 'ready') resume(manifest).catch(error => handlePreparationError(id, error));
    return preparedAsset(manifest);
  };

  const stageFile = async (file, options = {}) => {
    if(!active) throw new Error('Environment tile storage is unavailable in this browser.');
    if(!(file instanceof Blob)) throw new TypeError('An image file is required.');
    const id = String(options.id || `environment-asset-${Date.now()}-${Math.random().toString(36).slice(2,8)}`);
    const sourceName = String(options.sourceName || file.name || 'Environment');
    const existingManifest = await getRecord('manifests', id);
    if(existingManifest) return { id, sourceName, manifest:existingManifest };
    updateJob(id, { manifestId:id, status:'preview', completedTiles:0, totalTiles:0, completedLevels:[], error:'' });
    await putRecord('sources', {
      id,
      blob:file,
      name:sourceName,
      type:String(file.type || 'image/jpeg'),
      size:Number(file.size) || 0,
      naturalWidth:0,
      naturalHeight:0,
      updatedAt:Date.now()
    });
    return { id, sourceName, manifest:null };
  };

  const prepareFile = async (file, options = {}) => {
    if(!active) throw new Error('Environment tile storage is unavailable in this browser.');
    if(!(file instanceof Blob)) throw new TypeError('An image file is required.');
    const id = String(options.id || `environment-asset-${Date.now()}-${Math.random().toString(36).slice(2,8)}`);
    const sourceName = String(options.sourceName || file.name || 'Environment');
    const existing = await restore(id);
    if(existing) return existing;

    await stageFile(file, { id, sourceName });

    let preview;
    try{
      preview = await createPreview(file);
    }catch(error){
      handlePreparationError(id, error);
      throw error;
    }
    const manifest = createManifest({
      id,
      naturalWidth:preview.naturalWidth,
      naturalHeight:preview.naturalHeight,
      preview:preview.previewDataUrl,
      sourceName
    });
    registerManifest(manifest);
    await putRecord('sources', {
      id,
      blob:file,
      name:sourceName,
      type:String(file.type || 'image/jpeg'),
      size:Number(file.size) || 0,
      naturalWidth:preview.naturalWidth,
      naturalHeight:preview.naturalHeight,
      updatedAt:Date.now()
    });
    await putRecord('manifests', manifest);
    jobs.delete(id);
    startPreparation(manifest, null, sourceName);
    return preparedAsset(manifest);
  };

  const prepareSource = async (source, options = {}) => {
    const id = String(options.id || '');
    if(!id) throw new Error('A stable Environment asset id is required.');
    const existing = await restore(id);
    if(existing) return existing;
    const storedSource = await getRecord('sources', id);
    let blob = storedSource?.blob || source;
    if(!(blob instanceof Blob)){
      const sourceUrl = String(source || '');
      if(!sourceUrl) throw new Error('The original Environment source is unavailable.');
      const response = await fetch(sourceUrl);
      if(!response.ok) throw new Error(`Unable to load the Environment image (${response.status}).`);
      blob = await response.blob();
    }
    return prepareFile(blob, { id, sourceName:String(options.sourceName || storedSource?.name || 'Environment') });
  };

  const resume = async manifest => {
    if(!active || !manifest?.id || manifest.storage?.type !== 'indexeddb') return null;
    const manifestId = String(manifest.id);
    registerManifest(manifest);
    const storedManifest = await getRecord('manifests', manifestId);
    if(storedManifest){
      Object.assign(manifest, storedManifest);
      registerManifest(manifest);
      if(storedManifest.preparation?.status === 'ready'){
        updateJob(manifestId, { ...storedManifest.preparation, status:'ready' });
        jobs.delete(manifestId);
        return storedManifest;
      }
    }
    let source = await getRecord('sources', manifestId);
    if(!source?.blob && manifest.sourceUrl){
      const response = await fetch(manifest.sourceUrl);
      if(!response.ok) throw new Error(`Unable to load the Environment source (${response.status}).`);
      const blob = await response.blob();
      source = {
        id:manifestId,
        blob,
        name:String(manifest.sourceName || 'Environment'),
        type:String(blob.type || 'image/jpeg'),
        size:Number(blob.size) || 0,
        naturalWidth:Number(manifest.naturalWidth) || 1,
        naturalHeight:Number(manifest.naturalHeight) || 1,
        updatedAt:Date.now()
      };
      await putRecord('sources', source);
      await putRecord('manifests', manifest);
    }
    if(!source?.blob) throw new Error('The original Environment source is unavailable for tile preparation.');
    return startPreparation(manifest, null, source.name);
  };

  const getSourceBlob = async manifestId => {
    if(!active) return null;
    const record = await getRecord('sources', String(manifestId || ''));
    return record?.blob || null;
  };

  const getTileBlob = async (manifestId, levelIndex, row, col) => {
    if(!active) return null;
    const record = await getRecord('tiles', tileKey(String(manifestId), Number(levelIndex), Number(row), Number(col)));
    return record?.blob || null;
  };

  const deleteManifest = async manifestId => {
    const id = String(manifestId || '');
    if(!id) return;

    canceledManifestIds.add(id);
    const workerWasPreparing = Boolean(worker && jobs.has(id));
    const workerSettled = workerWasPreparing
      ? new Promise(resolve => workerCancellationWaiters.set(id, resolve))
      : Promise.resolve();
    if(workerWasPreparing) worker.postMessage({ type:'cancel', manifestId:id });

    jobs.delete(id);
    manifestReferences.delete(id);
    const mainThreadTask = mainThreadTasks.get(id) || Promise.resolve();
    await Promise.allSettled([workerSettled, mainThreadTask]);
    await Promise.all([
      deleteRecord('sources', id),
      deleteRecord('manifests', id),
      deleteTilesForManifest(id)
    ]);
    canceledManifestIds.delete(id);
    dispatch('bbp:environment-tile-preparation-deleted', { manifestId:id });
  };

  const runPrune = async referencedIds => {
    const referenced = new Set((referencedIds || []).map(String).filter(Boolean));
    jobs.forEach((_, id) => referenced.add(String(id)));
    mainThreadTasks.forEach((_, id) => referenced.add(String(id)));
    const [manifestIds, sourceIds] = await Promise.all([getAllKeys('manifests'), getAllKeys('sources')]);
    const obsolete = new Set([...manifestIds, ...sourceIds].filter(id => !referenced.has(String(id))));
    for(const id of obsolete) await deleteManifest(id);
    return [...obsolete];
  };

  const pruneUnreferenced = referencedIds => {
    if(!active) return Promise.resolve([]);
    const normalized = [...new Set((referencedIds || []).map(String).filter(Boolean))].sort();
    const signature = normalized.join('|');
    pendingPruneReferences = normalized;
    if(prunePromise) return prunePromise;
    if(signature === lastPruneSignature) return Promise.resolve([]);
    prunePromise = (async () => {
      const removed = [];
      while(pendingPruneReferences){
        const current = pendingPruneReferences;
        pendingPruneReferences = null;
        const currentSignature = current.join('|');
        if(currentSignature === lastPruneSignature) continue;
        removed.push(...await runPrune(current));
        lastPruneSignature = currentSignature;
      }
      return removed;
    })().finally(() => { prunePromise = null; });
    return prunePromise;
  };

  const snapshot = () => ({
    active,
    version:VERSION,
    workerActive:Boolean(worker),
    workerFallback:workerUnavailable,
    jobs:[...jobs.values()].map(job => ({
      manifestId:job.manifestId,
      status:job.status,
      completedTiles:Number(job.completedTiles) || 0,
      totalTiles:Number(job.totalTiles) || 0,
      completedLevels:[...(job.completedLevels || [])],
      error:String(job.error || '')
    }))
  });

  window.__BBP_ENVIRONMENT_TILE_ASSETS_420 = Object.freeze({
    active,
    version:VERSION,
    createManifest,
    stageFile,
    prepareFile,
    prepareSource,
    restore,
    resume,
    registerManifest,
    getTileBlob,
    getSourceBlob,
    deleteManifest,
    pruneUnreferenced,
    snapshot
  });
  window.__bbpTilePreparationSnapshot420 = snapshot;
})();
