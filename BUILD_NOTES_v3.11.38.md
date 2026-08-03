# BBP Core v3.11.38 — Corner Shadow Vignette

## Root cause

The alpha-feathered overview assets in v3.11.37 soften the straight sides, but the later rounded canvas clip still leaves the extreme quarter-circle corners visually harder than the surrounding perimeter.

## What changed

- Added one renderer-owned corner vignette pass after the sharp preview and tiles are drawn.
- Uses four low-opacity dark radial gradients, one per corner.
- The gradients are clipped to the existing rounded Environment geometry.
- The effect is strongest only at the extreme corner and fades before reaching the Environment center.
- A corner is skipped when both of its adjoining edges participate in contact seams, preventing the corner treatment from obscuring a connected junction.
- The effect pauses during active movement, panning, and zooming with the other expensive visual refinements.

## Preserved

No changes were made to:

- alpha-feathered preview or tile generation;
- original source-image storage;
- atmospheric contact seams;
- tiling resolution or image quality;
- Environment geometry, movement, snapping, or resizing;
- autosaving, startup hydration, importing, or deletion;
- camera gestures;
- toolbar or context-bar behavior.

## Obsolete code removed

None. This pass adds one narrowly scoped corner treatment and does not duplicate the perimeter feathering or seam systems.

## Validation completed

- `script.js` passed `node --check`.
- ZIP integrity was tested after packaging.
- Source inspection confirmed one corner-vignette definition and one draw call.

## Known limitation

The exact vignette opacity and spread could not be visually verified on the user's display in this environment. The implementation intentionally starts restrained to avoid blackening the Environment corners.

## Test steps

1. Open the project and allow any older Environment assets to finish rebuilding.
2. View one Environment at normal overview scale.
3. Confirm all four corners look softly shadowed rather than sharply clipped.
4. Confirm the straight-side feather from v3.11.37 remains visible.
5. Connect two Environments and confirm their atmospheric seam remains unchanged.
6. Pan and zoom, then stop; confirm the corner treatment returns after motion ends.
7. Reload and confirm saved Environments restore normally.
