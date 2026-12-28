"""Builds the scenes and thumbnails of the backgrounds picked in scripts/data/backgrounds.json."""

import re
from collections import Counter
from functools import partial
from io import BytesIO
from pathlib import Path

from PIL import Image

from pipeline.models import convert_motion, find_motions, find_textures, read_moc, to_json
from pipeline.output import Asset, Built, Job
from pipeline.paths import BACKGROUND_LIVE2D, BACKGROUND_STILLS, HOME_STILLS, INPUTS
from pipeline.tables import Row, read_item_names, read_json

STILL_SIZE = 1024
QUALITY = 90
THUMBNAIL_WIDTH = 512
THUMBNAIL_QUALITY = 80
SCENE_THUMBNAIL_SIZE = (THUMBNAIL_WIDTH, 288)

WIDE_FRAME = {"x": 0.0, "y": 0.0, "width": 1.0, "height": 1.0}
TALL_FRAME = {"x": 0.0, "y": 0.125, "width": 1.0, "height": 0.75}

HOME_SCREENS = {
    "cg1": ("cg1", WIDE_FRAME),
    "cg3": ("cg3", WIDE_FRAME),
    "cg4": ("cg4", WIDE_FRAME),
    "cg5": ("cg_christmas_room", WIDE_FRAME),
    "cg6": ("cg6", TALL_FRAME),
    "cg7": ("cg_2019summer", TALL_FRAME),
    "cg2021kr": ("cg_2021Anniversary_kr", TALL_FRAME),
    "cg2022cosmos": ("cg_2022cosmos", TALL_FRAME),
    "cgghost2024": ("cg_Ghost2024", TALL_FRAME),
}


def to_webp(image: Image.Image, quality: int = QUALITY) -> bytes:
    """Encode as WebP without losing the colour of transparent pixels."""
    output = BytesIO()
    image.save(output, "WEBP", quality=quality, method=6, exact=True)
    return output.getvalue()


def to_thumbnail(image: Image.Image, frame: dict[str, float], size: tuple[int, int] | None = None) -> bytes:
    """Crop a picture to its frame and shrink it to a WebP thumbnail."""
    width, height = image.size
    left, top = frame["x"] * width, frame["y"] * height
    box = (left, top, left + frame["width"] * width, top + frame["height"] * height)
    size = size or (THUMBNAIL_WIDTH, round(THUMBNAIL_WIDTH * (box[3] - box[1]) / (box[2] - box[0])))
    return to_webp(image.convert("RGB").resize(size, Image.Resampling.LANCZOS, box=box), THUMBNAIL_QUALITY)


def is_menu_still(row: Row) -> bool:
    return row["type"] == "image" and row["file"].startswith("cg_")


def build_menu_still(row: Row, folder: str) -> list[Asset]:
    with Image.open(HOME_STILLS / f"{row['file']}.png") as image:
        picture = image.convert("RGB").resize((row["width"], row["height"]), Image.Resampling.LANCZOS)
    return [
        Asset(f"{folder}/scene.webp", to_webp(picture)),
        Asset(f"{folder}/thumb.webp", to_thumbnail(picture, row["frame"])),
    ]


def build_still(row: Row, folder: str) -> list[Asset]:
    expected = (row.get("width", STILL_SIZE), row.get("height", STILL_SIZE))
    with Image.open(BACKGROUND_STILLS / f"{row['file']}.png") as image:
        if image.size != expected:
            raise ValueError(f"{row['file']} is {image.size}, but backgrounds.json says {expected}")
        return [
            Asset(f"{folder}/scene.webp", to_webp(image.convert("RGB"))),
            Asset(f"{folder}/thumb.webp", to_thumbnail(image, row["frame"])),
        ]


def find_scene(file: str) -> Path:
    for folder in BACKGROUND_LIVE2D.iterdir():
        if folder.is_dir() and folder.name.replace("_", "").lower() == file.lower():
            return folder
    raise FileNotFoundError(f"No scene folder for {file} in {BACKGROUND_LIVE2D}")


def build_scene_thumbnail(file: str) -> bytes:
    still, frame = HOME_SCREENS[file]
    with Image.open(HOME_STILLS / f"{still}.png") as image:
        return to_thumbnail(image, frame, SCENE_THUMBNAIL_SIZE)


def build_scene(row: Row, folder: str) -> list[Asset]:
    source = find_scene(row["file"])
    assets = [Asset(f"{folder}/scene.moc3", read_moc(source))]

    textures = []
    for texture in find_textures(source):
        name = f"textures/{texture.stem}.webp"
        with Image.open(texture) as image:
            assets.append(Asset(f"{folder}/{name}", to_webp(image)))
        textures.append(name)
    if not textures:
        raise FileNotFoundError(f"No textures in {source}")

    motions = []
    for clip in find_motions(source):
        motion = convert_motion(clip)
        if not motion:
            raise ValueError(f"{clip.name} animates nothing")
        name = f"motions/{clip.stem}.motion3.json"
        assets.append(Asset(f"{folder}/{name}", to_json(motion)))
        motions.append({"File": name})

    settings = {
        "Version": 3,
        "FileReferences": {
            "Moc": "scene.moc3",
            "Textures": textures,
            "Motions": {"Idle": motions} if motions else {},
        },
        "Groups": [],
    }
    assets.append(Asset(f"{folder}/scene.model3.json", to_json(settings)))
    assets.append(Asset(f"{folder}/thumb.webp", build_scene_thumbnail(row["file"])))
    return assets


def build_background(row: Row) -> Built:
    folder = f"backgrounds/{row['id']}"
    match row["type"]:
        case "image" if is_menu_still(row):
            return Built(build_menu_still(row, folder))
        case "image":
            return Built(build_still(row, folder))
        case "live2d":
            return Built(build_scene(row, folder))
        case kind:
            raise ValueError(f"Cannot build a background of type {kind}")


def read_backgrounds() -> list[Row]:
    return read_json(INPUTS / "backgrounds.json")


def display_names(rows: list[Row]) -> list[str]:
    """Name each background after its game item or else its file."""
    items = read_item_names()
    files = [re.sub(r"^cg_?", "", row["file"], flags=re.IGNORECASE) for row in rows]
    short = [re.sub(r"_\d+$", "", file) for file in files]
    uses = Counter(name.lower() for name in short)

    names = []
    for row, file, name in zip(rows, files, short, strict=True):
        own_item = row["id"] if row["type"] == "live2d" or is_menu_still(row) else None
        title = items.get(row.get("item", own_item), "")
        title = re.sub(r"^(Base )?Background\s*[:-]\s*", "", title)
        names.append(title or (name if uses[name.lower()] == 1 else file))
    return names


def build_list() -> Built:
    """Build the list of backgrounds that the viewer's picker offers."""
    rows = read_backgrounds()
    named = [
        {"id": row["id"], "name": name} | {key: value for key, value in row.items() if key != "item"}
        for row, name in zip(rows, display_names(rows), strict=True)
    ]
    return Built([Asset("backgrounds/backgrounds.json", to_json(named))])


def background_jobs() -> dict[str, list[Job]]:
    return {
        str(row["id"]): [Job(f"backgrounds/{row['id']}", partial(build_background, row))] for row in read_backgrounds()
    }
