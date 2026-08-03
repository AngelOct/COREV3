# BBP Core v3.11.49 — Renderer Diagnostics Pass

## Scope

Instrumentation only. This build does not alter world quality, canvas DPR policy, tile-level selection, cache size, render scheduling, blur/shadow behavior, World Group preparation, autosave, input handling, or UI behavior.

## Added diagnostics

Tap the **DBG** pill in the lower-right corner. On desktop, `Alt + Shift + D` also toggles the panel.

The panel reports:

- CSS viewport and backing-canvas dimensions
- browser DPR and the renderer's actual world-canvas scale
- camera zoom and movement state
- last, average, and peak measured renderer-frame cost
- observed renderer updates per second and rolling frame interval statistics
- active path: single Environment or World Group
- World Group status, revision, provisional state, and error state
- current and desired tile level for each rendered surface
- resident, needed, ready, loading, pending, and failed tile counts
- tiles, previews, tile requests, shadows, and seams used by the last frame
- visual-image and rendered-person counts
- JavaScript heap information where the browser exposes it

The **Export** button downloads a JSON report containing device/browser/GPU information and a rolling five-to-six-minute sample history.

## Obsolete code removed

None. This is a diagnostic pass and does not replace production behavior.

## Static validation

- `script.js` syntax checked with Node.
- `startup.js`, `environment-tile-preparation.js`, and `tile-preparation-worker.js` syntax checked with Node.
- ZIP integrity checked after packaging.

## Exact comparison test

Run the same sequence on the phone and laptop:

1. Open a project with exactly one Environment.
2. Open **DBG** and leave the camera idle for 10 seconds.
3. Pan continuously for 10 seconds.
4. Zoom in deeply, then pan for 10 seconds.
5. Zoom far out, then pan for 10 seconds.
6. Stop and wait 10 seconds for refinement.
7. Press **Export**.
8. Repeat with two or more Environments after the World Group becomes ready.
9. Send both exported JSON reports.

## Known limitation

Browser-reported GPU memory is not exposed to JavaScript. The report therefore measures canvas pixels, tile/cache counts, frame cost, update frequency, JavaScript heap (when available), and the WebGL renderer string as indirect evidence. The diagnostics panel itself polls twice per second and does not force world renders.
