# BBP Core v3.11.25 — Startup Environment Asset Hydration

## Root cause

v3.11.24 correctly stopped persisting large preview images and tile manifests in localStorage. It persisted only the stable IndexedDB asset ID. On startup, however, the existing resume path still expected an inline preview or manifest. It therefore tried to migrate an empty source instead of calling the repository's existing `restore(assetId)` operation. The Environment geometry restored, but its image did not.

## Changes

- Added one startup hydration path for image Environments that have a durable `tileAssetId420` but no runtime preview or manifest.
- Calls the existing IndexedDB repository `restore(assetId)` method.
- Reattaches the restored preview and manifest to the live runtime Environment only.
- Registers the restored manifest and resumes unfinished tile preparation through the original tile system.
- Prevents the old migration path from calling `prepareSource("")` while hydration is pending.
- Rerenders after hydration completes.
- Uses an unobtrusive empty interaction anchor while hydration is pending instead of the normal blank Environment surface.
- Keeps the persisted snapshot lightweight; runtime preview and manifest data are still stripped by the v3.11.24 serializer.

## Removed/replaced behavior

- Replaced the startup assumption that every image Environment already has an inline preview or manifest.
- Prevented empty-source migration for records that already reference a durable IndexedDB asset.

## Preserved

- Transactional import
- Automatic saving
- Tiling and tile quality
- Camera and gestures
- Environment movement and snapping
- Toolbar and context bar
- World appearance and CSS
- Existing IndexedDB schema

## Validation performed

- `node --check script.js` passed.
- ZIP integrity test passed.
- Confirmed there is one hydration request per Environment instance.
- Confirmed hydration uses the existing repository `restore(assetId)` API and the existing attachment/resume functions.

A full browser IndexedDB reload test could not be run because the available container does not include a browser automation package. On-device restoration remains the required final verification.

## Exact test steps

1. Open the build and import one Environment image.
2. Wait until it renders sharply.
3. Move it and zoom/pan to confirm existing behavior.
4. Reload the browser page.
5. Confirm the Environment restores with its image rather than a blank surface.
6. Navigate away from Core and return; confirm it remains visible.
7. Import a second Environment, reload again, and confirm both restore.
8. Confirm toolbar and context-bar controls still respond.
9. Confirm no new blank Environment card appears.
