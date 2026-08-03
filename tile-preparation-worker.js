/* BBP Core v3.11.23 — production Environment tile preparation worker.
   Generates one multi-resolution tile pyramid away from the UI thread and
   persists the source, manifest, and tiles in IndexedDB. */
(() => {
  'use strict';

  const DB_NAME = 'bbp-environment-tile-assets-422';
  const DB_VERSION = 1;
  const canceledJobs = new Set();
  let preparationQueue = Promise.resolve();

  const requestResult = request => new Promise((resolve, reject) => {
    request.addEventListener('success', () => resolve(request.result), { once:true });
    request.addEventListener('error', () => reject(request.error || new Error('IndexedDB request failed.')), { once:true });
  });

  const transactionDone = transaction => new Promise((resolve, reject) => {
    transaction.addEventListener('complete', resolve, { once:true });
    transaction.addEventListener('abort', () => reject(transaction.error || new Error('IndexedDB transaction aborted.')), { once:true });
    transaction.addEventListener('error', () => reject(transaction.error || new Error('IndexedDB transaction failed.')), { once:true });
  });

  const openDatabase = () => new Promise((resolve, reject) => {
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

  const getRecord = async (database, storeName, key) => {
    const transaction = database.transaction(storeName, 'readonly');
    const value = await requestResult(transaction.objectStore(storeName).get(key));
    await transactionDone(transaction);
    return value || null;
  };

  const putRecord = async (database, storeName, value) => {
    const transaction = database.transaction(storeName, 'readwrite');
    transaction.objectStore(storeName).put(value);
    await transactionDone(transaction);
  };

  const existingTileKeys = async (database, manifestId) => {
    const transaction = database.transaction('tiles', 'readonly');
    const store = transaction.objectStore('tiles');
    const index = store.index('manifestId');
    const keys = await requestResult(index.getAllKeys(IDBKeyRange.only(manifestId)));
    await transactionDone(transaction);
    return new Set(keys || []);
  };

  const tileKey = (manifestId, levelIndex, row, col) => `${manifestId}:${levelIndex}:${row}:${col}`;

  const levelOrder = manifest => {
    const levels = manifest.levels || [];
    if(!levels.length) return [];
    const preferred = Number.isInteger(Number(manifest.preparation?.preferredLevel))
      ? Math.max(0, Math.min(levels.length - 1, Number(manifest.preparation.preferredLevel)))
      : Math.min(2, levels.length - 1);
    const order = [preferred];
    for(let index = preferred + 1; index < levels.length; index += 1) order.push(index);
    for(let index = preferred - 1; index >= 0; index -= 1) order.push(index);
    return order;
  };

  const updateManifestStatus = async (database, manifest, status, completedTiles, completedLevels, error = '') => {
    const next = {
      ...manifest,
      preparation:{
        ...(manifest.preparation || {}),
        status,
        completedTiles,
        totalTiles:Number(manifest.preparation?.totalTiles) || 0,
        completedLevels:[...completedLevels].sort((a,b) => a - b),
        updatedAt:Date.now(),
        error:String(error || '')
      }
    };
    await putRecord(database, 'manifests', next);
    return next;
  };

  const smoothStep = value => {
    const t = Math.max(0, Math.min(1, Number(value) || 0));
    return t * t * (3 - 2 * t);
  };

  const createPerimeterMask = ({ width, height, edgeWidth, globalX = 0, globalY = 0, fullWidth = width, fullHeight = height }) => {
    const maskCanvas = new OffscreenCanvas(width, height);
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

  const applyTilePerimeterFeather = ({ tileContext, bitmap, manifest, level, x0, y0, outputWidth, outputHeight }) => {
    const levelMinimum = Math.max(1, Math.min(level.width, level.height));
    const edgeWidth = Math.max(10, Math.min(58, Math.round(levelMinimum * .055)));
    const touchesEdge = x0 < edgeWidth || y0 < edgeWidth || x0 + outputWidth > level.width - edgeWidth || y0 + outputHeight > level.height - edgeWidth;
    if(!touchesEdge) return false;

    const blurRadius = Math.max(4, Math.min(26, Math.round(edgeWidth * .44)));
    const padding = blurRadius * 2;
    const blurCanvas = new OffscreenCanvas(outputWidth + padding * 2, outputHeight + padding * 2);
    const blurContext = blurCanvas.getContext('2d', { alpha:true, desynchronized:true });
    if(!blurContext) throw new Error('Unable to create tile perimeter blur buffers.');

    const expandedX0 = Math.max(0, x0 - padding);
    const expandedY0 = Math.max(0, y0 - padding);
    const expandedX1 = Math.min(level.width, x0 + outputWidth + padding);
    const expandedY1 = Math.min(level.height, y0 + outputHeight + padding);
    const destinationX = padding - (x0 - expandedX0);
    const destinationY = padding - (y0 - expandedY0);
    const destinationWidth = expandedX1 - expandedX0;
    const destinationHeight = expandedY1 - expandedY0;

    blurContext.imageSmoothingEnabled = true;
    blurContext.imageSmoothingQuality = 'high';
    blurContext.filter = `blur(${blurRadius}px)`;
    blurContext.drawImage(
      bitmap,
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

    const mask = createPerimeterMask({
      width:outputWidth,
      height:outputHeight,
      edgeWidth,
      globalX:x0,
      globalY:y0,
      fullWidth:level.width,
      fullHeight:level.height
    });
    const inverseMask = new OffscreenCanvas(outputWidth, outputHeight);
    const inverseContext = inverseMask.getContext('2d', { alpha:true, desynchronized:true });
    if(!inverseContext) throw new Error('Unable to create the tile edge-blend mask.');
    inverseContext.fillStyle = '#fff';
    inverseContext.fillRect(0, 0, outputWidth, outputHeight);
    inverseContext.globalCompositeOperation = 'destination-out';
    inverseContext.drawImage(mask, 0, 0);

    const croppedBlur = new OffscreenCanvas(outputWidth, outputHeight);
    const croppedContext = croppedBlur.getContext('2d', { alpha:true, desynchronized:true });
    if(!croppedContext) throw new Error('Unable to create the cropped tile blur buffer.');
    croppedContext.drawImage(blurCanvas, padding, padding, outputWidth, outputHeight, 0, 0, outputWidth, outputHeight);
    croppedContext.globalCompositeOperation = 'destination-in';
    croppedContext.drawImage(inverseMask, 0, 0);
    tileContext.drawImage(croppedBlur, 0, 0);

    tileContext.save();
    tileContext.globalCompositeOperation = 'destination-in';
    tileContext.drawImage(mask, 0, 0);
    tileContext.restore();
    return true;
  };

  async function prepareTiles(message){
    const manifest = message.manifest;
    const manifestId = String(manifest?.id || '');
    if(!manifestId || !Array.isArray(manifest.levels) || !manifest.levels.length){
      throw new Error('Tile preparation requires a valid manifest.');
    }
    if(typeof OffscreenCanvas !== 'function' || typeof createImageBitmap !== 'function'){
      self.postMessage({ type:'unsupported', manifestId, reason:'OffscreenCanvas or createImageBitmap is unavailable in the worker.' });
      return;
    }

    if(canceledJobs.has(manifestId)){
      self.postMessage({ type:'paused', manifestId, completedTiles:0, completedLevels:[] });
      return;
    }

    const database = await openDatabase();
    let bitmap = null;
    try{
      if(message.sourceBlob){
        await putRecord(database, 'sources', {
          id:manifestId,
          blob:message.sourceBlob,
          name:String(message.sourceName || ''),
          type:String(message.sourceBlob.type || 'image/jpeg'),
          size:Number(message.sourceBlob.size) || 0,
          naturalWidth:Number(manifest.naturalWidth) || 1,
          naturalHeight:Number(manifest.naturalHeight) || 1,
          updatedAt:Date.now()
        });
      }
      const sourceRecord = await getRecord(database, 'sources', manifestId);
      if(!sourceRecord?.blob) throw new Error('The original Environment image is unavailable.');

      bitmap = await createImageBitmap(sourceRecord.blob, { imageOrientation:'from-image' });
      const existingKeys = await existingTileKeys(database, manifestId);
      const completedLevels = new Set(manifest.preparation?.completedLevels || []);
      let completedTiles = existingKeys.size;
      let currentManifest = await updateManifestStatus(database, manifest, 'preparing', completedTiles, completedLevels);
      self.postMessage({
        type:'started',
        manifestId,
        completedTiles,
        totalTiles:Number(currentManifest.preparation.totalTiles) || 0,
        completedLevels:[...completedLevels]
      });

      const tileSize = Math.max(64, Number(manifest.tileSize) || 512);
      const overlap = Math.max(0, Number(manifest.overlap) || 0);
      const naturalWidth = Math.max(1, Number(manifest.naturalWidth) || bitmap.width || 1);
      const naturalHeight = Math.max(1, Number(manifest.naturalHeight) || bitmap.height || 1);
      const order = levelOrder(manifest);

      for(const levelIndex of order){
        if(canceledJobs.has(manifestId)) break;
        const level = manifest.levels[levelIndex];
        let levelComplete = true;
        for(let row = 0; row < level.rows; row += 1){
          for(let col = 0; col < level.cols; col += 1){
            if(canceledJobs.has(manifestId)){ levelComplete = false; break; }
            const key = tileKey(manifestId, levelIndex, row, col);
            if(existingKeys.has(key)) continue;

            const x0 = Math.max(0, col * tileSize - overlap);
            const y0 = Math.max(0, row * tileSize - overlap);
            const x1 = Math.min(level.width, (col + 1) * tileSize + overlap);
            const y1 = Math.min(level.height, (row + 1) * tileSize + overlap);
            const outputWidth = Math.max(1, x1 - x0);
            const outputHeight = Math.max(1, y1 - y0);
            const sourceX = x0 / level.width * naturalWidth;
            const sourceY = y0 / level.height * naturalHeight;
            const sourceWidth = outputWidth / level.width * naturalWidth;
            const sourceHeight = outputHeight / level.height * naturalHeight;

            const tileCanvas = new OffscreenCanvas(outputWidth, outputHeight);
            const tileContext = tileCanvas.getContext('2d', { alpha:true, desynchronized:true });
            if(!tileContext) throw new Error('Unable to create a tile canvas context.');
            tileContext.imageSmoothingEnabled = true;
            tileContext.imageSmoothingQuality = 'high';
            tileContext.drawImage(bitmap, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, outputWidth, outputHeight);
            const hasAlphaEdge = applyTilePerimeterFeather({ tileContext, bitmap, manifest, level, x0, y0, outputWidth, outputHeight });
            let blob;
            if(hasAlphaEdge){
              blob = await tileCanvas.convertToBlob({ type:'image/webp', quality:.9 });
              if(!blob?.size) blob = await tileCanvas.convertToBlob({ type:'image/png' });
            }else{
              blob = await tileCanvas.convertToBlob({ type:'image/jpeg', quality:.86 });
              if(!blob?.size) blob = await tileCanvas.convertToBlob({ type:'image/png' });
            }

            await putRecord(database, 'tiles', {
              key,
              manifestId,
              levelIndex,
              row,
              col,
              blob,
              width:outputWidth,
              height:outputHeight,
              updatedAt:Date.now()
            });
            existingKeys.add(key);
            completedTiles += 1;
            self.postMessage({
              type:'tile-ready',
              manifestId,
              levelIndex,
              row,
              col,
              completedTiles,
              totalTiles:Number(currentManifest.preparation.totalTiles) || 0
            });
          }
          if(!levelComplete) break;
        }
        if(levelComplete){
          completedLevels.add(levelIndex);
          currentManifest = await updateManifestStatus(database, currentManifest, 'preparing', completedTiles, completedLevels);
          self.postMessage({
            type:'level-complete',
            manifestId,
            levelIndex,
            completedTiles,
            totalTiles:Number(currentManifest.preparation.totalTiles) || 0,
            completedLevels:[...completedLevels].sort((a,b) => a - b)
          });
        }
      }

      if(canceledJobs.has(manifestId)){
        currentManifest = await updateManifestStatus(database, currentManifest, 'paused', completedTiles, completedLevels);
        self.postMessage({ type:'paused', manifestId, completedTiles, completedLevels:[...completedLevels] });
      }else{
        currentManifest = await updateManifestStatus(database, currentManifest, 'ready', completedTiles, completedLevels);
        self.postMessage({
          type:'complete',
          manifestId,
          completedTiles,
          totalTiles:Number(currentManifest.preparation.totalTiles) || completedTiles,
          completedLevels:[...completedLevels].sort((a,b) => a - b)
        });
      }
    }finally{
      bitmap?.close?.();
      database.close();
    }
  }

  const reportPreparationError = (message, error) => {
    self.postMessage({
      type:'error',
      manifestId:String(message.manifest?.id || ''),
      error:String(error?.message || error || 'Tile preparation failed.')
    });
  };

  self.addEventListener('message', event => {
    const message = event.data || {};
    const manifestId = String(message.manifestId || message.manifest?.id || '');
    if(message.type === 'cancel'){
      canceledJobs.add(manifestId);
      return;
    }
    if(message.type !== 'prepare' || !manifestId) return;

    // Clear an earlier cancellation when this id is intentionally resumed. Do
    // this when the message is received, not when its queued work begins, so a
    // later cancel message still wins while another Environment is processing.
    canceledJobs.delete(manifestId);
    preparationQueue = preparationQueue
      .then(() => prepareTiles(message))
      .catch(error => reportPreparationError(message, error));
  });
})();
