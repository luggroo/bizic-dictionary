"""Profile real mapped Session queries on Linux/glibc in fresh processes."""
import argparse
from hashlib import sha256
import json
import os
from pathlib import Path
import subprocess
import tempfile
import zlib

HERE = Path(__file__).resolve().parent
KEYBOARD = HERE.parents[2]
SRC = KEYBOARD / "shared/src"


def measure(binary, index):
    trace = subprocess.check_output([binary, index], cwd=KEYBOARD, text=True)
    record = {"query": {}, "heap": {}, "array": {}}
    for row in trace.splitlines():
        category, name, *values = row.split("\t")
        if category == "query":
            fields = ("choices", "warmup_bytes", "held_bytes", "peak_bytes", "p50_us", "p95_us", "p99_us")
            record[category][name] = dict(zip(fields, [*map(int, values[:4]), *map(float, values[4:])], strict=True))
        else:
            record[category][name] = int(values[0])
    return record


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("index", type=Path)
    cli.add_argument("--rounds", type=int, default=3)
    args = cli.parse_args()
    if args.rounds < 1:
        cli.error("rounds must be positive")
    index = args.index.resolve(strict=True)
    assets = KEYBOARD / "app/src/main/assets"
    sizes = {}
    for file in (index, assets / "ipa-completions.tsv", KEYBOARD / "shared/bundle/Assets/handwriting/medians.tsv",
                 *sorted((assets / "ismantic").glob("mobilenet-v2.onnx.*"))):
        data = file.read_bytes()
        sizes[file.name] = dict(raw=len(data), zlib9=len(zlib.compress(data, 9)), sha256=sha256(data).hexdigest())
    with tempfile.TemporaryDirectory() as tmp:
        binary = Path(tmp) / "runtime"
        subprocess.run([os.getenv("CXX", "g++"), "-std=c++17", "-O2", "-DBIZIC_EXPERIMENT=1", "-DBIZIC_PACKED=1",
                        "-I", SRC, HERE / "runtime.cpp", SRC / "lexicon.cpp", SRC / "session.cpp", SRC / "strokes.cpp",
                        "-o", binary], check=True)
        rounds = [measure(binary, index) for _ in range(args.rounds)]
    print(json.dumps(dict(asset_bytes=sizes, rounds=rounds), indent=2))


if __name__ == "__main__":
    main()
