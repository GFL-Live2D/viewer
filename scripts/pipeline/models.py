"""Converts Live2D models from the Unity export to Cubism 3 files."""

import json
import math
import re
from collections.abc import Iterable
from functools import partial
from itertools import pairwise
from pathlib import Path
from typing import Any

import yaml
from yamlium import parse as parse_yaml

from pipeline.output import Asset, Built, Job
from pipeline.paths import GUN_LIVE2D, by_name
from pipeline.tables import Row, Tables, build_payloads

FLAT_TANGENT = 0.0001

LINEAR, BEZIER, STEPPED = 0, 1, 2


def read_unity_yaml(path: Path) -> str:
    """Read Unity YAML without the directives and type tags that parsers reject."""
    text = re.sub(r"^%.*\n", "", path.read_text(encoding="utf-8"), flags=re.MULTILINE)
    return re.sub(r"^--- !u!\d+\s+&\d+\n", "--- \n", text, flags=re.MULTILINE)


def read_moc(folder: Path) -> bytes:
    asset = next(folder.glob("*_moc.asset"), None)
    if not asset:
        raise FileNotFoundError(f"No _moc.asset in {folder}")
    with asset.open(encoding="utf-8") as lines:
        moc = next((bytes.fromhex(line.split("_bytes:")[1].strip()) for line in lines if "_bytes:" in line), b"")
    if not moc.startswith(b"MOC3"):
        raise ValueError(f"No MOC3 data in {asset}")
    return moc


def read_prefab(folder: Path) -> list[Row]:
    prefab = next(folder.glob("*.prefab"), None)
    if not prefab:
        return []
    return [document for document in yaml.safe_load_all(read_unity_yaml(prefab)) if isinstance(document, dict)]


def read_keyframes(curve: Row) -> list[Row]:
    keyframes = [
        {
            "time": float(key.get("time", 0)),
            "value": float(key.get("value", 0)),
            "in": float(key.get("inSlope", 0)),
            "out": float(key.get("outSlope", 0)),
        }
        for key in curve.get("m_Curve") or []
    ]
    return sorted(keyframes, key=lambda key: key["time"])


def to_segments(keyframes: list[Row]) -> list[float]:
    """Encode Unity keyframes as motion3 curve segments."""
    segments = [keyframes[0]["time"], keyframes[0]["value"]]
    for start, end in pairwise(keyframes):
        step = end["time"] - start["time"]
        if step <= 0:
            continue
        if any(math.isinf(key[side]) for key in (start, end) for side in ("in", "out")):
            segments += [STEPPED]
        elif abs(start["out"]) < FLAT_TANGENT and abs(end["in"]) < FLAT_TANGENT:
            segments += [LINEAR]
        else:
            segments += [
                BEZIER,
                start["time"] + step / 3.0,
                start["value"] + start["out"] * (step / 3.0),
                start["time"] + 2.0 * step / 3.0,
                end["value"] - end["in"] * (step / 3.0),
            ]
        segments += [end["time"], end["value"]]
    return segments


def convert_motion(path: Path) -> Row | None:
    document: Any = parse_yaml(read_unity_yaml(path)).to_dict()
    clip = document["AnimationClip"]
    settings = clip.get("m_AnimationClipSettings") or {}

    keyframes = {}
    for entry in clip.get("m_FloatCurves") or []:
        parameter = (entry.get("path") or "").split("/")[-1]
        if parameter and (keys := read_keyframes(entry.get("curve") or {})):
            keyframes[parameter] = keys
    if not keyframes:
        return None

    curves = [
        {"Target": "Parameter", "Id": parameter, "Segments": to_segments(keys)} for parameter, keys in keyframes.items()
    ]
    duration = float(settings.get("m_StopTime", 0)) or max(keys[-1]["time"] for keys in keyframes.values()) or 1.0
    length = sum(len(curve["Segments"]) for curve in curves)
    return {
        "Version": 3,
        "Meta": {
            "Duration": duration,
            "Fps": float(clip.get("m_SampleRate", 30)),
            "Loop": bool(settings.get("m_Loop", True)),
            "AreBeziersRestricted": True,
            "CurveCount": len(curves),
            "TotalSegmentCount": length,
            "TotalPointCount": length,
        },
        "Curves": curves,
    }


def read_layout(prefab: list[Row]) -> dict[str, float]:
    layout = {"CenterX": 0.0, "CenterY": 0.0, "Width": 1.0, "Height": 1.0}
    root = next((document["Transform"] for document in prefab if document.get("Transform")), None)
    if root:
        layout["Scale"] = float(root["m_LocalScale"]["x"])
        layout["X"] = float(root["m_LocalPosition"]["x"])
        layout["Y"] = float(root["m_LocalPosition"]["y"])
    return layout


def object_names(prefab: list[Row], prefix: str) -> list[str]:
    names = (str((document.get("GameObject") or {}).get("m_Name") or "") for document in prefab)
    return list(dict.fromkeys(name for name in names if name.startswith(prefix)))


def read_hit_areas(prefab: list[Row]) -> list[dict[str, str]]:
    names = object_names(prefab, "HitArea")
    return [{"Id": name, "Name": name.removeprefix("HitArea").lower()} for name in names if name != "HitArea"]


