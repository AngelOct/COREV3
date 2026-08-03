# BBP Core v3.11.35 — Alpha Edge Overlay

## Base
Built directly from `BBP_Core_v3.11.34_IsolatedOuterEdgeFeather.zip`.

## Root cause
The v3.11.34 outer-edge path used both an underlay and an overlay. The underlay could not soften the visible silhouette because the full-size sharp Environment was still drawn over it, while the top overlay was too weak and dark to read as an image blur.

## Change
The obsolete two-part outer diffusion path was replaced with one renderer-owned overlay:

1. The full-size preview and sharp tiles render normally.
2. A blurred copy of the same visible Environment preview is generated.
3. An alpha gradient keeps that copy only within a narrow isolated perimeter band.
4. The masked blurred copy is drawn once over the sharp Environment.
5. Any edge touching another Environment is omitted from this overlay, leaving the existing atmospheric contact seam as the only shared-edge treatment.

## Removed
- Outer-edge blurred underlay draw pass.
- Underlay expansion and opacity logic.
- Previous diffusion function and stale diffusion naming.

## Preserved
No changes were made to:

- Environment importing or autosave;
- IndexedDB hydration;
- library deletion;
- tile selection, loading, or image quality;
- Environment geometry, movement, snapping, or resizing;
- camera pan, pinch, or zoom;
- toolbar or context-bar behavior;
- atmospheric contact-seam rendering.

## Validation completed
- `node --check script.js`
- `node --check startup.js`
- `node --check environment-tile-preparation.js`
- `node --check tile-preparation-worker.js`
- verified one outer-edge preparation function and one outer-edge draw call remain;
- verified the old underlay function and call are absent;
- ZIP integrity test.

## Known limitation
The exact visual blur strength could not be confirmed on the user's display. The renderer pauses the overlay during active pan, zoom, and Environment movement, then restores it when motion stops, matching the existing effects-performance behavior.

## Test steps
1. Open the project and let a saved Environment hydrate.
2. Inspect the top, left, right, and bottom isolated edges after movement stops.
3. Confirm the outer edge texture visibly softens while the center stays sharp.
4. Place two Environments so they touch.
5. Confirm the existing color-mixed seam remains at the shared edge and the new outer overlay does not stack there.
6. Separate them and confirm the isolated-edge overlay returns.
7. Pan and pinch deeply, then stop; confirm the effect returns without changing image quality.
8. Reload and confirm saved Environment images still restore.
