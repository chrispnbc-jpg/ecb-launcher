#!/bin/bash
# Puts the new eastcoastbazaar.ca live, keeping the old site whole. Run on the web server as root:
#   bash publish.sh ecb-site-2026-12-23.tgz
set -euo pipefail
PKG=$(readlink -f "$1"); BASE=${BASE:-/srv/ecb-site}; CUR=$BASE/current; STAMP=$(date +%Y%m%d-%H%M%S)
[ -e "$CUR" ] || { echo "No $CUR here. Set BASE to the site folder and run again."; exit 1; }
[ "$(df --output=avail -m "$BASE" | tail -1)" -gt 400 ] || { echo "Less than 400 MB free. Stopping."; exit 1; }
mkdir -p "$BASE/releases"; NEW=$BASE/releases/$STAMP
OLD=$(readlink -f "$CUR")
cp -a "$OLD" "$NEW"                       # start from a full copy: every old file, /play and pictures stay
tar -xzf "$PKG" -C "$NEW" --no-same-owner # the new pages go over it
chown -R --reference="$OLD" "$NEW"
for f in index.html fr/index.html pages/games.html pages/testers.html pages/contact.html app-ads.txt robots.txt sitemap.xml; do [ -s "$NEW/$f" ] || { echo "Missing $f. Nothing was changed."; exit 1; }; done
if [ -L "$CUR" ]; then echo "$OLD" > "$BASE/previous-site.txt"; else mv "$CUR" "$BASE/releases/before-$STAMP"; echo "$BASE/releases/before-$STAMP" > "$BASE/previous-site.txt"; fi
ln -sfn "$NEW" "$BASE/.next"; mv -T "$BASE/.next" "$CUR"
echo "Live: $NEW"; echo "Old site kept in: $(cat "$BASE/previous-site.txt")"; echo "Way back: bash rollback.sh"
