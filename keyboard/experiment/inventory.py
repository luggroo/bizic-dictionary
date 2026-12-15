"""Measure the same source groups at a baseline Git ref and in this working tree.

Physical lines include comments, blank lines and generated Java/JS blocks.
Generated C++ indices and new build inputs are separate groups. These are
scoped counts, not the total number of lines changed by the PR.
"""
import argparse
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
BASE = "f099983b639a8e76c949a78e26cb5890f6dad0cd"
JAVA = "keyboard/app/src/main/java/biz/tujia/ime/"
SRC = "keyboard/shared/src/"
GROUPS = {
    "lexicon + edit + strokes": [SRC + f for f in
        ("edit.cpp", "edit.hpp", "handwords.hpp", "lexicon.cpp", "lexicon.hpp", "strokes.cpp", "strokes.hpp")],
    "session + rules": [SRC + f for f in ("session.cpp", "session.hpp", "language_rules.hpp", "session_access.hpp", "physical_keys.hpp", "personal.hpp")],
    "packed index": [SRC + f for f in
                     ("lexicon_packed.inc", "packed_entries.inc", "packed_index.hpp", "mapped_index.hpp")],
    "generated indices": [SRC + f for f in ("session_index.hpp", "language_rules_data.hpp")],
    "C API": [SRC + "tujia_core.cpp", "keyboard/shared/include/tujia_core.h",
              "keyboard/shared/include/tujia_session.h"],
    "TujiaIme": [JAVA + "TujiaIme.java"],
    "Android bridge": [JAVA + f + ".java" for f in ("CandidateEngine", "NativeCore", "VerbEndings", "IpaKeyboard", "UserDictionary")]
                      + ["keyboard/app/src/main/cpp/jni.cpp"],
    "Web": ["site/keyboard/" + f + ".js" for f in
            ("app", "candidate-ranking", "core-runtime", "ipa", "verb-endings", "chinese-input-settings")]
           + ["keyboard/tools/web-demo/session.js", "keyboard/tools/web-demo/physical-ipa.js"],
    "Swift": ["keyboard/shared/bundle/TujiaInput.swift"],
    "Rime package": ["keyboard/rime/" + f for f in
                     ("build.py", "schemas.py", "package.py", "bizic_lookup.lua", "bizic_direct.lua")],
    "Rime plugin": ["keyboard/rime/native/" + f for f in
                    ("adapter.cc", "candidate.hpp", "build.sh", "stage.py", "CMakeLists.txt",
                     "connect.py", "label.hpp", "loader.hpp")],
    "shared build inputs": ["keyboard/tools/" + f for f in (
        "ov_phrases.py", "data/ov-frames.tsv", "generate_language_rules.py", "language_rules.py",
        "generate_session_index.py", "session_glosses.py", "data/language-rules.json")],
}


def inventory(base=BASE):
    files = set(subprocess.check_output(["git", "ls-tree", "-r", "--name-only", base],
                                        cwd=ROOT, text=True).splitlines())
    for group, paths in GROUPS.items():
        before = sum(len(subprocess.check_output(["git", "show", base + ":" + p], cwd=ROOT).splitlines())
                     for p in paths if p in files)
        after = sum(len((ROOT / p).read_bytes().splitlines()) for p in paths)
        print(f"{group}\t{before}\t{after}\t{after-before:+d}")
    rules = json.loads((ROOT / "keyboard/tools/data/language-rules.json").read_text(encoding="utf-8"))
    suffix = rules["suffixes"]
    print("root / modal / nominal / links", *(len(suffix[k]) for k in ("root", "modals", "nominal", "special")))
    print("raw dictionary bytes", sum((ROOT / "keyboard/shared/bundle/Assets" / f).stat().st_size
          for f in ("words.tsv", "northern-words.tsv", "gloss-pinyin.tsv")))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base", default=BASE, help="Git revision, default PR #115")
    inventory(parser.parse_args().base)
