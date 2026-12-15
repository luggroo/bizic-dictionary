"""Isolate #113's real correction in the current six tables, mapped image and Lua shards."""
import argparse
from contextlib import redirect_stdout
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

HERE = Path(__file__).resolve().parent
KEYBOARD = HERE.parents[1]
sys.path.insert(0, str(HERE.parent / "memory"))
from storage import check_delta, zip_data

BEFORE = "0c958e3a809f60ab24a394d26b7af7149a43d4fa"


def measure(work, profile, compiler, rounds):
    keyboard = work / "keyboard"
    assets = keyboard / "shared/bundle/Assets"
    shutil.copytree(profile / "bizic-assets", assets)
    table = assets / "northern-words.tsv"
    current = table.read_bytes()
    previous = subprocess.check_output(["git", "show", f"{BEFORE}:keyboard/shared/bundle/Assets/{table.name}"],
                                       cwd=KEYBOARD)
    changes = [(x.split(b"\t")[:2], y.split(b"\t")[:2])
               for x, y in zip(previous.splitlines(), current.splitlines(), strict=True) if x != y]
    assert changes == [([b"yubao-60757-v-1277", b"kaoxkuxlax"], [b"yubao-60757-v-1277", b"kanrkuxlax"])]
    for folder in ("tools", "app"):
        (keyboard / folder).symlink_to(KEYBOARD / folder)
    rime = keyboard / "rime"
    rime.mkdir()
    for pattern in ("*.py", "*.lua"):
        for src in (KEYBOARD / "rime").glob(pattern):
            shutil.copyfile(src, rime / src.name)
    index = work / "bizic.idx"
    for revision, payload in enumerate((previous, current), 1):
        table.write_bytes(payload)
        subprocess.run([compiler, assets, index], check=True, stdout=sys.stderr)
        if revision == 1:
            subprocess.run([sys.executable, "-B", rime / "build.py"], env=dict(os.environ, BIZIC_OUT=str(work)),
                           check=True, stdout=sys.stderr)
        lua = (work if revision == 1 else profile) / "lua"
        for label, files in (("tsv", assets.glob("*.tsv")), ("mapped", [index]), ("lua", lua.glob("bizic_idx_*.lua"))):
            members = {p.name: p for p in files}
            assert len(members) == {"tsv": 6, "mapped": 1, "lua": 24}[label], (label, members.keys())
            zip_data(work / f"{label}{revision}.zip", members, revision)
    # This uses the repository's Android ZIP delta format as a comparison
    # tool only. No Rime client is assumed to install that format.
    with redirect_stdout(sys.stderr):
        stats = [{label: check_delta(work, label) for label in ("tsv", "mapped", "lua")} for _ in range(rounds)]
    return {"source": BEFORE, "rounds": stats}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("work", type=Path, help="trusted build directory from run.py")
    parser.add_argument("compiler", type=Path, help="compile-index binary")
    parser.add_argument("--rounds", type=int, default=3)
    args = parser.parse_args()
    if args.rounds < 1:
        parser.error("rounds must be positive")
    with tempfile.TemporaryDirectory() as tmp:
        print(json.dumps(measure(Path(tmp), args.work.resolve() / "profile",
                                 args.compiler.resolve(strict=True), args.rounds), indent=2))
