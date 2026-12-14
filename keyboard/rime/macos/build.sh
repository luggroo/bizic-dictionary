#!/bin/bash
# Use Apple's packaging tools on macOS, with the two exact release artifacts.
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
out=${1:-"$here/../packages"}
mkdir -p "$out"
out=$(cd "$out" && pwd)
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT
cd "$stage"
mkdir -p packages scripts/files
fetch() {
    curl --fail --show-error --location --silent --retry 3 -o "$2" "$1"
    echo "$3  $2" | shasum -a 256 -c -
}
fetch 'https://github.com/rime/squirrel/releases/download/1.1.2/Squirrel-1.1.2.pkg' packages/Squirrel.pkg \
    614746013212937623d5bbab9901e9c43d1ec937aa32307d6b6092a05e308287
fetch 'https://github.com/luggroo/bizic-keyboard/releases/download/rime-v0.1.2/Bizic-Desktop-0.1.2.zip' Desktop.zip \
    c975a083c38cd87c0916fdb464e3e2bfc7a97d78be3db1c2fedddd2410b6931f
/usr/sbin/pkgutil --check-signature packages/Squirrel.pkg
/usr/bin/unzip -q Desktop.zip -d scripts/files
cp "$here/install.rb" "$here/postinstall" scripts/
chmod 755 scripts/postinstall
/usr/bin/ruby --disable-gems "$here/test.rb" "$stage/scripts/files"
/usr/bin/pkgbuild --nopayload --scripts scripts --identifier biz.tujia.rime.bizic \
    --version 0.1.2 packages/Bizic.pkg
pkg="$out/毕兹土家语输入法.pkg"
/usr/bin/productbuild --distribution "$here/Distribution.xml" --resources "$here/resources" \
    --package-path packages "$pkg"
/usr/sbin/pkgutil --expand-full "$pkg" expanded
test -f expanded/Distribution
test -x expanded/Bizic.pkg/Scripts/postinstall
test -x "expanded/Squirrel.pkg/Payload/Squirrel.app/Contents/MacOS/Squirrel"
test -f "expanded/Squirrel.pkg/Payload/Squirrel.app/Contents/Frameworks/rime-plugins/librime-lua.dylib"
diff -r scripts/files expanded/Bizic.pkg/Scripts/files
shasum -a 256 "$pkg"
