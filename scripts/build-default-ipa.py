"""Build or check default IPA outputs from the one Longshan profile."""
import argparse
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "keyboard/tools"))
from default_ipa import PITCH, TABLES, candidate_ipa, converter_rules, table_bytes

APP = ROOT / "keyboard/app/src/main"
SITE = ROOT / "site"


def build(write):
    stale = []

    def output(path, expected):
        if path.exists() and path.read_bytes() == expected.encode("utf8"):
            return
        if write:
            path.write_bytes(expected.encode("utf8"))
        else:
            stale.append(str(path.relative_to(ROOT)))

    def replace(path, pattern, value):
        text = path.read_text(encoding="utf8")
        updated, count = re.subn(pattern, lambda m: m[1] + value + m[2], text)
        if count != 1:
            raise ValueError(f"Expected one IPA example in {path}")
        output(path, updated)

    for tool in ("build-spelling-converter.cjs", "build-entry-pronunciations.cjs"):
        subprocess.run(["node", str(ROOT / "scripts" / tool), *([] if write else ["--check"])], check=True)

    for name in TABLES:
        text = table_bytes(name).decode("utf8")
        output(APP / "assets" / name, text)
        if name == "ipa-completions.tsv":
            output(SITE / "keyboard" / name, text)

    # Static examples used before the Android dictionary has loaded.
    table = {}
    for ipa, ye, _, _ in converter_rules():
        table.setdefault(ye, ipa)
    example = "".join(table[key] for key in ("bif", "zix", "kar"))
    java = APP / "java/biz/tujia/ime"
    replace(java / "OutputForm.java", r'(IPA\("音标", ")[^"]+(", CandidateEngine)', example)
    replace(java / "ToolbarIcon.java", r'(Mark.TYPE \? "Aa" : ")[^"]+(")', candidate_ipa("ɤ") + PITCH["f"])
    for language in ("values", "values-en", "values-zh"):
        replace(APP / "res" / language / "keyboard_setup.xml",
                r'(<item>bízīkǎ\|bifzixkar\|秘兹佧\|)[^<]+(</item>)', example)
    if stale:
        raise SystemExit("Run make default-ipa. Outdated default IPA in " + ", ".join(stale))
    print("Default IPA checked for dictionary, converter, Android, handwriting and browser", PITCH)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true")
    build(parser.parse_args().write)
