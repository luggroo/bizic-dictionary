"""Derive plugin schemas from the same generated speller and keyboard settings."""

import argparse
import subprocess
from tempfile import TemporaryDirectory
import sys
from pathlib import Path

rime = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(rime))
from schemas import write_schemas

assets = rime.parent / "shared/bundle/Assets"
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("user", type=Path)
parser.add_argument("--mixed", action="store_true")
parser.add_argument("--complete", action="store_true", help="include the annotated reverse index")
parser.add_argument("--compiler", type=Path)
options = parser.parse_args()
user, mixed = options.user, options.mixed
patch = user / "default.custom.yaml"
if mixed and patch.read_text(encoding="utf8") != (rime / patch.name).read_text(encoding="utf8"):
    raise SystemExit("Expected a freshly unpacked Desktop test profile.")
if not mixed and user.exists():
    raise SystemExit("Please choose a fresh output directory.")

data_dir = user / "bizic-assets"
data_dir.mkdir(parents=True)
with TemporaryDirectory() as temp:
    dest = Path(temp) if options.compiler else data_dir
    for name in ("words", "northern-words", "ngrams", "syllable_bigrams", "syllable_senses"):
        file = assets / f"{name}.tsv"
        # CRLF checkouts must not change keys, IDs or compiled payloads.
        (dest / file.name).write_bytes(file.read_bytes().replace(b"\r\n", b"\n"))
    if options.complete or options.compiler:
        gloss = dest / "gloss-pinyin.tsv"
        subprocess.run([sys.executable, "-B", rime.parent / "tools/session_glosses.py", gloss], check=True)
        if sys.platform == "win32":
            gloss.write_bytes(gloss.read_bytes().replace(b"\r\n", b"\n"))
    if options.compiler:
        subprocess.run([options.compiler, dest, data_dir / "bizic.idx"], check=True)

# Keep the production package, user config and generated Lua modules untouched.
with patch.open("a" if mixed else "x", encoding="utf8") as file:
    if not mixed:
        print("patch:\n  schema_list:", file=file)
    for name in write_schemas(user, native=True):
        print(f"    - schema: {name}", file=file)
