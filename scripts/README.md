# Data Extraction Scripts

Regenerates the JSON metadata under `src/lib/data/` from game files, and validates the model set.
Paths are resolved in `paths.py` relative to the project root.
Manually edit aliases.json, censor.json, live2d-overrides.json and name-overrides.json

## Setup

Python 3.10+ with `uv`, plus a full Unity `Assets/` tree from GFL (drop it in at project root or
symlink it). Dependencies are declared in `pyproject.toml` and resolved from `uv.lock`, so
`uv run` installs them on first use.

`extract_live2d.py` and `extract_voice_map.py` read STC tables through the `gfl-data-miner-python`
submodule, so initialise it first (`git submodule update --init`). Only its `utils/format_stc.py` is
used and that is pure stdlib, so nothing from the submodule needs installing.

`extract_all_audio.py` uses [vgmstream](https://vgmstream.org/) to decode `.acb.bytes` voice banks,
then FFmpeg to convert the decoded WAV files to the configured OGG output. Install both CLIs and
make sure `vgmstream-cli` and `ffmpeg` are on `PATH`:

```bash
winget install vgmstream.vgmstream   # Windows
winget install Gyan.FFmpeg           # Windows
brew install vgmstream               # macOS
brew install ffmpeg                  # macOS
```

Other platforms: grab a build from [the releases page](https://github.com/vgmstream/vgmstream/releases).

## Full regeneration

```bash
uv run scripts/extract_live2d.py        # live2d.json
uv run scripts/extract_voice_map.py     # motions.json + voice.json
uv run scripts/extract_gun_names.py     # names.json
uv run scripts/extract_skin_names.py    # costumes.json
uv run scripts/extract_all_audio.py     # decode .acb.bytes via vgmstream-cli
uv run scripts/sync_assets_r2.py --copy # copy models+audio into static/assets/ and emit variants.json
uv run scripts/validate_live2d_models.py
uv run scripts/convert_unity_live2d.py  # convert Unity Live2D exports into Cubism 3 format
```

## Extraction

### `extract_live2d.py`

Character definitions from STC 5014. Generates `live2d.json` (id, code, skin, fit_gun).

### `extract_voice_map.py`

Motion-to-voice mappings with captions, from STC 5037 plus
`Assets/Resources/dabao/profilesconfig/NewCharacterVoice.txt`. Generates `motions.json` and `voice.json`.

### `extract_gun_names.py`

Gun display names from STC 5005, mapping `fit_gun` (from `live2d.json`) to `en_name`. Generates `names.json`.

### `extract_skin_names.py`

Costume display names, joining `Assets/Resources/dabao/table/skin.txt` against skin IDs parsed from
directory names under `live2dnew/gun/`. Generates `costumes.json`.

Coverage is limited to skins with a directory present under `live2dnew/gun/`. Skins without a
matching Live2D asset are skipped and reported as warnings; those models keep no costume name.

### `extract_all_audio.py`

Multithreaded extraction from CriWare ACB containers via `vgmstream-cli`. Takes an optional character
id to limit the run.

```bash
uv run scripts/extract_all_audio.py [CHAR_ID]
```

## Assets

### `sync_assets_r2.py`

Collects Live2D models and audio, validates them, and generates `variants.json`. With no mode flag it
runs a dry inventory.

```bash
uv run scripts/sync_assets_r2.py           # inventory only
uv run scripts/sync_assets_r2.py --copy    # copy into static/assets/
uv run scripts/sync_assets_r2.py --upload  # upload to the R2 bucket
```

Model assets already present in the bucket are skipped. Generated data payloads are uploaded again
so metadata-only changes are not hidden by an existing model file.

Both modes also emit `models/<directory>/<variant>/<directory>.data.json`. Each self-contained file
holds the resolved character and costume names, that character's aliases, render override and
censor-part list, plus the variant's motion and voice rows. The viewer fetches these at runtime, so
this step is required before the site can load a model, whichever mode you use.

Configuration comes from `.env` at project root: `R2_ACCOUNT_ID`, `R2_ACCESS_KEY`, `R2_SECRET`,
`R2_BUCKET`, `ASSETS_CDN_URL`. `R2_ENDPOINT` is optional and defaults to the account's
`r2.cloudflarestorage.com` URL.

## Conversion and validation

### `convert_unity_live2d.py`

Converts Unity Live2D exports (`.asset`, `.prefab`, `.anim`) to Cubism 3 format: extracts the MOC3
binary, parses `.anim` YAML curves into `motion3.json` segments, and generates `model3.json` with
texture and motion references. Already done for the full gun set, kept for re-runs.

### `validate_live2d_models.py`

Checks `model3.json` structure and required fields, MOC3 existence and magic bytes, `motion3.json`
structure, and texture references. Exits 1 on failures.

```bash
uv run scripts/validate_live2d_models.py      # basic
uv run scripts/validate_live2d_models.py -v   # per-step output
uv run scripts/validate_live2d_models.py /path/to/models
```

Models are classified by animation type: simple loop (idle only), complex (multiple motion types),
interactive (has a touch motion), static (no animations).

### `analyze_gun_formats.py`

Format analysis: variant breakdown, texture resolution distribution, conversion status, animation
type coverage.

### `verify_extraction.py`

Compares what exists in the Unity prefabs against what the conversion writes to `model3.json`, to
find data the pipeline drops.

## Shared modules

`paths.py` holds the path constants every script imports. `stc_reader.py` is the binary reader for
the STC format (little-endian, length-prefixed strings).
