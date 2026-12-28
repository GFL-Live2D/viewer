"""Paths of everything the pipeline reads and writes."""

from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]

ASSETS = ROOT / "Assets"
STREAMING_ASSETS = ASSETS / "StreamingAssets" / "Res" / "Pc"
DABAO = ASSETS / "Resources" / "dabao"
GUN_LIVE2D = DABAO / "live2dnew" / "gun"
BACKGROUND_LIVE2D = DABAO / "live2dnew" / "bg"
BACKGROUND_STILLS = DABAO / "avgtexture"
HOME_STILLS = DABAO / "pics" / "cardhomebg"
ITEM_TABLE = DABAO / "table" / "item.txt"
SKIN_TABLE = DABAO / "table" / "skin.txt"
CAPTION_TABLE = DABAO / "profilesconfig" / "NewCharacterVoice.txt"

STC_MAPPINGS = ROOT / "gfl-data-miner-python" / "dataminer" / "stc-mapping" / "3081"

INPUTS = ROOT / "scripts" / "data"
INDEX = ROOT / "src" / "lib" / "data" / "index.json"

LOCAL_ASSETS = ROOT / "static" / "assets"


def by_name(path: Path) -> str:
    """Sort key that matches the order Windows lists files in."""
    return path.name.upper()
