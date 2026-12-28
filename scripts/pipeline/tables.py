"""Reads the game's data tables and builds the viewer's metadata from them."""

import json
import re
import sys
from collections import defaultdict
from collections.abc import Iterator
from dataclasses import dataclass
from pathlib import Path
from typing import Any

from pipeline.paths import (
    CAPTION_TABLE,
    GUN_LIVE2D,
    INPUTS,
    ITEM_TABLE,
    ROOT,
    SKIN_TABLE,
    STC_MAPPINGS,
    STREAMING_ASSETS,
    by_name,
)

sys.path.insert(0, str(ROOT / "gfl-data-miner-python"))
from utils.format_stc import format_stc

type Row = dict[str, Any]

MIN_ROWS = 10

GUN_NAME_FIXES = {
    "95": "Hanyang Type 88",
    "238": "QJY-88",
    "337": "De Lisle",
    "20095": "Hanyang Type 88",
    "114": "Welrod MkII",
}

PAYLOAD_MOTION_FIELDS = ("id", "motion_name", "touch_area", "probability", "voice", "delay", "is_hurt")


@dataclass(frozen=True, slots=True)
class Tables:
    live2d: list[Row]
    motions: dict[int, Row]
    voice: dict[int, Row]
    names: dict[str, str]
    costumes: dict[str, str]
    variants: dict[str, list[str]]


def read_json(path: Path) -> Any:
    return json.loads(path.read_text(encoding="utf-8"))


def read_stc(table: int) -> list[Row]:
    path = STREAMING_ASSETS / "stc" / f"{table}.stc"
    _, rows = format_stc(str(path), str(STC_MAPPINGS / f"{table}.json"), long=True)
    if len(rows) < MIN_ROWS:
        raise ValueError(f"STC {table} gave only {len(rows)} rows, so its layout has probably changed")
    return [dict(row) for row in rows]


def read_text_table(path: Path) -> Iterator[str]:
    """Read the lines of every exported copy of a text table with the fullest copy last.

    AssetRipper numbers copies when several bundle revisions ship the same table. The suffix does
    not indicate age, but tables grow over time, so the fullest copy comes last and wins.
    """
    copies = [copy for copy in (path, *path.parent.glob(f"{path.stem}_[0-9]*{path.suffix}")) if copy.exists()]
    if not copies:
        raise FileNotFoundError(f"{path} is missing from the export")
    for copy in sorted(copies, key=lambda item: item.stat().st_size):
        yield from (line.strip() for line in copy.read_text(encoding="utf-8").splitlines())


def read_item_names() -> dict[int, str]:
    names = {}
    for line in read_text_table(ITEM_TABLE):
        key, _, name = line.partition(",")
        if name:
            names[key] = name.replace("//c", ",")
    return {row["id"]: names[row["item_name"]] for row in read_stc(5000) if row["item_name"] in names}


def read_variants() -> dict[str, list[str]]:
    return {
        model.name: sorted(variant.name for variant in model.iterdir() if variant.is_dir())
        for model in sorted(GUN_LIVE2D.iterdir(), key=by_name)
        if model.is_dir()
    }


def find_directory(code: str, skin: int, directories: dict[str, str]) -> str | None:
    """Find the model folder that best matches a character's code and skin."""
    code = code.lower()
    base = code.split("_")[0]
    unmodded = base.removesuffix("mod")
    candidates = [code, base, unmodded]
    if skin > 0:
        candidates = [f"{code}_{skin}", *([f"{unmodded}_{skin}"] if unmodded != base else []), *candidates]
    return next((directories[name] for name in candidates if name in directories), None)


def read_live2d(variants: dict[str, list[str]]) -> list[Row]:
    """Read the characters that have a model while skipping NPC skins."""
    directories = {name.lower(): name for name in variants}
    rows = []
    for row in read_stc(5014):
        directory = find_directory(row["code"], row.get("skin", 0), directories)
        if row.get("fit_gun") == -1 or not directory:
            continue
        row["motions"] = [int(motion) for motion in row["motions"].split(",") if motion.strip()]
        rows.append({**row, "directory": directory})
    return sorted(rows, key=lambda row: row["id"])


def read_captions() -> dict[str, dict[str, str]]:
    captions: dict[str, dict[str, str]] = defaultdict(dict)
    for line in read_text_table(CAPTION_TABLE):
        match line.split("|", 2):
            case [bank, key, caption] if caption:
                captions[bank][key] = caption
    return captions


def read_voice(motions: dict[int, Row]) -> dict[int, Row]:
    """Map motion ids to their voice line and caption."""
    captions = read_captions()
    voice = {}
    for motion_id, motion in motions.items():
        bank = key = ""
        if motion["voice"]:
            _, bank, key, *_ = motion["voice"].split("|")
        caption = captions.get(bank, {}).get(key) or captions.get(bank.removesuffix("_Live2D"), {}).get(key, "")
        voice[motion_id] = {"char_code": bank, "voice_key": key, "caption": caption}
    return voice


