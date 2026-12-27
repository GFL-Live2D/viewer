# Live2DController

`Live2DController` manages a PixiJS application and an
`untitled-pixi-live2d-engine` model without depending on SvelteKit or the viewer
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
models without briefly removing the current model. Its optional seventh argument
is the normal variant's `VoiceDataMap`, used as a voice fallback for damaged or
idle-only variants.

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
    motions: number[];
    renderOverride?: { x?: number; y?: number; scale?: number; origin?: boolean };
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

Additional properties in extracted game metadata are allowed and ignored by the
controller.

## API

The constructor starts Pixi asynchronously. `loadCharacter` and `setBackground`
wait for that initialisation internally.

| Area        | Methods and properties                                                                                                                                                                        |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lifecycle   | `loadCharacter(...)`, `cleanup()`, `state.loading`, `state.loadingStep`, `state.error`                                                                                                        |
| Motions     | `getMotionGroups()`, `getMotionCountForGroup(group)`, `getMotionVariants(group)`, `playMotionGroup(group, index?)`, `stopAllMotions()`, `pauseMotions()`, `resumeMotions()`                   |
| Voice       | `playAudioOnly(id)`, `getUnmappedVoicelines()`, `setVolume(0..1)`, `getVolume()`, `setMuted(bool)`, `setForceLipSync(bool)`                                                                   |
| Viewport    | `fitModelToScreen(displacement?)`, `applyPlacement(...)`, `setZoom(value, options?)`, `zoomAtPoint(value, x, y)`, `getCurrentZoom()`, `resetZoom()`, `setAutoFitOnResize(bool)`               |
| Input       | `setMoveMode(bool)`, `startDrag(x, y, force?)`, `handleDrag(x, y)`, `endDrag()`, `isCurrentlyDragging`, `setPinchZoomEnabled(bool)`                                                           |
| Focus/debug | `setAlwaysFocus(bool)`, `setFocusWeight(weight)`, `toggleHitboxDebug(bool)`                                                                                                                   |
| Parameters  | `getAvailableParameters()`, `setParameterValue(name, value)`, `releaseParameter(index)`, `releaseAllParameters()`, `setFrozen(bool)`, `setFollowParameters(bool)`, `refreshParametersState()` |
| Parts       | `refreshPartsState()`, `setPartOpacity(id, opacity)`, `resetPartOpacities()`, `highlightPart(id)`, `clearPartHighlight()`                                                                     |
| Background  | `setBackground(url)`, `setBackgroundPlacement(...)`, `updateBackground(x, y, scale)`                                                                                                          |
| Captions    | `state.renderCaptionsOnCanvas`, `setCaptionInsets(left, right, bottom?)`, `setCanvasCaptionSuppressed(bool)`                                                                                  |

Zoom values are logarithmic and range from the exported `ZOOM_MIN` to
`ZOOM_MAX`. `setZoom` eases to its target by default; pass `{ hard: true }` for
an immediate change. `applyPlacement` accepts `zoom`, fitted-centre offsets
(`offsetX`, `offsetY`), or absolute canvas coordinates (`absX`, `absY`).
Absolute coordinates override offsets.

The controller installs its built-in focus, tap-motion and pinch handlers after
a model loads. Use the drag methods when your own UI owns pointer input.
`force: true` starts a drag even when move mode is off. `toggleHitboxDebug`
controls the rendered overlay; if your UI uses `state.showHitboxDebug` as its
preference, update that flag alongside the method call.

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

`state` is the observable snapshot used by the bundled viewer UI. It contains
load status, motion progress, the current caption, motion groups, volume/mute
state, focus and move-mode flags, parameter and part snapshots, and
caption/debug preferences. Prefer controller methods when one exists because
they also update the renderer or active audio. State-only presentation flags
such as `renderCaptionsOnCanvas` and `highlightHoveredPart` may be assigned
directly.

`app` and `model` expose the PixiJS or engine integration. `model` remains
`undefined` until a character has loaded successfully.
