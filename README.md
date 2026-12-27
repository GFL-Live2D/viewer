# GFL Live2D Viewer

A browser-based Live2D model viewer for Girls' Frontline.
Live2D interactions play GFL voicelines and animations in sync.
The main viewer and control panel run on desktop, mobile and website embeds.
Live2D models can be frozen, animations adjusted and parts isolated using transparency.
The core of this app can run independently without the UI (see [below](#using-the-controller-standalone)).

Built with SvelteKit 3 (Svelte 5), PixiJS 8, and [untitled-pixi-live2d-engine](https://github.com/Untitled-Story/untitled-pixi-live2d-engine).

## [**Try the live demo**](https://gfl-live2d.github.io/)

[![Viewer](https://img.shields.io/badge/Viewer-gfl--live2d.github.io-2ea44f?style=for-the-badge)](https://gfl-live2d.github.io/)

This app is currently in beta.
If you encounter any problems, please open an issue on GitHub.

## Features

- Model browser with search, sort, variant switching.
- Focus tracking (click, hold, or touch to pull the model's gaze).
- Motion and voice playback with caption overlay.
- Pinch/scroll zoom, middle-click pan, right-click background drag.
- Background image drop/paste.
- Deep link: `?model=<gun-code>&variant=<variant-name>`, or a path route like `/m4a1/damaged`.
- Hide control panel UI via `?ui=0`
- Load purely the viewer without the control panel using a path route or `?only=<gun-code>`.
- Control over framing, focus, captions and volume. See [`URL_PARAMETERS.md`](URL_PARAMETERS.md).
- Iframe-friendly: the app generates a ready embed snippet for the selected model.
- Keyboard shortcuts (M move, F focus, +/- zoom, 0 reset background, Ctrl+V paste).

## TODO

- Multi-instance Live2D: load several models at once, control them independently, and layer them.
- Browse and pick from default static and Live2D backgrounds from the game, instead of requiring a user-supplied image.

## Getting Started

```bash
bun install
bun run dev
```

Open <http://localhost:5173>.

Clone with `--recurse-submodules`,
or run `git submodule update --init` if you already cloned.
The `gfl-data-miner-python` submodule is only needed for the extraction scripts.

> Nothing in the codebase is bun-specific, so `pnpm`/`npm`/`yarn` should work too.

### Asset layout

The viewer expects assets under `static/assets/`:

```
static/assets/
  models/<gun-code>/<variant>/...   # Cubism 3 model files (model3.json + moc3 + textures + motion3.json)
  audio/<char-id>/*.ogg             # Voice lines (optional)
```

To point at a CDN instead, set `PUBLIC_CDN_URL` (falls back to `/assets`):

```bash
PUBLIC_CDN_URL=https://cdn.example.com
```

## URL Parameters

The viewer takes its model, variant, framing, theme and audio from the query:

```
/m4a1?ui=0&zoom=1.5&y=-60&focus&volume=0
```

See [`URL_PARAMETERS.md`](URL_PARAMETERS.md) for every parameter, path routes, display-only mode
and subdomain mode.

## Embedding

The viewer is iframe-friendly. On the control panel, expand `Direct Access`:
it builds a snippet for the selected model and variant instead of needing to
construct a url by hand.

The snippet already carries `style="background: transparent"`,
since browsers paint an opaque iframe background by default.
Add `allowtransparency="true"` for older engines.

Everything below is for cases the panel does not cover.

### Framing headers

To embed on another site, the app's host must not send `X-Frame-Options` or a restrictive
`Content-Security-Policy: frame-ancestors`. See MDN on
[`frame-ancestors`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors).

### CORS headers

When assets are served from another origin (`PUBLIC_CDN_URL`), the asset host must send
`Access-Control-Allow-Origin`, or WebGL refuses the textures. See MDN on
[CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS). Same-origin assets need
nothing.

The copy-link button and the embed snippet's `allow="clipboard-write"` require no extra headers.

## Data Files

The viewer ships with pre-extracted JSON metadata under `src/lib/data/`:

- `live2d.json`: character metadata (id, code, skin, fit_gun)
- `motions.json`: motion lookup
- `voice.json`: voice line captions
- `variants.json`: per-model variant list
- `costumes.json`, `names.json`: generated display-name lookups
- `aliases.json`: hand-maintained alternate model names
- `live2d-overrides.json`: hand-maintained per-model render placement
- `name-overrides.json`: hand-maintained corrections applied to generated names
- `censor.json`: hand-maintained per-model part visibility rules

To regenerate the game-derived files and the per-variant `data.json` payloads, see
[`scripts/README.md`](scripts/README.md). The sync step embeds the applicable
hand-maintained aliases and overrides into each character payload.

## Using the Controller Standalone

`Live2DController` embeds the model renderer in your own page without the
SvelteKit viewer UI. See [`CONTROLLER.md`](CONTROLLER.md) for setup,
TypeScript exports, the data contract, the complete API, and common use cases.

`bun run build:lib` writes three standalone entry files to `dist/`:

- [module-example.html](https://gfl-live2d.github.io/demo/module-example.html) uses the bundled ES module `viewer.js`.
- `viewer.global.js` is the equivalent bundled IIFE for a plain script tag.
- [global-example.html](https://gfl-live2d.github.io/demo/global-example.html) uses `viewer.external.js` with PixiJS and the engine loaded separately.

All three need Cubism Core on the page first.

## Licence

MIT. See `LICENSE`.

GFL game assets are property of Sunborn / MICA Team and are not distributed here.
