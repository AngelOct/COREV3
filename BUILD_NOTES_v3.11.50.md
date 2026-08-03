# BBP Core v3.11.50 — Continuous Camera + In-Place Tile Refinement

## Confirmed root causes

The v3.11.49 diagnostics showed that desktop frames were inexpensive to draw, but were scheduled only when a mouse `pointermove` event arrived. Desktop pointer updates were often separated by roughly 200–400 ms, while iPhone touch updates were usually separated by 16–17 ms. The camera therefore moved in visible steps on desktop even though each canvas draw took only a few milliseconds.

The renderer also intentionally replaced the settled tile level with a lower movement level. On pointer release it switched back to the resting level. If that level was not immediately renderable, the preview became visible while tiles were requested again, which looked like the Environment reloaded.

## Changes

- Mouse/touch pointer events now publish the latest desired camera position.
- A short-lived `requestAnimationFrame` interpolator presents sparse desktop pointer updates across display frames.
- The interpolator stops after reaching the latest input and does not create a permanent idle render loop.
- Coalesced Pointer Events are used when the browser provides them.
- Pointer release snaps to the exact final pointer position before persistence.
- A ready tile level remains the active level throughout camera motion.
- Camera motion no longer clears or downgrades the current rendered tile level.
- Higher-detail resting tiles refine in place only after they are ready; the current level remains visible underneath.
- Existing preview, tile cache, World Group, shadow, feathering, autosave, toolbar, context bar, and interaction systems were preserved.

## Obsolete behavior removed

- Event-frequency-only desktop camera presentation.
- The movement branch that cleared `previousLevel` and replaced `currentLevel` with a lower level or `null`.
- The forced low-detail-to-resting-detail reload cycle on pointer release.

## Validation performed

- `script.js` passed `node --check`.
- Source assertions confirm there is one pan RAF owner and no remaining motion downgrade branch.
- ZIP integrity was tested after packaging.

A real mouse/trackpad and iPhone browser session cannot be reproduced in this container, so device-level smoothness still requires confirmation.

## Test steps

1. Open one Environment on the laptop.
2. Pan continuously for at least ten seconds. Motion should update smoothly rather than in 200 ms steps.
3. Release the pointer. The current image should remain visible without returning to the preview or visibly reloading tiles.
4. Repeat while deeply zoomed in and while zoomed far out.
5. Stop moving. The renderer should become idle rather than continuing a permanent animation loop.
6. Repeat with a ready multi-Environment World Group.
7. On iPhone, verify that touch pan, pinch zoom, focus/enter, and the existing World Group still behave normally.
8. Open DBG and export another report. During desktop panning, frame intervals should cluster near display refresh rather than 200–400 ms, while idle scheduled FPS should return to zero.
