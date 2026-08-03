# BBP Core v3.11.40 — Persistent Adaptive Environment Seam

Built from `BBP_Core_v3.11.39_RoundedAlphaCornerFeather.zip`.

## Root cause

The refined atmospheric seam returned early whenever the renderer entered motion mode. This preserved frame rate, but it made connected Environments visibly disconnect while panning, zooming, or moving and reconnect after release.

The resting seam was also broader and lighter than the approved reference, so it read as a pale fog strip rather than a narrow image-coloured transition with depth.

## What changed

- Added a lightweight motion seam that remains visible while panning, zooming, and moving.
- The motion seam uses only two inexpensive blurred strokes and does not sample the world canvas.
- Kept the refined sampled-image seam for the settled state.
- Narrowed the refined seam's sampling region and feather falloff.
- Reduced the broad bloom substantially.
- Increased image-colour saturation slightly while lowering brightness.
- Strengthened and narrowed the dark contact center.
- Kept the existing horizontal asymmetry for stacked Environments.

## Obsolete behavior removed

- Removed the `moving` early return that made the seam disappear completely.
- Replaced the wide pale resting-seam tuning with the narrower approved treatment.

## Preserved

No changes were made to:

- rounded alpha corner feathering;
- Environment import, asset preparation, or tiles;
- autosave or startup hydration;
- Environment deletion;
- camera, pan, pinch, movement, snapping, or resizing;
- toolbar or context bar;
- people, objects, boundaries, cameras, or paths.

## Validation performed

- `script.js` syntax checked with Node.
- `startup.js`, `environment-tile-preparation.js`, and `tile-preparation-worker.js` syntax checked with Node.
- Confirmed the seam renderer no longer exits solely because `moving === true`.
- Confirmed the motion fallback avoids `drawImage` world sampling and canvas-buffer allocation.
- ZIP integrity checked after packaging.

## Device test

1. Open a project containing two touching Environments.
2. At rest, verify the seam is narrow, image-coloured, and has a soft dark center.
3. Pan continuously. The refined seam may simplify, but the Environments must remain visibly connected.
4. Release. The refined colour-sampled seam should replace the fallback without a disconnect/reconnect flash.
5. Pinch zoom in and out and repeat the same check.
6. Move one Environment while it remains adjacent to another. A lightweight seam should remain during motion.
7. Separate the Environments. The seam should disappear.
8. Reconnect them horizontally and vertically to verify both orientations.

## Known limitation

The exact visual transition between fallback and refined seam still requires confirmation on the target display. The renderer swaps quality levels on the next animation frame rather than running an opacity animation, but it no longer removes the seam during motion.
