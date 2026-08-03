# BBP Core v3.11.32 — Environment Card Underlay

## Base
Built directly from `BBP_Core_v3.11.31_TranslucentEnvironmentEdgeBands.zip`.

## Root cause
The v3.11.31 renderer tried to manufacture a thick outline by drawing an edge ring and image-bleed effect over the Environment image. That produced a second inner rounded rectangle and made the Environment read like an image under frosted glass.

The approved visual model is simpler: the Environment image sits on top of a larger translucent card. The visible card margin reads as the outline, and the card owns the shadow.

## Changes
- Removed the renderer functions for the translucent edge ring, image-edge bleed, preview halo, and separate outline strokes.
- Added one `drawEnvironmentCard423()` source of truth for:
  - the translucent card fill;
  - the card's deep layered shadow;
  - a restrained outer structural line;
  - a faint inner material sheen.
- Insets the sharp preview/tile image inside that card.
- Gives the inset image its own smaller rounded clipping radius.
- Keeps selection emphasis on the card rather than adding another image outline.
- Leaves the atmospheric contact seam renderer unchanged and independent.
- Suspends only the expensive card shadow during active movement; the card itself remains visible.

## Preserved
- transactional Environment asset saving;
- startup asset hydration;
- library Environment deletion;
- automatic saving;
- tiled image quality and level selection;
- camera, pan, pinch, and zoom behavior;
- Environment movement and snapping;
- toolbar and context-bar behavior;
- Environment geometry and collision bounds;
- atmospheric blur where adjacent Environments meet.

## Removed obsolete code
- `drawEnvironmentShadowStack423()`
- `drawEnvironmentPreviewHalo423()`
- `drawEnvironmentEdgeBleed423()`
- `drawEnvironmentOutline423()`
- their temporary edge-effect canvas state and call sites

## Validation completed
- `node --check script.js`
- confirmed no remaining references to the removed renderer functions
- confirmed the existing atmospheric seam renderer remains present
- ZIP integrity test

## Known limitation
The exact card inset, translucency, and shadow strength could not be visually verified in the user's browser/device from this environment. They may need one visual tuning pass after device review.

## Device test steps
1. Open the app and confirm saved Environments hydrate with their images.
2. Confirm each Environment image sits inset on one larger translucent rounded card.
3. Confirm the exposed card margin reads as a thick subdued outline, not a bright stroke or inner glass panel.
4. Move two Environments together and confirm the existing atmospheric seam blur remains visible.
5. Separate them and confirm the seam disappears.
6. Pan and zoom deeply; confirm the card remains attached and the image stays sharp.
7. Enter Layout/Image mode and confirm the active card becomes slightly more emphasized without adding a second outline.
8. Reload and confirm saving/hydration behavior is unchanged.
9. Select and delete an Environment from the library; confirm deletion still works.
