#!/usr/bin/env bash
# Linux/librime 1.13.1. Always stage in an isolated directory.
set -euo pipefail
out=$(realpath -m "${1:?supply a temporary build directory}")
mkdir -p "$out"
user="$out/user"
mixed=()
if [[ $# -eq 2 ]]; then
    # Differential tests can place both versions in a fresh Desktop profile.
    user=$(realpath "$2")
    mixed=(--mixed)
fi
cd "$(dirname "$0")/../.."
export PYTHONDONTWRITEBYTECODE=1
python3 -X utf8 rime/native/stage.py "$user" "${mixed[@]}"
python3 -X utf8 tools/session_glosses.py "$user/bizic-assets/gloss-pinyin.tsv"
"${CXX:-c++}" -std=c++17 -DBIZIC_EXPERIMENT=1 -O2 -fPIC -shared -Wl,-z,defs -Ishared/src \
    rime/native/adapter.cc shared/src/lexicon.cpp shared/src/session.cpp \
    -lrime -o "$out/librime-bizic.so"
