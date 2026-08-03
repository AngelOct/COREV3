# BBP Core v3.11.34 — Isolated Outer Edge Feather

## Base
Built directly from `BBP_Core_v3.11.33_FullSizeEnvironmentPlates.zip`.

## Root cause
The existing outer-edge diffusion was rendered only beneath the fully opaque Environment plate. The blur could extend outside the plate, but the actual perimeter pixels remained sharp because the full-resolution tiles were drawn over it at 100% opacity.

## Change
The Environment renderer now prepares one reusable edge-diffusion buffer from the restored preview. A narrow directional alpha mask keeps the buffer only along isolated outer edges.

The same masked buffer is drawn:

1. beneath the sharp plate, slightly expanded, for restrained image-colour bleed into the world; and
2. above the sharp tiles, at low opacity, so the visible outermost pixels soften while the image center stays sharp.

The renderer calculates contact-edge ownership once per frame from the existing atmospheric seam relationships. Any edge participating in a contact seam is excluded from the outer-edge mask, preventing the two effects from stacking.

## Preserved
No changes were made to:

- Environment geometry or rounded shape
- atmospheric contact-seam sampling or visual settings
- tile selection, image resolution, or level fading
- import, autosave, startup hydration, or IndexedDB assets
- library selection or deletion
- camera pan, pinch, zoom, movement, snapping, or resizing
- toolbar, context bar, people, objects, paths, or CSS

## Removed/replaced
The old single underlay-only `drawEnvironmentEdgeDiffusion423` implementation was replaced by one edge-buffer preparation path with explicit underlay and overlay draws. No duplicate edge-effect path remains.

## Validation completed
- `node --check script.js` passed.
- ZIP integrity test passed.
- Source diff was reviewed to confirm changes are confined to the Environment canvas effect renderer.

## Known limitation
The exact blur strength and feather width could not be visually confirmed on the user's display in this environment. The effect pauses during active camera/environment movement, matching the existing performance policy, and refines when movement stops.

## Device test
1. Open the app and allow saved Environments to hydrate.
2. View one isolated Environment at normal zoom.
3. Confirm the top, outside corners, left, right, and bottom perimeter visibly soften into the dark world while the center remains sharp.
4. Connect two Environments edge-to-edge.
5. Confirm the shared edge keeps the existing color-mixed atmospheric seam and does not receive the isolated outer-edge blur.
6. Separate the Environments and confirm the newly isolated edges regain the outer blur.
7. Pan and pinch-zoom deeply; confirm movement remains responsive and the edge effect returns after motion stops.
8. Reload and confirm saved images, toolbar, context bar, and deletion still work.
