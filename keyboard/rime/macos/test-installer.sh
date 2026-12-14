#!/bin/bash
# Only for an ephemeral, fresh GitHub-hosted macOS worker.
set -euo pipefail
[[ "${GITHUB_ACTIONS:-}" == true && "${RUNNER_ENVIRONMENT:-}" == github-hosted ]]
[[ "$(uname)" == Darwin && "$(id -u)" == "$(stat -f %u /dev/console)" ]]
app='/Library/Input Methods/Squirrel.app'
profile="$HOME/Library/Rime"
[[ ! -e "$app" && ! -e "$profile" ]]
pkg=$1
install_package() {
    sudo /usr/sbin/installer -pkg "$pkg" -target / -verboseR || {
        tail -100 /var/log/install.log
        exit 1
    }
    [[ -x "$app/Contents/MacOS/Squirrel" ]]
    [[ -f "$profile/lua/bizic_lookup.lua" ]]
    for id in bizic bizic_ye bizic_phone bizic_ipa; do
        [[ -f "$profile/$id.schema.yaml" ]]
        [[ "$(grep -Ec "schema: $id$" "$profile/default.custom.yaml")" == 1 ]]
    done
    [[ "$(stat -f %u "$profile/default.custom.yaml")" == "$(id -u)" ]]
}
install_package
# Verify a second run skips the Rime client and preserves the profile.
identity=$(stat -f '%i %m' "$app/Contents/MacOS/Squirrel")
echo '# keep me' >> "$profile/default.custom.yaml"
echo '-- personal' > "$profile/lua/keep.lua"
cp "$profile/default.custom.yaml" "$RUNNER_TEMP/original.yaml"
install_package
[[ "$(stat -f '%i %m' "$app/Contents/MacOS/Squirrel")" == "$identity" ]]
cmp "$profile/default.custom.yaml" "$RUNNER_TEMP/original.yaml"
grep -q personal "$profile/lua/keep.lua"
echo 'Fresh installation and reinstallation succeeded.'
