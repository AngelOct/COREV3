# BBP Core v3.11.33 — Full-Size Environment Plates

## Root cause

v3.11.32 rendered each Environment as a smaller image inset inside a translucent card. That model guaranteed a visible frame and prevented the actual image bounds from touching, so it could not match the approved reference.

## What changed

- Removed the visible translucent card fill, card stroke, inner sheen, and image inset.
- Restored the sharp Environment image to the full Environment geometry.
- Kept the existing rounded clipping on the full-size image.
- Added restrained dark image-colour diffusion beneath isolated outer edges.
- Kept the existing deep layered shadow, without any pale outer ring.
- Kept the existing atmospheric seam renderer so adjacent Environment images still blend where their true bounds touch.
- Disabled the old Navigate-mode DOM halo that could add a pale ring around the active/focused Environment.

## Obsolete code removed

- `drawEnvironmentCard423` translucent card material.
- Card gradient fill.
- Card structural stroke and inner sheen.
- Per-Environment image inset and smaller inner radius.
- Navigate-mode active/focused pale DOM halo.

## Preserved

No changes were made to:

- automatic saving;
- startup asset hydration;
- library deletion;
- import flow;
- tile selection or image resolution;
- camera pan/zoom;
- Environment movement, snapping, or resizing;
- toolbar or context bar behavior;
- Environment geometry or persistence data.

## Validation performed

- `script.js` passed `node --check`.
- `index.html` passed a structural HTML parser check.
- Confirmed the old card renderer and image-inset calculations are no longer referenced.
- Confirmed the atmospheric seam renderer and its call site remain unchanged.
- Confirmed the Navigate-mode pale DOM halo is disabled at its original effective rule.
- ZIP integrity was verified after packaging.

## Known limitation

The exact strength of the dark outer-edge diffusion and shadow could not be visually confirmed in the user's browser from this environment. No claim is made that visual tuning is final until tested on the target display.

## Exact test steps

1. Open the build and confirm saved Environments restore with their images.
2. Place two Environments so their true outer edges touch.
3. Confirm there is no gray card margin or pale outer ring.
4. Confirm the Environment images fill their complete rounded shapes.
5. Confirm the atmospheric image-colour blur remains visible only where the Environments touch.
6. Separate the Environments and confirm the contact seam disappears.
7. Confirm isolated outside edges have only restrained dark diffusion and deep shadow.
8. Pan and zoom deeply; confirm the expensive effects pause during motion and return afterward.
9. Move, resize, delete, reload, and import another Environment to verify nearby workflows remain intact.
