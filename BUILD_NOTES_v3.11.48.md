# BBP Core v3.11.48 — Desktop World Group State Isolation

## Root cause

The prepared World Group was only used after both its manifest and geometry were ready. During BUILDING or ERROR, the renderer fell back to every individual Environment image. On slower desktop builds this meant the browser simultaneously rendered individual tile pyramids, decoded full sources, composed the group, encoded it, and prepared a second tile pyramid. One failed build also stayed permanently in ERROR for the same world signature.

## Changes

- Two or more image Environments never use the visible individual-image fallback.
- The one-Environment path remains the original mature tiled renderer.
- The World Group builder publishes its generated preview and manifest immediately after `prepareFile()`, before waiting for the first durable tile level.
- While the first tiles finish, the renderer shows only that provisional World Group beneath the loading veil.
- If no provisional or prior group exists yet, the canvas stays lightweight and empty beneath the sharp UI rather than rendering every Environment separately.
- Added IndexedDB polling and a 24-second timeout while waiting for the first tile level.
- Added automatic retry with capped exponential backoff after build errors.
- ERROR now shows `Retrying world` instead of silently exposing individual Environments forever.
- Existing valid World Group data is retained while a new revision is being prepared.

## Preserved

- Single-Environment tiling and rendering
- Environment records, positions, selection, movement, deletion, and entry
- Autosave and hydration
- World Group composition quality and tile preparation
- Camera, gestures, toolbar, context bar, people, objects, boundaries, cameras, and paths

## Validation

- `node --check script.js` passed.
- ZIP integrity passed.
- A full desktop GPU/browser run is still required on the user's laptop.

## Test steps

1. Open a clean project with one Environment. Confirm it uses the normal tiled renderer.
2. Add a second Environment.
3. Confirm individual Environment images do not appear as a temporary fallback.
4. Confirm `Preparing world` appears while one provisional composite preview is shown beneath it.
5. Wait for completion and confirm only the prepared World Group remains visible.
6. Pan and zoom on the laptop and compare GPU usage with v3.11.47.
7. Reload the page and confirm the World Group restores.
8. Temporarily interrupt or throttle tile preparation. Confirm the app shows `Retrying world` and retries rather than staying permanently on separate images.
