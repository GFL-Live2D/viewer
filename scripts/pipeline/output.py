"""Runs build jobs in parallel and stores their files locally or in R2."""

import hashlib
import os
from collections.abc import Callable, Iterable, Sequence
from concurrent.futures import ProcessPoolExecutor, as_completed
from dataclasses import dataclass, field
from functools import cache
from pathlib import Path
from typing import Any, Protocol

import boto3
from dotenv import load_dotenv

from pipeline.paths import ROOT

CONTENT_TYPES = {
    ".json": "application/json",
    ".moc3": "application/octet-stream",
    ".mp4": "video/mp4",
    ".ogg": "audio/ogg",
    ".png": "image/png",
    ".webp": "image/webp",
}


@dataclass(frozen=True, slots=True)
class Asset:
    """One output file keyed by its path on the asset host."""

    key: str
    data: bytes


@dataclass(frozen=True, slots=True)
class Built:
    assets: list[Asset]
    warnings: list[str] = field(default_factory=list)


@dataclass(frozen=True, slots=True)
class Job:
    """A build step that owns every file under its folder."""

    folder: str
    build: Callable[[], Built]


class Destination(Protocol):
    @property
    def name(self) -> str: ...

    def put(self, asset: Asset) -> bool:
        """Store the asset and return False if an identical copy was already there."""
        ...

    def finish(self, folder: str, keys: set[str]) -> None:
        """Clean up after every file of a job is stored."""
        ...


@dataclass(frozen=True, slots=True)
class LocalFolder:
    root: Path
    name: str = "local"

    def put(self, asset: Asset) -> bool:
        path = self.root / asset.key
        if path.is_file() and path.read_bytes() == asset.data:
            return False
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(asset.data)
        return True

    def finish(self, folder: str, keys: set[str]) -> None:
        """Delete files that an earlier build left in the job's folder."""
        expected = {(self.root / key).resolve() for key in keys}
        for path in sorted((self.root / folder).rglob("*"), reverse=True):
            if path.is_file() and path.resolve() not in expected:
                path.unlink()
            elif path.is_dir() and not any(path.iterdir()):
                path.rmdir()


@cache
def r2_client(endpoint: str, access_key: str, secret: str) -> Any:
    return boto3.client(
        "s3",
        endpoint_url=endpoint,
        aws_access_key_id=access_key,
        aws_secret_access_key=secret,
        region_name="auto",
    )


@dataclass(frozen=True, slots=True)
class R2Bucket:
    """Uploads changed files to R2 and never deletes any."""

    endpoint: str
    bucket: str
    access_key: str = field(repr=False)
    secret: str = field(repr=False)
    hashes: dict[str, str] = field(default_factory=dict, repr=False)
    name: str = "r2"

    @classmethod
    def from_env(cls, folders: Iterable[str]) -> "R2Bucket":
        load_dotenv(ROOT / ".env")
        required = ("R2_ACCOUNT_ID", "R2_ACCESS_KEY", "R2_SECRET", "R2_BUCKET")
        missing = [name for name in required if not os.getenv(name)]
        if missing:
            raise SystemExit(f"Cannot upload, .env is missing: {', '.join(missing)}")

        endpoint = os.getenv("R2_ENDPOINT") or f"https://{os.environ['R2_ACCOUNT_ID']}.r2.cloudflarestorage.com"
        target = cls(endpoint, os.environ["R2_BUCKET"], os.environ["R2_ACCESS_KEY"], os.environ["R2_SECRET"])
        for folder in folders:
            target.read_hashes(folder)
        return target

    def read_hashes(self, folder: str) -> None:
        pages = self.client.get_paginator("list_objects_v2").paginate(Bucket=self.bucket, Prefix=f"{folder}/")
        for page in pages:
            for item in page.get("Contents", []):
                self.hashes[item["Key"]] = item["ETag"].strip('"')

    @property
    def client(self) -> Any:
        return r2_client(self.endpoint, self.access_key, self.secret)

    def put(self, asset: Asset) -> bool:
        if self.hashes.get(asset.key) == hashlib.md5(asset.data, usedforsecurity=False).hexdigest():
            return False
        self.client.put_object(
            Bucket=self.bucket,
            Key=asset.key,
            Body=asset.data,
            ContentType=CONTENT_TYPES[Path(asset.key).suffix],
        )
        return True

    def finish(self, folder: str, keys: set[str]) -> None:
        pass


@dataclass(frozen=True, slots=True)
class Result:
    folder: str
    sizes: dict[str, int] = field(default_factory=dict)
    changed: dict[str, int] = field(default_factory=dict)
    warnings: list[str] = field(default_factory=list)
    error: str = ""


def store(folder: str, built: Built, destinations: Sequence[Destination]) -> Result:
    changed = {}
    for destination in destinations:
        changed[destination.name] = sum(destination.put(asset) for asset in built.assets)
        destination.finish(folder, {asset.key for asset in built.assets})
    return Result(folder, {asset.key: len(asset.data) for asset in built.assets}, changed, built.warnings)


_destinations: Sequence[Destination] = ()


def _start_worker(destinations: Sequence[Destination]) -> None:
    global _destinations
    _destinations = destinations


def _run(job: Job) -> Result:
    try:
        return store(job.folder, job.build(), _destinations)
    except Exception as error:
        return Result(job.folder, error=f"{type(error).__name__}: {error}")


def run(jobs: Sequence[Job], destinations: Sequence[Destination], *, verbose: bool = False) -> bool:
    """Run every job with a printed summary and return False if any failed."""
    if not jobs:
        return True

    results: list[Result] = []
    workers = min(len(jobs), os.cpu_count() or 1)
    with ProcessPoolExecutor(workers, initializer=_start_worker, initargs=(destinations,)) as pool:
        futures = [pool.submit(_run, job) for job in jobs]
        try:
            for done, future in enumerate(as_completed(futures), 1):
                result = future.result()
                results.append(result)
                report(result, f"[{done}/{len(jobs)}]", verbose=verbose)
        except KeyboardInterrupt:
            pool.shutdown(wait=False, cancel_futures=True)
            raise

    failed = [result for result in results if result.error]
    files = sum(len(result.sizes) for result in results)
    size = sum(sum(result.sizes.values()) for result in results)
    print(f"\n{len(results) - len(failed)} built, {len(failed)} failed: {files} files, {size / 1024**2:.1f} MB")
    for destination in destinations:
        changed = sum(result.changed.get(destination.name, 0) for result in results)
        print(f"  {destination.name}: {changed} files written, {files - changed} already up to date")
    for result in sorted(failed, key=lambda item: item.folder):
        print(f"  FAILED {result.folder}: {result.error}")
    return not failed


def report(result: Result, progress: str, *, verbose: bool) -> None:
    if result.error:
        print(f"{progress} FAILED {result.folder}: {result.error}")
        return
    print(f"{progress} {result.folder}: {len(result.sizes)} files, {sum(result.sizes.values()) / 1024:.0f} KB")
    for warning in result.warnings:
        print(f"    warning: {warning}")
    if verbose:
        for key, size in result.sizes.items():
            print(f"    {size:>10,}  {key}")
