#!/usr/bin/env bash
# Exercise an extracted Squirrel runtime. Never modify or launch Squirrel.app.
set -euo pipefail
[[ $(uname -s) == Darwin ]]
here="$(cd "$(dirname "$0")" && pwd)"
temp=$(mktemp -d)
trap 'rm -rf "$temp"' EXIT
cd "$temp"
unset RIME_PLUGINS BOOST_ROOT CMAKE_PREFIX_PATH
export PYTHONUTF8=1 PYTHONDONTWRITEBYTECODE=1

fetch() {
    curl -fsSL --retry 3 "$1" -o "$2"
    echo "$3  $2" | shasum -a 256 -c -
}
fetch https://github.com/rime/squirrel/releases/download/1.1.2/Squirrel-1.1.2.pkg squirrel.pkg \
    614746013212937623d5bbab9901e9c43d1ec937aa32307d6b6092a05e308287
pkgutil --check-signature squirrel.pkg
pkgutil --expand-full squirrel.pkg original
app="$temp/original/Payload/Squirrel.app"
lib="$app/Contents/Frameworks"
codesign --verify --verbose=2 "$app"
lipo "$lib/librime.1.dylib" -verify_arch "$(uname -m)"
otool -L "$app/Contents/MacOS/Squirrel"

# The release's action-install.sh pins a251145. Match its C++ headers,
# private dependency headers and Boost version, independently of system Rime.
git clone -q --depth=1 --branch 1.16.0 https://github.com/rime/librime.git sdk
[[ $(git -C sdk rev-parse HEAD) == a251145d3aafa33871824a40bbec04c966bd8b56 ]]
fetch https://github.com/rime/librime/releases/download/1.16.0/rime-deps-a251145-macOS-universal.tar.bz2 deps.tar.bz2 \
    087e753056f092f644cc4a470f64ecf2cd9de18e684b220e0588f86f6b91dfcc
tar -xjf deps.tar.bz2 -C sdk
fetch https://archives.boost.io/release/1.89.0/source/boost_1_89_0.tar.gz boost.tar.gz \
    9de758db755e8330a01d995b0a24d09798048400ac25c03fc5ea9be364b13c93
tar -xzf boost.tar.gz boost_1_89_0/boost
# Only configure the headers. Both tests must use the original dylib.
cmake -S sdk -B headers -DBUILD_TEST=OFF -DBUILD_MERGED_PLUGINS=OFF \
    -DENABLE_EXTERNAL_PLUGINS=ON -DBOOST_ROOT="$temp/boost_1_89_0" -DCMAKE_PREFIX_PATH="$temp/sdk"

# Standard ZIP with the actual bundled Lua plugin and isolated user directory.
mkdir shared
printf 'config_version: "1.0"\nschema_list: []\n' > shared/default.yaml
python3 "$here/../package.py" "$temp"
unzip -q Bizic-Desktop-*.zip -d profile
clang++ -std=c++17 -Isdk/src "$here/../probe.cc" "$lib/librime.1.dylib" \
    "$lib/rime-plugins/librime-lua.dylib" -Wl,-rpath,"$lib" -Wl,-rpath,"$lib/rime-plugins" -o lua-probe
./lua-probe "$temp/shared" "$temp/profile" --deploy
python3 "$here/../verify.py" "$temp/lua-probe" "$temp/shared" "$temp/profile"

# Give an unmodified copy its own plugin directory. The C++ host loads the
# default modules. Neither the application bundle nor its signature is changed.
mkdir -p runtime/rime-plugins
cp "$lib/librime.1.dylib" runtime/
cmp "$lib/librime.1.dylib" runtime/librime.1.dylib
export CPATH="$temp/headers/src:$temp/sdk/include:$temp/boost_1_89_0"
cmake -S "$here" -B native -DCMAKE_BUILD_TYPE=Release -DBIZIC_PACKED=ON \
    -DRIME_INCLUDE_DIR="$temp/sdk/src" -DRIME_LIBRARY="$temp/runtime/librime.1.dylib" \
    -DCMAKE_CXX_FLAGS=-DGLOG_USE_GLOG_EXPORT -DCMAKE_BUILD_RPATH="$temp/runtime"
cmake --build native --parallel 3
plugin="$temp/runtime/rime-plugins/librime-bizic.dylib"
cp native/librime-bizic.dylib "$plugin"
otool -L "$plugin"
python3 "$here/check.py" --probe "$temp/native/bizic-probe" --mode discovery --plugin "$plugin" \
    --metadata "$temp/native/bizic-metadata" --compiler "$temp/native/bizic-compile" \
    --index-test "$temp/native/bizic-index-test"
