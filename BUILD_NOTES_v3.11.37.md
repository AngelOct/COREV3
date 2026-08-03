# BBP Core v3.11.37 — Alpha-Feathered Environment Assets

## Root cause

v3.11.36 drew a blurred duplicate over a fully opaque JPEG preview and JPEG edge tiles. Because neither preview nor tiles carried transparency, the Environment still ended at a hard rounded silhouette.

## Changes

- Changed the overview-processing version so existing assets rebuild from their untouched source images.
- Preview canvases now support alpha and export as alpha-capable WebP, with PNG fallback.
- Edge tiles now support alpha and export as alpha-capable WebP, with PNG fallback.
- Interior tiles remain JPEG for storage and decoding efficiency.
- Replaced blur-only processing with a real destination-in perimeter alpha mask.
- The outer band now blends blurred source pixels into a progressively transparent edge.
- Added padded source sampling for edge-tile blur so the blur is not clipped at tile boundaries.
- Bumped the worker URL version so browsers do not reuse the old cached worker.
- Kept the original source blob untouched.
- Kept the existing contact-seam renderer unchanged.

## Removed obsolete behavior

- Opaque JPEG preview generation for feathered overview assets.
- Opaque JPEG output for perimeter tiles.
- Blur-over-opaque-image processing that could not dissolve the silhouette.

## Validation performed

- `environment-tile-preparation.js` passed `node --check`.
- `tile-preparation-worker.js` passed `node --check`.
- ZIP integrity was verified.
- Static inspection confirmed alpha-enabled canvases and transparency-preserving output for all perimeter assets.

## Known limitation

A full browser import, IndexedDB migration, and on-device visual test could not be executed in this container. The exact feather width and blur strength may need one visual tuning pass after device confirmation.

## Test steps

1. Open the build and allow existing Environment assets to rebuild.
2. Confirm the outer top, left, right, and bottom edges dissolve gradually into the world instead of ending at a hard crop.
3. Zoom in and out after tile preparation completes; the feather should remain consistent when the renderer switches from preview to tiles.
4. Place two Environments together and confirm the existing color-mixed contact seam still appears.
5. Pan and zoom deeply and confirm performance remains usable.
6. Reload the page and confirm saved Environments restore with the alpha feather.
7. Import a new Environment and repeat the checks.
