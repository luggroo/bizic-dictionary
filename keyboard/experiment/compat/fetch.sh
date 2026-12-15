#!/usr/bin/env bash
# Download only. Never install, sign, upload or modify any existing APK.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
if [[ $# != 1 ]]; then
    echo "Usage: $0 NEW_DIRECTORY" >&2
    exit 2
fi
mkdir -- "$1"
cd -- "$1"
mkdir v0.4.13 published
gh release download v0.4.13 --repo luggroo/bizic-keyboard --pattern 'bizic-cipu-*.apk' --dir v0.4.13

artifact() {
    local id="$1" expected="$2" destination="$3"
    # Download by ID and pin the complete ZIP before extraction. Keep
    # the signed redirect URLs out of the log if the CDN returns an error.
    if ! gh api "repos/luggroo/bizic-dictionary/actions/artifacts/$id/zip" > "$id.zip" 2>/dev/null; then
        echo "Artifact $id unavailable. Check Actions read access and retention." >&2
        exit 1
    fi
    printf '%s  %s.zip\n' "$expected" "$id" | sha256sum -c -
    unzip -q "$id.zip" -d "$destination"
}
artifact 16804891014 289276625259fad15c8ea78b0ea61cca3d168bf7e0b986e3d6864a7564ac70ea v0.4.14
artifact 16805852916 a6edf2789cee4e50c9086263b9a29ccb9095af08cefecf23d27165bd9c1a5e02 v0.4.14-pr118
sha256sum -c "$here/apks.sha256"
curl -fsSL https://repo.maven.apache.org/maven2/org/json/json/20250517/json-20250517.jar -o json.jar

artifact 16791728057 c755523251dfb3e4fb6a1a2225744c6c3ad292709445a719d33f3c176d801535 base786
# A later channel must not silently substitute for the published 789 sample.
gh release download language-data-v1 --repo luggroo/bizic-dictionary \
    --pattern 'data-v1-keyboard-typing.zip' --pattern 'data-v1-keyboard-typing.json' \
    --pattern 'data-v1-keyboard-typing.delta' --dir published

if [[ "${CHECK_MIRROR:-0}" == 1 ]]; then
    for extension in json zip delta; do
        name=data-v1-keyboard-typing.$extension
        curl -fsSL --max-time 120 "https://gitee.com/luggroo/bizic-dictionary/releases/download/language-data-v1/$name" -o "mirror-$name"
        cmp "mirror-$name" "published/$name"
    done
fi
