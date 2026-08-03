# BBP Core v3.11.51 — Connected World Group Plates

## Scope

This pass changes only the one-time World Group asset composition. The runtime tiled renderer, camera, saving, World Group lifecycle, toolbar, context bar, and interactions are unchanged.

## Changes

- Reuses one contact list for image blending and silhouette construction.
- Marks each Environment side as exposed or connected.
- Keeps rounded corners only where both corner-forming sides are exposed.
- Opens corners adjacent to connected sides so joined Environments read as connected plates.
- Draws solid alpha bridges across each detected contact before outer feathering.
- Replaces additive (`lighter`) contact blending with normal alpha compositing to avoid pale glowing seam bars.
- Applies outer feathering after the complete connected silhouette has been built.
- The final connected image is still encoded once and tiled through the existing preparation pipeline.

## Expected visual result

- One Environment: unchanged.
- Multiple Environments: exposed outside corners remain rounded; touching edges dissolve into one another; internal joins no longer retain fully rounded card corners; the cloudy transition preserves source colors.

## Test

1. Load one Environment and verify its existing rounding and feathering.
2. Add a second Environment side-by-side and wait for `Preparing world` to finish.
3. Confirm the joined sides open into each other and the seam is cloudy rather than bright.
4. Stack two Environments vertically and confirm the same behavior.
5. Pan and zoom on phone and desktop. This pass does not attempt to fix the separately identified renderer-remount or desktop scheduling issues.