def read_groups(prefab: list[Row]) -> list[Row]:
    """Find the parameters the engine drives for lip sync and blinking."""
    lips, eyes = [], []
    for name in object_names(prefab, "Param"):
        lower = name.lower()
        if "mouth" in lower or "lip" in lower:
            if "mouthopen" in lower or "mouthform" in lower:
                lips.append(name)
        elif "eye" in lower and "open" in lower:
            eyes.append(name)
    return [
        {"Target": "Parameter", "Name": name, "Ids": ids}
        for name, ids in (("LipSync", lips), ("EyeBlink", eyes))
        if ids
    ]


def spread_taps(files: list[str], areas: list[str]) -> dict[str, list[str]]:
    """Share tap motions out between the hit areas."""
    if not areas:
        return {"Tap": files} if len(files) == 1 else {f"Tap{i}": [file] for i, file in enumerate(files)}

    groups = [f"Tap{area[0].upper()}{area[1:]}" for area in areas]
    if len(files) <= len(groups):
        return {group: [file] for group, file in zip(groups, files, strict=False)}

    each, extra = divmod(len(files), len(groups))
    remaining = iter(files)
    return {group: [next(remaining) for _ in range(each + (i < extra))] for i, group in enumerate(groups)}


def motion_group(stem: str) -> str:
    words = {
        "Idle": ("idle", "daiji", "stand"),
        "Wait": ("wait",),
        "Shake": ("shake", "sway"),
        "Special": ("wedding", "special"),
    }
    matches = (group for group, terms in words.items() if any(term in stem for term in terms))
    return next(matches, stem.replace("_", "").capitalize())


def group_motions(stems: Iterable[str], areas: list[str]) -> dict[str, list[dict[str, str]]]:
    """Sort motions into the groups the viewer plays them from."""
    groups: dict[str, list[str]] = {}
    taps = []
    for stem in stems:
        lower = stem.lower()
        group = motion_group(lower)
        if group != "Idle" and ("touch" in lower or "tap" in lower):
            taps.append(stem)
        else:
            groups.setdefault(group, []).append(stem)
    if taps:
        groups |= spread_taps(sorted(taps), areas)
    return {group: [{"File": f"motions/{stem}.motion3.json"} for stem in stems] for group, stems in groups.items()}


def find_originals(folder: Path, pattern: str) -> list[Path]:
    """Find files while skipping the _0 copies that AssetRipper adds for repeated bundles."""
    files = sorted(folder.glob(pattern), key=by_name)
    names = {file.stem for file in files}
    return [file for file in files if not (file.stem.endswith("_0") and file.stem.removesuffix("_0") in names)]


def find_motions(folder: Path) -> list[Path]:
    return find_originals(folder, "motions/*.anim")


def find_textures(folder: Path) -> list[Path]:
    return [
        file
        for textures in sorted(folder.iterdir(), key=by_name)
        if textures.is_dir()
        for file in find_originals(textures, "*.png")
    ]


def to_json(data: Any, indent: int | None = None) -> bytes:
    return json.dumps(data, ensure_ascii=False, allow_nan=False, indent=indent).encode()


def build_model(model: str, variant: str, payload: Row | None) -> Built:
    source = GUN_LIVE2D / model / variant
    folder = f"models/{model}/{variant}"
    warnings = []

    textures = find_textures(source)
    if not textures:
        raise FileNotFoundError(f"No textures in {source}")
    names = [texture.relative_to(source).as_posix() for texture in textures]
    assets = [Asset(f"{folder}/{model}.moc3", read_moc(source))]
    assets += [Asset(f"{folder}/{name}", file.read_bytes()) for name, file in zip(names, textures, strict=True)]

    stems = []
    for clip in find_motions(source):
        motion = convert_motion(clip)
        if not motion:
            warnings.append(f"{clip.name} animates nothing, so it is left out")
            continue
        stems.append(clip.stem)
        assets.append(Asset(f"{folder}/motions/{clip.stem}.motion3.json", to_json(motion, indent=2)))

    prefab = read_prefab(source)
    areas = read_hit_areas(prefab)
    settings = {
        "Version": 3,
        "FileReferences": {
            "Moc": f"{model}.moc3",
            "Textures": names,
            "Motions": group_motions(stems, [area["Name"] for area in areas]),
            "Layout": read_layout(prefab),
        },
        "Groups": read_groups(prefab),
        "HitAreas": areas,
    }
    assets.append(Asset(f"{folder}/{model}.model3.json", to_json(settings, indent=2)))

    if payload:
        assets.append(Asset(f"{folder}/{model}.data.json", to_json(payload)))
    else:
        warnings.append("no character uses this model, so it has no data.json")
    return Built(assets, warnings)


def model_jobs(tables: Tables) -> dict[str, list[Job]]:
    payloads = build_payloads(tables)
    return {
        model: [
            Job(f"models/{model}/{variant}", partial(build_model, model, variant, payloads.get((model, variant))))
            for variant in variants
        ]
        for model, variants in tables.variants.items()
    }
