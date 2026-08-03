# BBP Core v3.11.47 — Prepared World Group Tiles

## Base

Built from `BBP_Core_v3.11.43_SymmetricCloudSeamGapPanning.zip`.

The GPU-heavy v3.11.46 live compositor and the broken v3.11.45 startup-gated loading system were not used.

## Root cause

The previous World Group experiment composited full source images and blurred several full-screen canvases inside the live render loop. That bypassed the mature tile renderer, retained large GPU buffers, and made even a one-Environment project slow after the compositor had run.

## Architecture in this build

### One Environment

The original v3.11.43 Environment preview/tile renderer is used unchanged.

### Two or more Environments

1. Read each untouched source Blob from the existing IndexedDB asset repository.
2. Compose the Environment sources once at their project positions.
3. Bake image-to-image blur into actual contact regions.
4. Build one union silhouette and feather only its exposed outside perimeter.
5. Encode the flattened World Group as one derived image.
6. Send that image through the existing preview and tile-pyramid preparation system.
7. Wait until the first tile level is durable.
8. Swap the overview renderer to one synthetic World Group tile surface.
9. Release all decoded source images and temporary composition canvases.

The expensive composition does not run during pan or pinch zoom.

## Rebuild triggers

The derived asset signature includes each Environment's:

- ID;
- durable source asset ID;
- world position;
- width and height;
- image offset, scale, and rotation.

A new derived asset is therefore prepared after adding, deleting, moving, resizing, reconnecting, or transforming an Environment. Camera movement, selection, and toolbar/context changes do not change the signature.

## Loading treatment

During a rebuild, the existing visible world remains mounted beneath a world-only blur. The toolbar, context bar, and library remain sharp. World interaction is blocked until the first prepared tile level is available.

The centered `Preparing world` label uses a staggered letter-by-letter upward reveal. Reduced Motion disables the stagger.

## Preserved

- automatic project saving and startup hydration;
- individual Environment records and original assets;
- library selection and deletion;
- Environment hit regions, selection, movement, resizing, and entry;
- people, objects, boundaries, cameras, and paths;
- the original single-Environment tiling system;
- camera pan and pinch behavior;
- toolbar and context-bar behavior.

## Obsolete behavior not used

- no persistent full-screen World Group compositor canvases;
- no per-frame original-source decoding;
- no live full-screen blur/filter pipeline;
- no visible runtime seam object after the World Group is ready.

## Static validation performed

- `node --check script.js` passed.
- `node --check environment-tile-preparation.js` passed.
- ZIP integrity passed.
- Confirmed the World Group renderer creates only one visible renderer surface after the derived manifest is ready.

## Known limitation

A real iPhone IndexedDB/tile-worker session cannot be executed in this container. The first on-device build may reveal visual tuning or memory limits for unusually large project-world bounds. The builder currently caps its temporary composition to 4096 px on either axis and about 12 million pixels total before tile generation.

## Exact test steps

1. Open a project with one Environment.
2. Confirm it uses the original renderer and pans/zooms smoothly.
3. Add a second Environment.
4. Confirm `Preparing world` appears over a blurred world while the UI stays sharp.
5. Wait for the loading state to clear.
6. Confirm only one combined World Group visual is rendered; individual Environment images should not also appear.
7. Pan and pinch deeply. Confirm no recomposition/loading occurs.
8. Tap/select each invisible Environment region and confirm its existing interaction still works.
9. Move one Environment and release it. Confirm one rebuild occurs after release, not continuously while panning the camera.
10. Delete an Environment. Confirm the World Group rebuilds.
11. Delete back to one Environment. Confirm the original single-Environment renderer returns and performance remains normal.
12. Navigate away and back, then reload the page. Confirm the individual Environment records restore and the derived World Group is prepared/reused correctly.
