"""Builds the viewer's assets from the Unity export in Assets/.

Each part can be run alone. Without --copy or --upload a build is a test run: it converts and checks
everything, then lists the files without storing them.

    uv run scripts/build.py models "ak12*" -v       test two models and list their files
    uv run scripts/build.py audio AK12 --copy       decode one voice bank into static/assets/
    uv run scripts/build.py all --upload            build everything straight into R2
    uv run scripts/build.py inspect ak12_2402       show what a model holds
    uv run scripts/build.py tables voice AK12       show rows of a game table
"""

import argparse
import json
import sys
from collections.abc import Iterable
from dataclasses import asdict, fields
from fnmatch import fnmatchcase
from io import TextIOWrapper
from pathlib import Path

from pipeline.audio import audio_jobs
from pipeline.backgrounds import background_jobs, build_list
from pipeline.models import model_jobs
from pipeline.output import Destination, Job, LocalFolder, R2Bucket, run
from pipeline.paths import INDEX, LOCAL_ASSETS
from pipeline.report import inspect_model, survey
from pipeline.tables import Row, Tables, build_index, read_json, read_tables

PARTS = ("models", "audio", "backgrounds")


def select(names: Iterable[str], patterns: list[str]) -> list[str]:
    """Filter names by patterns and exit if one matches nothing."""
    names = list(names)
    if not patterns:
        return names
    matches = {pattern: {name for name in names if fnmatchcase(name.lower(), pattern.lower())} for pattern in patterns}
    if unmatched := [pattern for pattern, found in matches.items() if not found]:
        raise SystemExit(f"Nothing matches: {', '.join(unmatched)}")
    wanted = set().union(*matches.values())
    return [name for name in names if name in wanted]


def index_entries(index: Row) -> Row:
    """Flatten the search index into one dictionary of characters and aliases."""
    return {row["id"]: row for row in index["models"]} | {f"alias {name}": to for name, to in index["aliases"].items()}


def update_index(tables: Tables, *, write: bool) -> None:
    """Print what changed in the search index and save it if asked."""
    index = build_index(tables)
    before = index_entries(read_json(INDEX)) if INDEX.exists() else {}
    after = index_entries(index)
    for label, ids in (
        ("added", after.keys() - before.keys()),
        ("removed", before.keys() - after.keys()),
        ("changed", {key for key in after.keys() & before.keys() if after[key] != before[key]}),
    ):
        keys = "".join(f"\n    {key}" for key in sorted(ids))
        print(f"  {label}: {len(ids)}{keys}")

    voiced = [line for line in tables.voice.values() if line["voice_key"]]
    captioned = sum(bool(line["caption"]) for line in voiced)
    print(f"  {len(index['models'])} characters, {len(index['aliases'])} aliases, {len(tables.costumes)} costumes")
    print(f"  {captioned} of {len(voiced)} voice lines captioned")
    if write:
        INDEX.write_text(json.dumps(index, ensure_ascii=False, indent=4) + "\n", encoding="utf-8", newline="\n")
        print(f"  saved {INDEX}")


def open_destinations(options: argparse.Namespace, parts: Iterable[str]) -> list[Destination]:
    destinations: list[Destination] = []
    if options.copy:
        destinations.append(LocalFolder(options.copy))
    if options.upload:
        destinations.append(R2Bucket.from_env(parts))
    return destinations


def build(options: argparse.Namespace) -> bool:
    parts = PARTS if options.command == "all" else (options.command,)
    patterns = getattr(options, "names", [])
    tables = read_tables() if options.command != "backgrounds" else None

    jobs: list[Job] = []
    for part in parts:
        match part:
            case "models" if tables:
                available = model_jobs(tables)
            case "audio" if tables:
                available = audio_jobs(tables)
            case _:
                available = background_jobs()
        jobs += [job for name in select(available, patterns) for job in available[name]]

    destinations = open_destinations(options, parts)
    if options.command == "all" and tables:
        print("Search index:")
        update_index(tables, write=bool(destinations))

    succeeded = run(jobs, destinations, verbose=options.verbose)
    if succeeded and "backgrounds" in parts:
        succeeded = run([Job("backgrounds/backgrounds.json", build_list)], destinations)
    if not destinations:
        print("Test run, nothing was stored. Add --copy or --upload to store it.")
    return succeeded


def show_table(options: argparse.Namespace) -> None:
    table = asdict(read_tables())[options.table]
    rows = [(None, row) for row in table] if isinstance(table, list) else list(table.items())
    text = options.filter.lower()
    found = [(key, row) for key, row in rows if text in f"{key} {json.dumps(row, ensure_ascii=False)}".lower()]
    shown = dict(found) if isinstance(table, dict) else [row for _, row in found]
    print(json.dumps(shown, ensure_ascii=False, indent=4))
    print(f"{len(found)} of {len(rows)} rows", file=sys.stderr)


def show_models(options: argparse.Namespace) -> None:
    tables = read_tables()
    models = select(tables.variants, options.names)
    if len(models) == 1:
        inspect_model(models[0], tables)
    else:
        survey(models, tables)


def parse_arguments() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    commands = parser.add_subparsers(dest="command", required=True)

    storing = argparse.ArgumentParser(add_help=False)
    storing.add_argument(
        "--copy",
        nargs="?",
        type=Path,
        const=LOCAL_ASSETS,
        metavar="FOLDER",
        help="store in a folder, static/assets if none is given",
    )
    storing.add_argument("--upload", action="store_true", help="store in the R2 bucket set in .env")
    storing.add_argument("-v", "--verbose", action="store_true", help="list every file")

    commands.add_parser("all", parents=[storing], help="search index, models, audio and backgrounds")
    for part, names in (("models", "model folders"), ("audio", "voice banks"), ("backgrounds", "background ids")):
        command = commands.add_parser(part, parents=[storing], help=f"build {part}")
        command.add_argument("names", nargs="*", help=f"{names} to build, * matches anything (default: all)")

    index = commands.add_parser("index", help="rebuild src/lib/data/index.json")
    index.add_argument("--check", action="store_true", help="only show what would change")

    inspect = commands.add_parser("inspect", help="describe one model in full, or several in a line each")
    inspect.add_argument("names", nargs="*", help="model folders, * matches anything (default: all)")

    table = commands.add_parser("tables", help="print a game table as JSON")
    table.add_argument("table", choices=[field.name for field in fields(Tables)])
    table.add_argument("filter", nargs="?", default="", help="only rows containing this text")
    return parser.parse_args()


def main() -> None:
    for stream in (sys.stdout, sys.stderr):
        if isinstance(stream, TextIOWrapper):
            stream.reconfigure(encoding="utf-8", line_buffering=True)

    options = parse_arguments()
    match options.command:
        case "index":
            update_index(read_tables(), write=not options.check)
        case "tables":
            show_table(options)
        case "inspect":
            show_models(options)
        case _ if not build(options):
            sys.exit(1)


if __name__ == "__main__":
    main()
