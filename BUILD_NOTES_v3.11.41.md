# BBP Core v3.11.41 — Source-Strip Environment Seam

## Root cause
The previous seam sampled the already-rendered world canvas. Because connected Environment assets already contained transparent perimeter feathering, that sample included the dark world gap between them. Blurring the sample could only soften the dark channel; it could not restore image pixels removed by the alpha feather.

## Changes
- Added a repository read for each Environment's untouched original source Blob.
- Added a runtime cache for decoded unfeathered source images.
- Replaced viewport sampling and gray motion strokes with a source-strip compositor.
- Samples the true edge strip from both connected source images.
- Crossfades and lightly blurs those source colors across the shared boundary.
- Uses the same cached composed seam during movement, so the connection does not disappear or change to gray.
- Retains only a restrained dark contact core; no pale bloom or black gap is sampled.
- Leaves isolated rounded alpha feathering unchanged.

## Removed obsolete behavior
- Sampling seam pixels from `viewportCanvas`.
- Broad pale atmospheric bloom.
- Separate gray/dark motion fallback strokes.

## Static validation
- `node --check script.js`
- `node --check environment-tile-preparation.js`
- ZIP integrity test

## Device test
1. Open two saved Environments and place them against one another vertically and horizontally.
2. Confirm the contact contains color from both images rather than black/gray world color.
3. Pan and pinch continuously; the seam should remain present and retain its colors.
4. Release and confirm there is no visible pop from gray fallback to sampled blur.
5. Separate the Environments; the seam should disappear and isolated alpha feathering should remain.
6. Reload; confirm saved Environments and their images still restore normally.

## Known limitation
The exact seam width and color balance require visual confirmation on the target display. Source strips assume the current Environment image mapping, which displays the full source over the Environment geometry.
