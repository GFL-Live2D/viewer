"""Prints what the export holds and what the pipeline makes of it."""

import re
from collections import Counter
from pathlib import Path

from pipeline.models import (
    build_model,
    find_motions,
    find_textures,
    group_motions,
    object_names,
    read_groups,
    read_hit_areas,
    read_layout,
    read_prefab,
)
from pipeline.paths import GUN_LIVE2D
from pipeline.tables import Row, Tables, build_payloads

COMPONENTS = {
    "7c00800aeb4472810a5b5fa56c0f90ab": "CubismModel",
    "fac830b28b5ff3ef207a1a8bbe990da6": "CubismRenderController",
    "3ae1aa4b2ad8f83ba984f2d55eca4aba": "CubismMouthController",
    "1628dd00e51c62db6c51cd623c04d138": "CubismEyeBlinkController",
    "45232841fd7e338827ea8562486ebf19": "CubismAutoEyeBlinkInput",
    "8b76b7db00c210132ccdd54b4b1fd418": "CubismPoseController",
    "95b377f126bdabe8e887589afbd60742": "CubismPhysicsController",
    "6ec702c83c90dcb00d82b7bb17ca205d": "CubismFadeMotionController",
    "17bab5d04e832863afadb0f1ade6cd40": "CubismExpressionController",
    "bf7a842694b708386775bb51009fb9b3": "CubismLookController",
    "2575e4e61ed1f2bcda175b58efd39599": "CubismLookParameter",
    "ff7c32cfcafba4ca17786589701359f8": "CubismParameter",
    "2180e8078bb21223d623e15d74cc0e62": "CubismRaycast",
    "e5325a4c46a265fd1ebff5fb8d5b9102": "CubismDynamicDrawableItem",
    "788efea05e2b264e3f5ef794fbfa5863": "CubismDrawable",
    "e0498f1e35760c634fed375e24d48033": "CubismPart",
}

UNCONVERTED = {
    "CubismPhysicsController": "physics",
    "CubismExpressionController": "expressions",
    "CubismPoseController": "pose",
    "CubismFadeMotionController": "motion fades",
}


def count_components(folder: Path) -> Counter[str]:
    prefab = next(folder.glob("*.prefab"), None)
    text = prefab.read_text(encoding="utf-8") if prefab else ""
    guids = re.findall(r"m_Script:.*?guid:\s*([a-f0-9]+)", text)
    return Counter(COMPONENTS.get(guid, f"unknown {guid}") for guid in guids)


def moved_transforms(prefab: list[Row]) -> list[str]:
    """List the positions of prefab objects that sit off centre."""
    transforms = [document["Transform"] for document in prefab if document.get("Transform")]
    positions = (transform.get("m_LocalPosition") or {} for transform in transforms[1:])
    return [str(position) for position in positions if any(position.get(axis) for axis in "xy")]


def describe_animation(groups: dict[str, list[dict[str, str]]]) -> str:
    count = sum(len(files) for files in groups.values())
    if not count:
        return "static"
    if any(group.startswith("Tap") for group in groups):
        return "interactive"
    return "simple loop" if count == 1 else "several motions"


def survey(models: list[str], tables: Tables) -> None:
    """Print motion and texture counts per variant."""
    totals: Counter[str] = Counter()
    for model in models:
        for variant in tables.variants[model]:
            folder = GUN_LIVE2D / model / variant
            clips = [clip.stem for clip in find_motions(folder)]
            kind = describe_animation(group_motions(clips, []))
            sizes = sorted({texture.parent.name.removeprefix("model.") for texture in find_textures(folder)})
            missing = [name for name in ("*_moc.asset", "*.prefab") if not next(folder.glob(name), None)]
            problem = f"  MISSING {', '.join(missing)}" if missing else ""
            print(f"{model}/{variant}: {kind}, {len(clips)} motions, textures {'+'.join(sizes) or 'none'}{problem}")
            totals.update([kind, *(f"textures {size}" for size in sizes), *(["incomplete"] if missing else [])])
    print(f"\n{len(models)} models, {sum(len(tables.variants[model]) for model in models)} variants")
    for name, count in sorted(totals.items()):
        print(f"  {name}: {count}")


def inspect_model(model: str, tables: Tables) -> None:
    """Print one model's prefab contents and the files it would build."""
    payloads = build_payloads(tables)
    print(f"{model}: {', '.join(row['code'] for row in tables.live2d if row['directory'] == model) or 'no character'}")

    for variant in tables.variants[model]:
        folder = GUN_LIVE2D / model / variant
        prefab = read_prefab(folder)
        components = count_components(folder)
        payload = payloads.get((model, variant))
        moved = moved_transforms(prefab)

        print(f"\n[{variant}]")
        print(f"  layout: {read_layout(prefab)}")
        print(f"  moved objects: {len(moved)}{''.join(f'\n    {position}' for position in moved[:10])}")
        print(f"  parameters: {len(object_names(prefab, 'Param'))}")
        for group in read_groups(prefab):
            print(f"  {group['Name']}: {', '.join(group['Ids'])}")
        print(f"  hit areas: {', '.join(area['Id'] for area in read_hit_areas(prefab)) or 'none'}")
        print(f"  components: {', '.join(f'{name} x{count}' for name, count in components.most_common())}")
        print(
            f"  not converted: {', '.join(name for key, name in UNCONVERTED.items() if key in components) or 'nothing'}"
        )
        if payload:
            voiced = [line for line in payload["voiceData"].values() if line["voice_key"]]
            captioned = sum(bool(line["caption"]) for line in voiced)
            print(f"  voice lines: {len(voiced)}, {captioned} with captions")

        built = build_model(model, variant, payload)
        print(f"  output: {len(built.assets)} files")
        for asset in built.assets:
            print(f"    {len(asset.data):>10,}  {asset.key}")
        for warning in built.warnings:
            print(f"  warning: {warning}")
