# BBP Core v3.11.43 — Symmetric Cloud Seam + Gap Panning

## Root cause

The v3.11.42 compositor drew both Environment sources into one canvas using normal source-over order. The second source could cover the first, and the two opacity masks were not true mirrors. This made one Environment contribute more visibly than the other, especially for top/bottom connections.

The invisible seam button also remained an input surface. Although camera handlers existed on the canvas, the seam element still owned the hit area and made gap navigation unreliable.

## Changes

- Built one independent blurred layer for each Environment source.
- Applied mirrored cross-axis masks so both sides contribute equally.
- Combined the layers at equal strength using additive composition.
- Added a final diffusion pass to remove readable strip structure.
- Derived source-strip thickness from the Environment geometry instead of one fixed percentage.
- Used the same compositor for left/right and top/bottom contacts by swapping axes.
- Made seam buttons visual-only with `pointer-events: none`.
- Moved seam-tap detection to coordinate-based hit testing after the shared camera gesture, so dragging in the gap pans while a stationary seam tap can still enter layout mode.

## Preserved

No changes were made to rounded alpha feathering, asset preparation, tiling levels, autosave, startup hydration, library deletion, Environment geometry, snapping, toolbar, context bar, people, objects, boundaries, cameras, or paths.

## Validation

- `script.js` passed `node --check`.
- ZIP integrity passed.
- Source inspection confirms the seam no longer receives pointer events and both source layers are independently blurred before equal composition.

## Device test

1. Place two Environments side by side and verify both images visibly diffuse into the contact.
2. Stack two Environments vertically and verify the same cloudy blend appears across the top/bottom contact.
3. Drag from the space/seam between Environments and confirm the world pans immediately.
4. Tap the seam without moving and confirm the previous seam-tap layout behavior still works.
5. Pan and zoom repeatedly and verify the seam remains visible.
