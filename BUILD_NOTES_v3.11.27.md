# BBP Core v3.11.27 — Environment Edge and Shadow Restoration

## Base

Built directly from `BBP_Core_v3.11.26_LibraryEnvironmentDeletion.zip`.

## Root cause

The fixed-viewport renderer intentionally made the transformed DOM Environment plates transparent hit targets. A later ownership rule also forced their effective `border-radius`, `outline`, and `box-shadow` to zero. Because the viewport canvas renders the image pixels separately, this removed the persistent card edge and depth even though the Environment image itself remained rounded.

## Changes

- Restored the Environment plate's rounded geometry using the existing `--world-plate-radius` value.
- Added a persistent low-contrast edge outline that follows the Environment image boundary.
- Added a two-stage drop shadow behind every Environment plate.
- Preserved the stronger existing selection outline in Layout and Image modes.
- Updated active and invalid states so their status ring is layered with, rather than replacing, the normal drop shadow.
- Edited the original effective world-plate rules; no duplicate override section, new elements, renderer code, or event listeners were added.

## Preserved

No changes were made to:

- viewport tiling or image resolution;
- startup hydration and automatic saving;
- library Environment deletion;
- camera pan or pinch zoom;
- Environment movement, snapping, focus, or entry;
- toolbar or context-bar behavior;
- world markup or JavaScript.

## Validation performed

- Confirmed the project archive expands correctly.
- Confirmed the change is limited to the existing effective Environment plate rules in `style.css` plus this note.
- Confirmed JavaScript files are byte-identical to v3.11.26.
- Confirmed CSS brace counts remain balanced.
- Confirmed ZIP integrity after packaging.

## Known limitation

A real browser/device visual test could not be completed in this environment. Shadow strength and outline contrast therefore require on-device confirmation.

## Exact test steps

1. Open the project and confirm a restored Environment still loads with its image.
2. Confirm a thin outline follows all four rounded edges of the image.
3. Confirm a soft drop shadow separates the Environment from the world background.
4. Pan and pinch zoom at several depths; confirm the outline and shadow remain attached to the Environment.
5. Switch between Navigate, Layout, and Image modes.
6. In Layout mode, select an Environment and confirm the stronger selection ring remains distinct from the normal edge and shadow.
7. Move an Environment and confirm the visual effects move with it without affecting drag behavior.
8. Select an Environment in the library, then use Open and Delete to confirm the v3.11.26 workflow still works.
9. Reload and confirm automatic restoration remains unchanged.
