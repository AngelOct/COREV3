BBP Core v3.11.23 — Viewport World Renderer Integration
=======================================================

Starting point
--------------
BBP_Core_v3.11.22_ProductionEnvironmentTileIntegration.zip

Purpose of this pass
--------------------
v3.11.20 proved that a fixed viewport tile canvas could zoom deeply and reverse
smoothly. v3.11.22 connected tile preparation to normal project storage, but the
production page still left the original full-resolution Environment and person
images inside the deeply transformed DOM world. This pass gives one fixed
viewport renderer ownership of the visible Environment world.

Root cause
----------
The v3.11.22 production page rendered the prepared Environment tiles in a
viewport canvas while it continued to transform the old visual DOM scene on
every camera frame. That scene still contained full source images, person image
elements, rounded masks, shadows, blur layers, and selection filters. At deep
zoom, Mobile Safari still had to composite those increasingly large visual
surfaces. The tile canvas therefore existed, but it was not the authoritative
renderer.

What changed
------------

1. One visible world renderer
   - Replaced the Environment-only tile renderer with one fixed-viewport Canvas
     2D compositor for Environment imagery and placed people.
   - The canvas is sized to the viewport rather than the logical world.
   - Camera and world coordinates determine the visible source rectangle
     mathematically; the renderer draws only that portion.
   - Existing tile preparation, preview fallback, reverse-LOD selection, cache
     eviction, and deep pixel inspection remain in the same renderer.

2. DOM scene reduced to interaction geometry
   - Image Environments now render a transparent transform/hit-test anchor, not
     a second visible image stack.
   - Placed-person and boundary-person nodes remain transparent hit targets and
     no longer contain image elements.
   - Environment positions, boundaries, seams, selection targets, edit handles,
     and all existing gesture/state ownership remain in the original scene.
   - The camera still updates one logical scene transform so current interaction
     geometry and hit testing remain compatible.

3. Person rendering at deep zoom
   - Placed people are drawn after the Environment layer in the same viewport
     canvas.
   - The renderer source-crops a person image to the visible viewport instead of
     asking the browser to composite a giant transformed DOM image.
   - Draft, selection, and depth treatments are screen-space Canvas effects and
     are suspended during active camera movement.
   - Person focus now uses a cached Environment-only Canvas backdrop instead of
     a second live DOM image surface.

4. Renderer lifecycle
   - One renderer instance is mounted per Environment workspace.
   - Tile/image listeners, object URLs, animation frames, caches, resize hooks,
     and focus buffers are released when the workspace rerenders or closes.
   - Story/Build remounts, resizing, navigation, reload, and repeated use cannot
     accumulate duplicate canvases or listeners.

5. Storage compatibility
   - The production IndexedDB database and persisted tile-asset format remain
     unchanged, so v3.11.22 prepared pyramids are reused without regeneration.
   - No migration of working project data is required.

Obsolete code removed
---------------------

- visible DOM Environment shadow, blur, sharp-image, mask, and outline layers
- per-Environment hidden tile-source surfaces
- the old Environment-only viewport renderer and its global lifecycle handle
- DOM person image elements and DOM-owned person selection/depth filters
- the separate DOM Person Focus backdrop
- an unused legacy full-image Environment markup function
- a stale click-path reference to the removed Person Focus backdrop
- a duplicate adjacent mobile Environment viewport CSS block

Preserved behavior
------------------

- connected Environment arrangement and non-overlap rules
- fixed Environment dimensions and source aspect ratio
- pan, wheel, and two-finger pinch camera input
- 0.12× through 2048× camera range
- smooth reverse LOD and progressive sharpening
- rounded Environment corners and shadows
- Environment image editing transforms
- Person placement, selection, second-tap focus, and editor return camera
- boundaries, seams, library, toolbar, Story/Build mode, and project persistence
- normal import, tile preparation, interruption recovery, and cleanup

Validation performed
--------------------

Static validation
- Node syntax checks passed for script.js, environment-tile-preparation.js,
  tile-preparation-worker.js, and startup.js.
- index.html parsed successfully.
- The affected runtime contained no duplicate ids, nested interactive controls,
  retired tile canvases, or repeated world canvases.

Normal production workflow
- Imported the 4096 × 2048 JPEG through the normal Environment Library.
- Confirmed immediate preview, completed tile preparation, and progressive tile
  use through the production renderer.
- Confirmed the transformed camera scene contained zero Environment/person image
  elements after import.
- Imported a 512 × 1024 transparent person image, dragged it into the active
  Environment, and confirmed it was visible through the world canvas while its
  DOM node remained a transparent hit target.

Camera and renderer
- Used browser-generated two-finger touch input to zoom from the fitted view to
  the 2048× maximum, where one source pixel measured about 180 CSS pixels in the
  test fixture.
- Panned from directly over the deeply zoomed person.
- Reversed repeated two-finger gestures from 2048× to the 0.12× minimum.
- Repeated deep wheel zoom and reverse zoom.
- In the emulated deep-zoom, body-pan, and reverse-zoom run, measured world-
  renderer draw work peaked below 4 ms. The one-time Person Focus backdrop
  capture peaked below 15 ms. These measurements cover renderer work only, not
  physical-device display cadence.

Connected behavior
- Selected the placed person with one touch and entered Person Focus with the
  second touch; the cached Canvas backdrop activated without a page error.
- Toggled Story Mode and Build Mode and confirmed exactly one world canvas after
  each remount.
- Resized portrait to landscape and back.
- Reloaded the project and restored the Environment, person, camera state,
  prepared tile manifest, and one renderer canvas.
- Completed validation without console errors, page errors, failed tile loads,
  duplicate ids, or stale renderer instances.

Known limitations
-----------------

- A physical iPhone and Mobile Safari were unavailable. Touch tests used
  Chromium mobile emulation with browser-generated touch/pointer events. The
  user's iPhone remains the authoritative performance test.
- Boundary-crop artwork still uses its existing DOM image path because this pass
  was limited to the reported Environment and placed-person rendering issue. A
  project containing a very large active crop may need the same viewport
  treatment in a later isolated pass.
- Objects retain their current renderer and were not moved into this canvas.
- Canvas 2D acceleration is browser-dependent; the architecture limits work to
  a viewport-sized surface but does not force a particular GPU backend.

How to test
-----------

1. Unzip the project and serve the concept_engineer folder through local HTTP.
2. Open index.html normally.
3. Import a large Environment image from the Environment Library.
4. Confirm it appears immediately and sharpens as prepared tiles become ready.
5. Zoom deeply into the Environment, then pan around.
6. Add a person, zoom deeply over the body, and pan directly from the body.
7. Without pausing, pinch all the way back out to the complete project world.
8. Repeat the deep zoom, pan, and zoom-out sequence several times.
9. Tap the person once to select it and again to enter Person Focus.
10. Toggle Story Mode and Build Mode, rotate the phone, and repeat the camera test.
11. Reload the page and confirm the Environment and person return with one world
    canvas and no tile regeneration after preparation has completed.
