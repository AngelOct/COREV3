# BBP Core v3.11.31 — Translucent Environment Edge Bands

## Root cause

The previous renderer still defined Environment edges primarily with thin strokes. That made the cards read like outlined icons rather than the approved reference, where a thick, subdued translucent band carries the shape and the image softly bleeds into it.

## What changed

- Replaced the thin-outline-first treatment with a thick translucent edge band.
- The band is a low-opacity neutral white fill, not a bright stroke.
- Added a renderer-owned edge-pixel bleed layer:
  - uses the existing Environment preview;
  - keeps only an edge ring;
  - blurs that ring into the translucent band;
  - never blurs the image interior or sharp tiles.
- Retained only faint outer and inner structural lines so the band remains readable.
- Reduced the older broad preview halo so it supports depth instead of competing with the new band.
- Preserved the existing atmospheric color seam between adjacent Environments without changes.
- Preserved the existing deep layered drop shadow.

## Obsolete behavior removed

- The thin, relatively bright two-stroke outline as the primary Environment edge treatment.

## Validation performed

- `node --check script.js` passed.
- ZIP integrity test passed.
- Confirmed the atmospheric seam renderer code was not edited.
- Confirmed no changes to storage, hydration, import, deletion, tiling selection, camera, gestures, toolbar, context bar, or world geometry.

## Known limitation

The exact opacity and thickness must be judged on the user's display. Browser/device visual testing is not available in this environment.

## Test steps

1. Open the app and allow saved Environments to hydrate.
2. View one isolated Environment.
3. Confirm the edge reads as a thick, subdued translucent fill—not a bright line.
4. Confirm the image remains visible beneath the band and softly blurs into it.
5. Confirm the image centre and tiles remain sharp.
6. Connect two Environments vertically and horizontally.
7. Confirm the existing atmospheric seam remains visible and independent from the edge band.
8. Pan, pinch zoom, move an Environment, navigate away and back, and reload.
9. Confirm saving, hydration, deletion, toolbar, and context bar behavior remain unchanged.
