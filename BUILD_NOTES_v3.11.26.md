# BBP Core v3.11.26 — Library Environment Deletion

## Base

Built directly from `BBP_Core_v3.11.25_StartupEnvironmentAssetHydration.zip`.

## Root cause

Environment assets could be selected and opened from the bottom library, but the library had no management selection state and no deletion command. Deletion therefore had no safe way to target a specific saved Environment independently of whichever Environment happened to be active in the world.

## What changed

- Added one transient library-selection value owned by the Environment library UI. It is not part of project state and is not autosaved.
- A first tap on an Environment library card now selects that exact card rather than immediately changing the world.
- When a library Environment is selected, the existing context bar changes to `Open | Delete`.
- `Open` preserves the prior library-to-world behavior for the selected Environment.
- `Delete` removes only the exact selected Environment record.
- People assigned to the deleted Environment are removed with it.
- Runtime preview and hydration entries for the deleted Environment are released.
- If the active Environment is deleted, the nearest remaining Environment becomes active; if none remain, the world becomes empty.
- Existing asset pruning removes the source/preview/tiles only after no remaining Environment references the asset ID.

## Obsolete behavior removed

- A library-card click no longer immediately changes the active world Environment. That listener was replaced by the explicit library selection → context action workflow.

## Preserved

- Automatic saving
- Startup asset hydration
- Transactional image import
- Tiled rendering and image quality
- Camera, pan, pinch, focus, movement, snapping, and resizing
- Toolbar and normal Navigate / Person / Object context behavior
- Environment Add card and import workflow

## Validation performed

- `node --check script.js` passed.
- Confirmed one transient selection declaration and one deletion implementation.
- Confirmed the previous immediate-open library listener was removed rather than duplicated.
- Confirmed the selected Environment ID is used for deletion, not `activeEnvironmentId257`.
- Confirmed ZIP integrity after packaging.

A full browser interaction test could not be executed because this environment blocks Chromium from loading localhost pages (`ERR_BLOCKED_BY_ADMINISTRATOR`). Touch behavior therefore still requires device confirmation.

## Exact test steps

1. Open the app and expand the Environment library.
2. Tap an Environment card that is not currently active.
3. Confirm the card receives a brighter selected outline.
4. Confirm the context bar changes to `Open | Delete`.
5. Tap `Open`; confirm that exact Environment becomes active and the library closes.
6. Reopen the library and select a different Environment.
7. Tap `Delete`; confirm only that selected Environment disappears from both the library and world.
8. Delete the currently active Environment; confirm a nearby remaining Environment becomes active.
9. Delete the final Environment; confirm the world becomes empty and the Add card remains usable.
10. Import a new Environment, reload the page, and confirm autosave/startup hydration still restore it.
11. Verify pan, pinch zoom, movement, snapping, toolbar buttons, and Navigate / Person / Object still work.
