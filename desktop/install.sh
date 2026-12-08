#!/usr/bin/env bash
set -euo pipefail

cd -- "$(dirname -- "${BASH_SOURCE[0]}")"
extensions_dir="${XDG_DATA_HOME:-$HOME/.local/share}/gnome-shell/extensions"

if ! gsettings list-schemas | grep -Fx 'org.gnome.shell.extensions.dash-to-dock' >/dev/null; then
    echo 'Ubuntu Dock must be installed.' >&2
    exit 1
fi

for extension in dock-hover-scale@local clock-on-right@local; do
    install -Dm644 "extensions/$extension/extension.js" "$extensions_dir/$extension/extension.js"
    install -Dm644 "extensions/$extension/metadata.json" "$extensions_dir/$extension/metadata.json"
done

dconf load /org/gnome/shell/extensions/dash-to-dock/ < dock.conf
echo 'Log out and back in, then enable the extensions as described in README.md.'
