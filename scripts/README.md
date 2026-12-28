# Asset Pipeline

`build.py` turns the Unity export in `Assets/` into the files the viewer loads.
It reads the game's tables once, then builds every model variant, voice bank and
background independently and in parallel. Each finished file goes straight to a
local folder, to R2, or to both.

## Setup

Python 3.12+ with `uv`, plus a full Unity `Assets/` tree from GFL (drop it in at
project root or symlink it). Dependencies are declared in `pyproject.toml` and
resolved from `uv.lock`.

The STC tables are read through the `gfl-data-miner-python` submodule, so
initialise it first (`git submodule update --init`). Only its
`utils/format_stc.py` is used and that is pure stdlib, so nothing from the
submodule needs installing.

Voice banks need [vgmstream](https://vgmstream.org/) and FFmpeg, with
`vgmstream-cli` and `ffmpeg` on `PATH`:

```bash
winget install vgmstream.vgmstream  # Windows
winget install Gyan.FFmpeg          # Windows
brew install vgmstream              # macOS
brew install ffmpeg                 # macOS
```

Other platforms: grab a build from
[the releases page](https://github.com/vgmstream/vgmstream/releases).

## Building

```bash
uv run scripts/build.py all --copy    # everything into static/assets/
uv run scripts/build.py all --upload  # everything straight into R2
```

`all` also rebuilds the search index, `src/lib/data/index.json`. Each part can
be run alone, for everything or for the names given. Names ignore case, and `*`
matches anything:

```bash
uv run scripts/build.py index                   # --check only shows changes
uv run scripts/build.py models "ak12*"          # by model folder
uv run scripts/build.py audio AK12 AK12_LIVE2D  # by voice bank
uv run scripts/build.py backgrounds 8 1083      # by background id
```

| Option            | Effect                                                                     |
| ----------------- | -------------------------------------------------------------------------- |
| none              | Test run that converts and checks everything without storing anything.     |
| `--copy [FOLDER]` | Store in a folder, `static/assets/` by default.                            |
| `--upload`        | Store in the R2 bucket. Can be combined with `--copy`.                     |
| `-v`              | List every file.                                                           |

Files that are already identical at the destination are skipped, so an
interrupted run can simply be repeated. `--copy` removes stale files from the
folders it rebuilds. `--upload` never deletes. The command exits 1 if anything
failed.

`--upload` reads `R2_ACCOUNT_ID`, `R2_ACCESS_KEY`, `R2_SECRET` and `R2_BUCKET`
from `.env` at project root. `R2_ENDPOINT` is optional and defaults to the
account's `r2.cloudflarestorage.com` URL.

## Inspecting

```bash
uv run scripts/build.py inspect             # one line for each variant
uv run scripts/build.py inspect ak12_2402   # one model in full
uv run scripts/build.py tables voice AK12   # matching table rows, as JSON
```

Inspecting one model shows its layout, objects moved off the origin, hit areas,
prefab components, voice lines and output files, plus any export data that is
not converted, such as physics.

Tables are `live2d`, `motions`, `voice`, `names`, `costumes` and `variants`.

## Output

```
models/<directory>/<variant>/   <directory>.moc3, .model3.json, .data.json,
                                textures and motions
audio/<BANK>/                   <BANK>_<LINE>_JP.ogg
backgrounds/backgrounds.json    list of the backgrounds on this host
backgrounds/<id>/               thumb.webp, plus scene.webp or
                                scene.model3.json with its files
```

Each `.data.json` holds the resolved character and costume names, that
character's aliases, render override and censor-part list, plus the variant's
motion and voice rows. The viewer fetches it at runtime.

## Sources

| Output                | Source                                                                             |
| --------------------- | ---------------------------------------------------------------------------------- |
| Characters            | STC 5014, joined to the folders under `live2dnew/gun/`                             |
| Motions, voice lines  | STC 5037, with captions from `profilesconfig/NewCharacterVoice.txt`                |
| Gun names             | STC 5005                                                                           |
| Costume names         | `table/skin.txt`, joined to the skin number that ends a folder name                |
| Voice audio           | `StreamingAssets/Res/Pc/*.acb.bytes` of characters that have a model               |
| Backgrounds           | `avgtexture/`, `pics/cardhomebg/` and `live2dnew/bg/`                              |
| Background names      | STC 5000 and `table/item.txt`, or else the file name                               |

AssetRipper can export several copies of one text table (`skin.txt`,
`skin_0.txt`) when the game folder holds more than one revision of a bundle. All
copies are merged; blank values are ignored and the largest file wins conflicts.

## Files edited by hand

In `scripts/data/`:

- `backgrounds.json`: the backgrounds to build. A still's `id` is the number
  story scripts use for it, which is its zero-based line in
  `avgtxt/profiles.txt`. An animated scene or main menu still uses its item id
  in STC 5000, or its file name if it has none. `type` is `image` or `live2d`.
  `frame` is the visible part as fractions of the picture which crops black bars
  and hides edges that show when an animated scene tilts. `width`/`height`
  default to 1024. `item` gives a story still the name of the main menu
  background that shows the same scene
- `name-overrides.json`: corrections applied to generated names
- `aliases.json`: other names a character can be found by
- `live2d-overrides.json`: placement fixes, by character code and variant
- `censor.json`: parts hidden while censoring is on, by character code and
  variant

The names and aliases go into the search index, so rerun `index` after editing
them. All four go into each `.data.json`, so rebuild `models` too.

## Code

| Module                    | Holds                                                      |
| ------------------------- | ---------------------------------------------------------- |
| `build.py`                | Command line                                               |
| `pipeline/tables.py`      | Game tables, search index and `.data.json` contents        |
| `pipeline/models.py`      | Unity Live2D to Cubism 3 conversion                        |
| `pipeline/audio.py`       | Voice bank decoding                                        |
| `pipeline/backgrounds.py` | Backgrounds and thumbnails                                 |
| `pipeline/output.py`      | Parallel jobs, local folder and R2 destinations            |
| `pipeline/report.py`      | `inspect`                                                  |
| `pipeline/paths.py`       | Where everything lives                                     |

```bash
uv run ruff check   # lint, --fix to apply
uv run ruff format  # format
uv run ty check     # types
```
