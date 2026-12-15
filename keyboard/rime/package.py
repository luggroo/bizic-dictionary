"""Run with Python 3.10+ in the bizic-dictionary checkout."""

import argparse
import re
import custom_ipa
import os
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZIP_DEFLATED, ZipFile

here = Path(__file__).resolve().parent
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("dest", nargs="?", default="packages", type=Path)
parser.add_argument("--custom-ipa", action="store_true")
args = parser.parse_args()
dest = args.dest.resolve()
dest.mkdir(parents=True, exist_ok=True)
with TemporaryDirectory() as d:
    src = Path(d)
    subprocess.run(
        [sys.executable, "-X", "utf8", here / "build.py", *(["--custom-ipa"] if args.custom_ipa else [])],
        check=True,
        env={**os.environ, "BIZIC_OUT": d},
    )
    names = "Custom-IPA-" if args.custom_ipa else ""
    guide = (here / "README.md").read_text(encoding="utf8")
    if args.custom_ipa:
        _, sources = guide.split("## 来源", 1)
        guide = (here / "CUSTOM-IPA.md").read_text(encoding="utf8") + "\n## 来源" + sources
    for target in ["iOS", "Desktop"]:
        with ZipFile(
            dest / f"Bizic-{target}-{names}0.1.5.zip", "w", ZIP_DEFLATED, compresslevel=9
        ) as z:
            for p in sorted(src.rglob("*")):
                if p.is_file():
                    z.write(p, p.relative_to(src))
            if target == "Desktop":
                default = here / "default.custom.yaml"
                if args.custom_ipa:
                    ids = re.findall(r"- schema: (\w+)", default.read_text(encoding="utf8"))
                    z.writestr(default.name, custom_ipa.desktop_patch(ids))
                else:
                    z.write(default, default.name)
            z.writestr("Bizic-README.md", guide)
            z.write(here.parents[1] / "LICENSE", "Bizic-GPL-3.0.txt")
            licenses = here.parent / "shared/bundle/Assets/licenses"
            for name in ("mandarin-frequency.txt", "pypinyin-MIT.txt"):
                z.write(licenses / name, "Bizic-" + name)
