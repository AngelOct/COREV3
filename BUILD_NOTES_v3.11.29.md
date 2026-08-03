# BBP Core v3.11.29 — Environment Contact Blur and Deeper Shadow

## Starting point

Built directly from `BBP_Core_v3.11.28_OriginalEnvironmentImageEdgeStack.zip`.

## Root cause

The restored four-layer edge stack correctly added image halo, outline, and outer depth, but neighboring Environment plates were rendered independently. When two plates met, the later plate covered the earlier plate's edge halo and shadow, leaving a visually hard contact line. The shadow stack also needed more visible depth at the current world scale.

## Changes

- Strengthened the existing four-layer Environment shadow stack; no new DOM layer or CSS override was added.
- Added one renderer-owned contact seam pass after all Environment surfaces are drawn.
- Contact seams are calculated only for Environment pairs that satisfy the existing connected/touching geometry thresholds.
- The seam treatment combines:
  - a narrow blurred contact shadow,
  - a very faint cool diffusion highlight,
  - a fine dark contact core.
- Contact effects are skipped during active camera or Environment movement and return when motion stops.
- The environment image interiors, previews, and sharp tiles remain unfiltered.

## Obsolete code removed

None. This pass extends the canonical canvas edge-effect renderer rather than adding a competing implementation.

## Preserved

- import and transactional asset storage
- startup asset hydration
- automatic saving
- library Open/Delete behavior
- tile selection and image quality
- pan, pinch zoom, Environment movement, snapping, focus, and entry
- toolbar and context bar behavior
- Environment geometry and rounded shape

## Validation performed

- `node --check script.js` passed.
- ZIP structure and integrity were checked after packaging.
- Verified the contact effect has a single renderer definition and is called once after the Environment surface loop.

## Known limitation

A complete visual and touch-performance test cannot be run in this container. The blur and shadow strengths require confirmation on the user's display, especially at very deep zoom levels.

## Exact test steps

1. Open the app and confirm saved Environments restore with their images.
2. Place two Environments close enough to connect.
3. Stop moving and inspect their shared edge: it should have a soft, dark contact diffusion rather than a hard cut.
4. Move one Environment away: the contact seam should disappear, while each card keeps its normal outer shadow.
5. Pan and pinch zoom rapidly: expensive contact blur and shadow refinement should pause during motion and return after stopping.
6. Check pale and dark images to confirm the normal rounded outline remains visible.
7. Reload and confirm saving, hydration, and library deletion remain unchanged.
