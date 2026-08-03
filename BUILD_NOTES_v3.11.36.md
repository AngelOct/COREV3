# BBP Core v3.11.36 — Pre-Tile Perimeter Blur

## Base
Built directly from `BBP_Core_v3.11.35_AlphaEdgeOverlay`.

## Root cause
The runtime renderer drew a blurred duplicate over already prepared sharp tiles. The visible Environment asset therefore retained a fundamentally crisp perimeter, and repeated renderer overlays could only add haze rather than make the source pixels themselves soften.

## Engineering change
The outer-edge treatment now belongs to the Environment asset-preparation pipeline:

1. The original uploaded image remains stored unchanged in IndexedDB.
2. The preview is generated from the original rectangular image with a masked perimeter blur applied before any rounded Environment clipping.
3. Every generated tile receives the same edge-only blur before it is encoded and stored.
4. The world renderer draws the prepared preview and tiles normally.
5. Rounded Environment geometry remains a later renderer operation.
6. The runtime alpha-edge overlay from v3.11.35 was removed rather than left as a duplicate effect.
7. The existing atmospheric contact seam remains independent and unchanged.

## Existing asset migration
Saved Environment assets carry an overview-processing version. Assets from older builds are rebuilt from their untouched original IndexedDB source, their old tiles are removed, and a new preview/tile pyramid is generated under the same stable asset ID. Project records and Environment positions do not change.

## Preserved systems
No changes were made to:

- automatic saving or startup hydration;
- Environment import records or library deletion;
- world geometry, movement, snapping, or resizing;
- camera panning, zooming, or focus/enter;
- toolbar or context bar behavior;
- people, objects, cameras, paths, or boundaries;
- the atmospheric blur where Environments touch.

## Validation completed
- `script.js` syntax passed with Node.
- `environment-tile-preparation.js` syntax passed with Node.
- `tile-preparation-worker.js` syntax passed with Node.
- Runtime outer-edge overlay definitions and call sites were removed.
- Existing-asset migration retains the original source Blob and stable asset ID.
- ZIP integrity passed.

## Known limitation
A complete visual and IndexedDB migration test could not be run in a real browser in this environment. The first opening of an older project may briefly show its restored preview while the rebuilt tile pyramid finishes. The exact blur strength still needs confirmation on the target display.

## Device test
1. Open the build with an existing saved Environment.
2. Wait for its preview and tiles to finish rebuilding.
3. Verify that the image center remains sharp.
4. Inspect the top, bottom, left, right, and corners: the image texture itself should soften before the rounded edge is applied.
5. Add a new Environment and verify the same treatment appears after import.
6. Connect two Environments and verify the existing contact blur remains visible where they touch.
7. Pan and zoom deeply and confirm no runtime haze layer appears or changes during movement.
8. Reload and verify all Environment images, positions, and processing restore.
