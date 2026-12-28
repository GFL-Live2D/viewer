# Live2DController

`Live2DController` manages a PixiJS application and one or more
`untitled-pixi-live2d-engine` models without depending on SvelteKit or the viewer
UI. It exposes model loading, motions, audio, framing, focus, backgrounds,
parameters, parts, captions and debug controls.

## Distribution

`bun run build:lib` writes these entry files to `dist/`:

- `viewer.js`: ES module bundling PixiJS and the Live2D engine.
- `viewer.global.js`: bundled IIFE exposed as `window.GflLive2D`.
- `viewer.external.js`: IIFE using PixiJS and the engine from the `PIXI` global.

All three require Cubism Core on the page first. The repository also includes
matching minimal [module](standalone-demos/module-example.html) and
[global](standalone-demos/global-example.html) examples.

`viewer.js` loads chunk files beside it, so copy the whole `dist/` directory
rather than single files. The `.d.ts` files in it type the ES module import:

```ts
import {
    Live2DController,
    ModelLoadingState,
    type Live2DCharacterEntry,
    type MotionDataMap,
    type VoiceDataMap,
} from './vendor/gfl-live2d/viewer.js';
```

The declarations reference `pixi.js` and `untitled-pixi-live2d-engine`; install
both as dev dependencies for full types. IIFE builds expose runtime values only.

## Loading behavior

Give the canvas a real CSS size before constructing the controller.
`loadCharacter` resolves to `false` when loading fails or a newer load
supersedes it, with the failure message in `state.error`. Calling it again swaps
models without briefly removing the current model, and a failed load leaves it
in place. `state.hasModel` says whether a model is on the stage, so use it
rather than `state.loading` to decide when to cover the canvas. The optional
seventh argument is the normal variant's `VoiceDataMap`, used as a voice
fallback for damaged or idle-only variants.

## Data contract

The asset host must provide the Cubism files at:

```text
<assetBaseUrl>/models/<entry.directory>/<variant>/<entry.directory>.model3.json
```

The metadata passed to `loadCharacter` uses these exported types:

```ts
interface Live2DCharacterEntry {
    id: string | number;
    code: string;
    directory: string;
    motions?: number[];
    renderOverride?: {
        x?: number;
        y?: number;
        scale?: number;
        origin?: boolean;
    };
}

interface MotionData {
    id: number;
    motion_name: string;
    probability: number;
    touch_area: string;
    delay: number;
    is_hurt: number;
}

interface VoiceData {
    char_code: string;
    voice_key: string;
    caption: string;
}

type MotionDataMap = Record<number, MotionData>;
type VoiceDataMap = Record<number, VoiceData>;
```

Some models need `renderOverride` to sit correctly. It is in `entry` of the
variant's `data.json`.

Additional properties in extracted game metadata are allowed and ignored by the
controller.

## API

The constructor starts Pixi asynchronously. `loadCharacter` and `setBackground`
wait for that initialisation internally.

| Area        | Methods and properties                                                                                                                                                                                                |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lifecycle   | `loadCharacter(...)`, `cleanup()`, `state.loading`, `state.hasModel`, `state.loadingStep`, `state.error`                                                                                                              |
| Layers      | `layers`, `active`, `getLayer(id)`, `addLayer(options?)`, `duplicateLayer(id)`, `removeLayer(id)`, `moveLayer(id, index)`, `setLayerOrder(ids)`, `setActiveLayer(id)`, `setLayerVisible(id, bool)`, `onLayerSelected` |
| Motions     | `getMotionGroups()`, `getMotionCountForGroup(group)`, `getMotionVariants(group)`, `playMotionGroup(group, index?)`, `stopAllMotions()`, `pauseMotions()`, `resumeMotions()`                                           |
| Voice       | `playAudioOnly(id)`, `getUnmappedVoicelines()`, `setVolume(0..1)`, `getVolume()`, `setMuted(bool)`, `setForceLipSync(bool)`                                                                                           |
| Viewport    | `fitModelToScreen(displacement?)`, `applyPlacement(...)`, `setZoom(value, options?)`, `zoomAtPoint(value, x, y)`, `getCurrentZoom()`, `resetZoom()`, `setAutoFitOnResize(bool)`                                       |
| Input       | `setMoveMode(bool)`, `startDrag(x, y, force?)`, `handleDrag(x, y)`, `endDrag()`, `isCurrentlyDragging`, `setPinchZoomEnabled(bool)`, `setPinchMoveEnabled(bool)`                                                      |
| Focus/debug | `setAlwaysFocus(bool)`, `setFocusWeight(weight)`, `toggleHitboxDebug(bool)`                                                                                                                                           |
| Parameters  | `getAvailableParameters()`, `setParameterValue(name, value)`, `releaseParameter(index)`, `releaseAllParameters()`, `setFrozen(bool)`, `setFollowParameters(bool)`, `refreshParametersState()`                         |
| Parts       | `refreshPartsState()`, `setPartOpacity(id, opacity)`, `resetPartOpacities()`, `highlightPart(id)`, `clearPartHighlight()`                                                                                             |
| Background  | `setBackground(url, { frame?, video? })`, `setBackgroundPlacement(...)`, `updateBackground(x, y, scale)`                                                                                                              |
| Captions    | `state.renderCaptionsOnCanvas`, `setCaptionInsets(left, right, bottom?)`, `setCanvasCaptionSuppressed(bool)`                                                                                                          |

