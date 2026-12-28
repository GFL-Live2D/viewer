# URL Parameters

Every setting the viewer accepts on load. Both entry points read the same parameters:
the full app with its panels, and display-only mode (`?only=`, or a path route).

Parameters are read **once, on load**, then consumed into viewer state.
Changing one in the address bar afterwards needs a reload. On the full dashboard,
later model or variant changes rewrite the query from the control-panel state.
Selection and persistent presentation state remain shareable; control-state
inputs such as framing, focus, captions, volume and background are removed rather
than mirrored back into the URL.

Only single model loading is supported through this method.

## Selection

| Param     | Example        | Notes                                                                                       |
| --------- | -------------- | ------------------------------------------------------------------------------------------- |
| `model`   | `?model=pa-15` | Gun name, costume name, base code, full game code (`pa15_5802`), directory name, or alias.  |
| `only`    | `?only=pa-15`  | Display-only mode. Same matching as `model`, but a miss is an error rather than a fallback. |
| `damaged` | `&damaged`     | `&variant=damaged` lets you specify exact variant. `damaged` maps to internal `destroy`.    |

Multiple names may resolve to the same model,
for example `?model=I, am Chaos`, `?model=iamchaos` and `/I-am-Chaos`.

## Presentation

| Param         | Example           | Notes                                                             |
| ------------- | ----------------- | ----------------------------------------------------------------- |
| `ui`          | `&ui=0`           | Hide the model list and info panels on load. Ignored by `only`.   |
| `transparent` | `&transparent`    | Transparent page background. Path routes are transparent already. |
| `theme`       | `&theme=paradeus` | `sangvis` or `paradeus`. Anything else is ignored.                |

## Framing

Where the model sits and how large it is. Any of these turns off the automatic
refit on resize, since refitting would discard the placement you asked for.

| Param  | Example     | Notes                                                                         |
| ------ | ----------- | ----------------------------------------------------------------------------- |
| `zoom` | `&zoom=2`   | Zoom multiplier. Unclamped, so it can exceed what the in-app slider allows.   |
| `x`    | `&x=120`    | Horizontal offset in pixels from the fitted centre. Negative moves left.      |
| `y`    | `&y=-80`    | Vertical offset in pixels from the fitted centre. Negative moves up.          |
| `absx` | `&absx=300` | Absolute horizontal position in pixels from the canvas origin. Overrides `x`. |
| `absy` | `&absy=400` | Absolute vertical position in pixels from the canvas origin. Overrides `y`.   |

Use `x`/`y` to nudge a model that is otherwise well framed, and `absx`/`absy`
when the embedding page decides the layout and wants an exact position.

## Behaviour

| Param         | Example          | Notes                                                                     |
| ------------- | ---------------- | ------------------------------------------------------------------------- |
| `focus`       | `&focus`         | Always-on focus tracking, so the gaze follows the cursor without a click. |
| `focusweight` | `&focusweight=5` | Gaze pull strength. The in-app slider runs 1 to 10, default 3.            |
| `captions`    | `&captions`      | Draw voice line captions on the canvas.                                   |
| `volume`      | `&volume=50`     | Voice line volume. See below.                                             |

A flag may be written bare or with a value, so `&focus` and `&focus=1` enable.
`&focus=0` and `&focus=false` turn it off.

### Background

| Param     | Example      | Notes                                                                                                         |
| --------- | ------------ | ------------------------------------------------------------------------------------------------------------- |
| `bg`      | `&bg=<url>`  | Background image or video URL. The asset host must allow cross-origin reads.                                  |
| `bg`      | `&bg=8`      | Background id, from `backgrounds/backgrounds.json` on the asset host. Fills the viewport.                     |
| `bgauto`  | `&bgauto=0`  | Off leaves the image at its natural size instead of fitting the viewport.                                     |
| `bgscale` | `&bgscale=2` | Size multiplier, so `2` is twice as wide and tall.                                                            |
| `bgx`     | `&bgx=120`   | Horizontal offset in pixels from centre. Negative moves left.                                                 |
| `bgy`     | `&bgy=-80`   | Vertical offset in pixels from centre. Negative moves up.                                                     |

`bgscale` and the offsets are relative to that fit,
or to the raw image size under `&bgauto=0`.

### Volume

`volume` is the slider position, `0` to `100`. Fractions are not scaled, so
`&volume=0.5` is half a percent. Values above the maximum are clamped.

## Bare Flags and Variant Names

A query key with no value is read as a variant name, which is what makes `?damaged`
work. Parameter names listed on this page are reserved and never treated as variants,
so `?focus` sets focus tracking rather than looking for a variant called "focus".

## Path Routes

Prerendered static pages, one per model and variant. A model can be reached by
its gun name, costume name, code or directory so several paths reach the same page:

```
/pa-15
/pa-15/damaged
/shape-of-her-heart
/88type-50001/damaged
```

These serve the model on its own with a transparent background, identical to `?only=`.
This allows the embedding page supplies whatever background it wants.
Only the slug spellings above are prerendered as files.

## Display-only Mode (`only`)

`?only=<gun>` serves the viewer by itself without the control panels,
the same presentation as a path route. Both take the parameters above as a query,
and both drop to click and hold for focus tracking, and tapping a hitbox to play
its motion and voice. There is no caption text or on-screen volume control,
so `&captions` and `&volume=` are the only way to set those.

In subdomain mode the hostname already names the model, so `?only` is written
bare and the subdomain resolves it: `https://pa15.example.com/?only&variant=damaged`.
That is the one case where `?only` is needed, since there is no path form to use;
elsewhere prefer a path route.

## Subdomain Mode

The hostname carries the model, so `?model=` is not needed. Everything else is unchanged,
since subdomain mode only alters how the model name is resolved.

```
https://pa15.example.com/?damaged&zoom=1.5&focus
```

## Examples

```
/pa-15?ui=0&zoom=1.5&y=-60&focus&volume=0
/?only=pa-15&transparent&bg=https://cdn.example.com/room.png&bgscale=1.4&volume=25
/pa-15/damaged?absx=300&absy=420&zoom=2
http://gfl.localhost:8080/burning-eyed-g36c?zoom=1.35&x=120&y=-80&focus&focusweight=5&captions&volume=35&bg=%2Fparadeus.png&bgscale=1.4
```
