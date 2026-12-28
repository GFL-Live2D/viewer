"""Decodes the game's CriWare voice banks to OGG."""

import json
import re
import shutil
import subprocess
from functools import partial
from pathlib import Path
from tempfile import TemporaryDirectory

from pipeline.output import Asset, Built, Job
from pipeline.paths import STREAMING_ASSETS, by_name
from pipeline.tables import Tables

SUFFIX = ".acb.bytes"
VORBIS_QUALITY = "4"
TIMEOUT_SECONDS = 300


def run_tool(*command: str) -> str:
    result = subprocess.run(command, capture_output=True, text=True, encoding="utf-8", timeout=TIMEOUT_SECONDS)
    if result.returncode:
        raise RuntimeError(f"{command[0]} failed: {result.stderr.strip() or result.stdout.strip()}")
    return result.stdout


def clean_name(stem: str, bank: str) -> str:
    """Remove a repeated bank name and JP suffix from a voice line's file name."""
    prefix = re.escape(bank)
    stem = re.sub(rf"^{prefix}_{prefix}_", lambda _: f"{bank.upper()}_", stem, flags=re.IGNORECASE)
    return re.sub(r"_JP_JP$", "_JP", stem)


def build_bank(bank: str) -> Built:
    """Decode one voice bank to OGG files that are byte identical on every run."""
    folder = f"audio/{bank.upper()}"
    with TemporaryDirectory() as temporary:
        work = Path(temporary)
        source = work / "bank.acb"
        shutil.copyfile(STREAMING_ASSETS / f"{bank}{SUFFIX}", source)

        songs = json.loads(run_tool("vgmstream-cli", "-I", str(source)))["streamInfo"]["total"]
        if not songs:
            raise ValueError("The bank holds no audio")
        decoded = work / "decoded"
        decoded.mkdir()
        run_tool("vgmstream-cli", "-S", str(songs), "-o", f"{decoded}/{bank.upper()}_?n_JP.wav", str(source))

        assets: dict[str, Asset] = {}
        for wav in sorted(decoded.glob("*.wav"), key=by_name):
            ogg = wav.with_suffix(".ogg")
            codec = ("-codec:a", "libvorbis", "-q:a", VORBIS_QUALITY)
            exact = ("-fflags", "+bitexact", "-flags:a", "+bitexact")
            run_tool("ffmpeg", "-y", "-v", "error", "-i", str(wav), *codec, *exact, str(ogg))
            key = f"{folder}/{clean_name(wav.stem, bank)}.ogg"
            assets[key] = Asset(key, ogg.read_bytes())
    return Built(list(assets.values()))


def audio_jobs(tables: Tables) -> dict[str, list[Job]]:
    """List the build jobs for voice banks of characters that have a model."""
    for tool in ("vgmstream-cli", "ffmpeg"):
        if not shutil.which(tool):
            raise SystemExit(f"{tool} is not on PATH, see scripts/README.md")

    codes = tuple({re.sub(r"_\d+$", "", row["code"].lower()) for row in tables.live2d})
    banks = (path.name.removesuffix(SUFFIX) for path in sorted(STREAMING_ASSETS.glob(f"*{SUFFIX}"), key=by_name))
    return {
        bank: [Job(f"audio/{bank.upper()}", partial(build_bank, bank))]
        for bank in banks
        if bank.lower().startswith(codes)
    }
