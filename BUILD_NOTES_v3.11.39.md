# BBP Core v3.11.39 — Rounded Alpha Corner Feather

## Base

Built from `BBP_Core_v3.11.38_CornerShadowVignette.zip`.

## Root cause

The prepared preview and perimeter tiles used a rectangular alpha-distance mask. Their straight sides feathered correctly, but the corner regions stayed opaque. The world renderer then applied a hard rounded clip, producing the visible crisp quarter-circle corners. The runtime corner vignette could darken those pixels but could not soften the silhouette because it was clipped to the same hard shape.

## Changes

- Replaced the rectangular perimeter-distance calculation in both the main-thread and worker tile pipelines with one rounded-rectangle signed-distance mask.
- The same mask now controls straight-edge and curved-corner transparency, so the alpha falloff follows the actual Environment shape.
- Bumped the overview-processing version so existing assets rebuild from their original stored source.
- Bumped the tile worker URL version so browsers do not reuse the previous worker.
- Removed the runtime corner-vignette renderer and its call site.
- Removed the exact hard rounded clip from the world image renderer. The prepared preview and edge tiles now own the rounded silhouette and feather.
- Retained the existing deep shadow and atmospheric contact-seam renderer.

## Obsolete code removed

- `drawEnvironmentCornerVignette423`
- Runtime corner-vignette invocation
- Exact image-radius runtime clipping block
- Rectangular-only alpha-distance calculations in both preparation paths

## Preserved

No changes were made to Environment import, automatic saving, IndexedDB hydration, deletion, tile-level selection, camera movement, panning, pinch zoom, Environment movement, snapping, resizing, toolbar actions, context-bar actions, people, objects, paths, or contact-seam behavior.

## Validation completed

- `node --check script.js`
- `node --check environment-tile-preparation.js`
- `node --check tile-preparation-worker.js`
- Confirmed obsolete vignette references are absent.
- Confirmed processing and worker cache versions changed.
- Confirmed ZIP integrity after packaging.
- Numerically checked the rounded signed-distance mask: corner pixels resolve to transparent, the curved boundary feathers inward, and interior pixels resolve to fully opaque.

## Known limitation

A full browser migration/render test could not be completed in this environment. Existing saved Environment assets must finish their automatic rebuild before the corrected corners appear. During that rebuild, the preview may temporarily display before all tile levels finish.

## Test steps

1. Open the build and wait for the saved Environment to restore.
2. Keep the page open long enough for the asset migration to rebuild the preview and edge tiles.
3. Inspect all four corners while zoomed in. The alpha fade should curve around each corner rather than ending in a crisp quarter-circle.
4. Zoom out and pan deeply to verify performance remains unchanged.
5. Add a new Environment and confirm its corners are feathered immediately after preparation.
6. Move two Environments together and confirm the existing atmospheric seam still appears where they touch.
7. Separate them and confirm the independent rounded corner feather returns.
8. Reload the page and confirm both images restore, positions remain saved, and the corners remain feathered.