def read_names(live2d: list[Row]) -> dict[str, str]:
    guns = {row["id"]: row["en_name"] for row in read_stc(5005)}
    used = {row["fit_gun"] for row in live2d if row["fit_gun"] in guns}
    return {str(gun): guns[gun] for gun in sorted(used)} | GUN_NAME_FIXES


def read_costumes(variants: dict[str, list[str]]) -> dict[str, str]:
    """Map model folders to costume names."""
    folders = {}
    for name in variants:
        _, separator, skin = name.rpartition("_")
        if separator and skin.isdecimal():
            folders[int(skin)] = name

    costumes: dict[str, str] = {}
    for line in read_text_table(SKIN_TABLE):
        row, _, name = line.partition(",")
        if row.startswith("skin-1") and name and not name.startswith("//"):
            costumes[row] = name

    named: dict[str, str] = {}
    for row, name in costumes.items():
        folder = folders.get(int(row.removeprefix("skin-1")))
        if folder and name not in named:
            named[name] = folder
    return dict(sorted((folder, name) for name, folder in named.items()))


def read_tables() -> Tables:
    variants = read_variants()
    live2d = read_live2d(variants)
    motions = {row["id"]: row for row in read_stc(5037) if row["id"]}
    return Tables(live2d, motions, read_voice(motions), read_names(live2d), read_costumes(variants), variants)


def display_names(row: Row, tables: Tables, fixes: dict[str, str]) -> dict[str, str]:
    gun = str(row["fit_gun"])
    name = tables.names.get(gun)
    if not name and gun.startswith("2") and gun[1:].isdecimal():
        name = tables.names.get(str(int(gun[1:])))
    name = fixes.get(name or "", name or "")

    code = row["code"]
    if re.search(r"Mod(_\d+)?$", code, re.IGNORECASE):
        name += " MOD3"

    candidates = (row["directory"], code, re.sub(r"mod(?=_\d)", "", code, flags=re.IGNORECASE))
    costumes = {folder.lower(): costume for folder, costume in tables.costumes.items()}
    costume = next((costumes[key.lower()] for key in candidates if key.lower() in costumes), None)
    return {"gunName": name} | ({"costumeName": fixes.get(costume, costume)} if costume else {})


def build_index(tables: Tables) -> Row:
    """Build the character search index that the app ships with."""
    fixes = read_json(INPUTS / "name-overrides.json")
    models = [
        {
            "id": f"{row['code']}_{row['id']}",
            "code": row["code"],
            "directory": row["directory"],
            **display_names(row, tables, fixes),
            "variants": tables.variants[row["directory"]],
        }
        for row in tables.live2d
    ]
    return {"aliases": read_json(INPUTS / "aliases.json"), "models": models}


def normalise(value: str) -> str:
    return re.sub(r"[^a-z0-9]", "", value.lower())


def build_payloads(tables: Tables) -> dict[tuple[str, str], Row]:
    """Build the data.json contents for each model folder and variant.

    Skins of one model share a folder and its animation set, so the first one describes it.
    """
    fixes = read_json(INPUTS / "name-overrides.json")
    aliases = read_json(INPUTS / "aliases.json")
    placements = read_json(INPUTS / "live2d-overrides.json")
    censored = read_json(INPUTS / "censor.json")

    folders: dict[str, list[Row]] = defaultdict(list)
    for row in tables.live2d:
        folders[row["directory"]].append(row)

    payloads = {}
    for folder, rows in folders.items():
        first = rows[0]
        code = first["code"]
        names = display_names(first, tables, fixes)
        motion_ids = sorted({motion for row in rows for motion in row["motions"]})
        terms = {code, re.sub(r"_\d+$", "", code), folder, names["gunName"], names.get("costumeName", "")}
        keys = {normalise(term) for term in terms}

        for variant in tables.variants[folder]:
            motions = {
                motion_id: motion
                for motion_id in motion_ids
                if (motion := tables.motions.get(motion_id))
                and ("destroy" if motion["is_hurt"] else "normal") == variant
            }
            payloads[folder, variant] = {
                "entry": {
                    "id": first["id"],
                    "code": code,
                    "directory": folder,
                    "motions": motion_ids,
                    **names,
                    "aliases": sorted(alias for alias, target in aliases.items() if normalise(target) in keys),
                    "renderOverride": placements.get(code, {}).get(variant, {}),
                    "censorParts": censored.get(code, {}).get(variant, []),
                },
                "variant": variant,
                "motionData": {
                    str(motion_id): {name: motion[name] for name in PAYLOAD_MOTION_FIELDS}
                    for motion_id, motion in motions.items()
                },
                "voiceData": {str(motion_id): tables.voice[motion_id] for motion_id in motions},
            }
    return payloads
