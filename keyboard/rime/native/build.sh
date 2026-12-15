#!/usr/bin/env bash
# Linux shortcut for the historical differential/desktop runners. Always stage in an isolated directory.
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
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
packed=${BIZIC_PACKED:-0}
cmake -S rime/native -B "$tmp" -DBIZIC_TESTS=OFF -DBIZIC_PACKED="$packed" \
    -DCMAKE_BUILD_TYPE=Release -DCMAKE_CXX_FLAGS_RELEASE=-O2
cmake --build "$tmp"
if [[ "$packed" == 1 ]]; then mixed+=(--compiler "$tmp/bizic-compile"); fi
python3 -X utf8 rime/native/stage.py "$user" --complete "${mixed[@]}"
cp "$tmp/librime-bizic.so" "$out/"