Zoom values are logarithmic and range from the exported `ZOOM_MIN` to
`ZOOM_MAX`. `setZoom` eases to its target by default; pass `{ hard: true }` for
an immediate change. `applyPlacement` accepts `zoom`, fitted-centre offsets
(`offsetX`, `offsetY`), or absolute canvas coordinates (`absX`, `absY`).
Absolute coordinates override offsets.

The controller installs its built-in focus, tap-motion and pinch handlers when it
is constructed. Use the drag methods when your own UI owns pointer input.
`force: true` selects the model under the pointer, then drags it even when move
mode is off. Drag coordinates are client coordinates. `toggleHitboxDebug`
controls the rendered overlay; if your UI uses `state.showHitboxDebug` as its
preference, update that flag alongside the method call.

## Layers

The controller always holds at least one layer, and starts with one empty layer.
`loadCharacter`, `model` and every motion, voice, viewport, parameter and part
method act on the active layer, so a page showing one model can ignore layers.

`layers` runs from back to front. Each `Live2DLayer` has its own `state`, `model`
and copies of those methods, plus `load(request)` and `reload()`:

```ts
const back = controller.active;
const front = controller.addLayer();
await front.load({
    entry,
    variant: 'normal',
    motionData,
    voiceData,
    assetBaseUrl,
});

front.applyPlacement({ zoom: -2, offsetX: 200 });
controller.moveLayer(front.id, 0);
controller.setActiveLayer(front.id);
controller.onLayerSelected = (id) => console.log('selected on canvas', id);
```

Volume, mute, focus, move mode, background and captions are shared by all layers.
A tap plays the frontmost model whose hit area it lands on, without making it
active. A forced drag or a two finger gesture does make it active. Voices from
different layers can overlap. Hiding a layer stops its motion and voice.

`layer.label` names the speaker when several captions show at once.

## Backgrounds

`setBackground` takes an image, GIF, video or `.model3.json` URL, and resolves to
`false` when loading fails or a newer call supersedes it. Videos loop muted. They
are recognised by file extension, so pass `video: true` for a `blob:` URL.
`frame` picks the part to show, as fractions of the full picture:
`{ x: 0, y: 0.22, width: 1, height: 0.56 }`. Placement fits the whole frame on
screen; `cover: true` fills the screen instead.

The current background stays on screen until the new one is ready, and is
removed if the new one fails. Placement set while one is loading applies to the
new background once it appears.

## More examples

```ts
// Model framing and focus
controller.applyPlacement({ zoom: 2, offsetY: -40 });
controller.setAlwaysFocus(true);
controller.setFocusWeight(3);

// Audio
controller.setVolume(0.4);
controller.setMuted(false);

// Background: auto-fit, then offset and scale relative to that fit
controller.setBackgroundPlacement({ auto: true, x: 20, y: 0, scale: 1.1 });
await controller.setBackground('https://example.com/background.png');

// A Cubism model works as a background too, and tilts with the pointer if it
// has the game's ParamBgangle parameters
controller.setBackgroundPlacement({ auto: true, cover: true });
await controller.setBackground('https://example.com/room/room.model3.json');

// Pin one parameter until released
const parameter = controller.getAvailableParameters()[0];
if (parameter) {
    controller.setParameterValue(parameter.name, parameter.max);
    controller.releaseParameter(parameter.index);
}

// Hide and restore a drawable part
const part = controller.refreshPartsState()[0];
if (part) {
    controller.setPartOpacity(part.id, 0);
    controller.setPartOpacity(part.id, 1);
}
```

`state` is the observable snapshot used by the bundled viewer UI. It combines
settings shared by all layers with the state of the active one: load status,
motion progress, the current caption, motion groups, volume/mute state, focus
and move-mode flags, parameter and part snapshots, and caption/debug
preferences. Prefer controller methods when one exists because they also update
the renderer or active audio. State-only presentation flags
such as `renderCaptionsOnCanvas` and `highlightHoveredPart` may be assigned
directly.

`app` and `model` expose the PixiJS or engine integration. `model` remains
`undefined` until a character has loaded successfully.
