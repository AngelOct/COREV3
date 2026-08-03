# BBP Core v3.11.42 — Cloud-Field Environment Seam

## Root cause

The v3.11.41 seam compositor produced two sharp half-strips on a 96 px canvas, blurred them by only 6 px, then compressed the result to a 12–30 px screen strip. That reduced the visible blur to roughly 1–2 px. The seam also used the wrong fade axis for its side boundaries and drew a dark center stroke, so it read as a solid divider instead of cloud-like diffusion. Its screen-space width cap also made the divider increasingly obvious at deep zoom.

## Changes

- Preserved the original-source strip architecture.
- Increased source-strip width and overlap before compositing.
- Composed the seam at 192 px across instead of 96 px.
- Increased the combined-field blur from 6 px to 26 px.
- Added a true cross-axis opacity falloff so the cloudy field dissolves back into both Environment images.
- Kept a separate length-axis fade for the rounded/exposed seam ends.
- Removed the explicit dark center stroke.
- Replaced the fixed 12–30 px screen seam with a world-relative width derived from the connected Environment sizes and camera scale.
- Kept the same image-colored cached seam during movement.

## Preserved

No changes were made to rounded alpha feathering, Environment import, tile preparation, storage, autosave, hydration, deletion, camera gestures, movement, snapping, resizing, toolbar, context bar, people, objects, boundaries, cameras, or paths.

## Static validation

- `script.js` passed `node --check`.
- ZIP integrity was verified after packaging.

## Device test

1. Open the project with two saved Environments.
2. Move them together until the shared edge activates.
3. Confirm there is no identifiable center line.
4. Confirm the transition reads as a cloudy field rather than a solid crossfade strip.
5. Zoom deeply in and out; the seam should scale with the Environment geometry instead of collapsing into a narrow tube.
6. Pan while connected; the image-colored seam should remain visible.
7. Separate the Environments; the seam should disappear and isolated rounded feathering should remain.

## Known limitation

The exact visual strength could not be tested on the user's display in this environment. The seam blur and width may still need one restrained numeric tuning pass after device confirmation, but the compositor architecture and zoom behavior have been corrected.
