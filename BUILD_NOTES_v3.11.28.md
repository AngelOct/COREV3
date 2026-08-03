# BBP Core v3.11.28 — Original Environment Image Edge Stack

## Root cause

The current fixed-viewport renderer draws Environment pixels on one tiled canvas. v3.11.27 restored depth by styling the transparent DOM interaction plate, but the older design did not use a conventional card shadow. It used four independent visual layers around the image: a multi-stage shadow, an enlarged blurred duplicate of the image, the untouched sharp image, and a glass-like outline.

## Changes

- Recreated the old four-layer treatment inside the existing tiled viewport renderer.
- Restored the original four-part shadow values and inset scale.
- Added a low-opacity blurred duplicate of the Environment preview underneath the sharp tiles.
- Kept the actual preview and tile pixels sharp and unchanged.
- Added the original normal, active, and editing outline strengths above the image.
- Disabled the v3.11.27 DOM-plate outline/shadow so the effect is rendered once by the visual renderer rather than duplicated.
- Edge blur and expensive shadow rendering pause during active camera/environment motion, then refine when motion stops, preserving the existing movement-performance policy.

## Removed obsolete code

- Removed the v3.11.27 conventional shadow and outline from the transparent DOM interaction plate.
- Replaced the renderer's single generic canvas shadow with the old layered image-edge system.

## Preserved

No changes were made to Environment persistence, startup hydration, library deletion, imports, tiling resolution/quality, camera behavior, movement, snapping, gestures, toolbar, context bar, or world geometry.

## Validation performed

- `script.js` syntax validation with Node.
- ZIP integrity validation.
- Confirmed the Environment sharp tiles remain the final image layer and are not filtered.
- Confirmed the blur uses the already-loaded preview and does not request or duplicate full-resolution tiles.
- Confirmed the DOM interaction plate no longer duplicates the visual shadow/outline.

## Known limitation

The exact perceived strength of canvas blur and shadow can vary slightly by browser/GPU compared with the older CSS filter stack. Final visual confirmation is required on the target iPhone display.

## Test steps

1. Open the Core Environment overview and confirm every image has a soft color halo, deep shadow, and subtle rounded outline.
2. Compare a pale and a dark Environment against the world background.
3. Select/focus an Environment and confirm the outline brightens without replacing the normal edge treatment.
4. Pan and pinch continuously; confirm movement remains responsive and the expensive blur/shadow refines after motion stops.
5. Zoom deeply into an Environment; confirm the tiled image itself remains sharp and unblurred.
6. Import, reload, open from the library, and delete an Environment to confirm nearby workflows remain unchanged.
