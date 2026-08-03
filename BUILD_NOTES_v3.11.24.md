# BBP Core v3.11.24 — Transactional Environment Assets

## Base

Built directly from the untouched `BBP_Core_v3.11.23_ViewportWorldRendererIntegration` project.

## Root cause

The original import transaction inserted an Environment into `environments257` and autosaved it while `background.image` was still empty. Its only visible source at that moment was a temporary in-memory object URL. If the page reloaded or navigation interrupted preparation, the Environment record survived but its visual did not.

The completed preview and complete tile manifest were also copied into localStorage after preparation, duplicating data already stored in IndexedDB.

## Changes

- Environment image imports now call the existing IndexedDB repository's `prepareFile()` first.
- The repository must return and re-restore a durable preview and manifest before the Environment model record is created.
- Only after that verification does the existing `finishUploadedEnvironment()` add the Environment, autosave, render, and schedule camera fitting.
- Higher-resolution tiles still continue preparing through the existing repository pipeline.
- Persisted Environment records now retain lightweight metadata and the stable `tileAssetId420` only.
- For durable IndexedDB-backed Environment records, localStorage no longer stores:
  - `background.image` base64 preview data
  - `background.tileManifest419`
  - `background.tileManifestId419`
  - `background.tilePreparation420`
- Runtime state still receives the preview and manifest, so the current renderer and tiling system remain unchanged.
- The existing non-IndexedDB fallback still stores its Data URL because it has no durable asset repository.

## Obsolete behavior removed

- Creating and saving a real Environment before its durable preview exists.
- Using a temporary object URL as the only visual source for a persisted Environment.
- Reserving a migration request merely to prevent the renderer from racing the fresh import.
- Persisting duplicate IndexedDB preview/manifest payloads inside Environment project records.

## Validation performed

- `node --check script.js` passed.
- Serializer test confirmed durable Environment previews/manifests are excluded while stable asset IDs and unrelated saved-library previews remain.
- ZIP integrity was checked after packaging.
- Static inspection confirmed the renderer, camera, movement, snapping, toolbar, context bar, CSS, and tile worker were not edited.

## Known limitation

A full browser import/reload interaction could not be completed in the container because the historical app did not finish loading in headless Chromium within the time limit. IndexedDB behavior and iPhone touch behavior require on-device confirmation.

## Exact test steps

1. Open the build in the same browser/origin used for BBP testing.
2. Add one Environment image.
3. Confirm no Environment card appears until the preview preparation finishes.
4. Move the Environment, pan, pinch, and zoom deeply.
5. Add a second Environment.
6. Navigate away from Core and return.
7. Reload the page.
8. Confirm both Environment images restore rather than appearing as blank cards.
9. Add a third Environment after reload.
10. Confirm all three remain movable and connected.
11. In browser storage tools, inspect the project localStorage entry and confirm durable Environment records contain `tileAssetId420` but no `data:image/...` value in `background.image` and no full `tileManifest419` object.
12. Confirm image quality, tiling refinement, toolbar, context bar, snapping, focus/enter, and camera behavior match v3.11.23.
