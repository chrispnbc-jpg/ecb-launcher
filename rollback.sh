#!/bin/bash
# Puts the previous eastcoastbazaar.ca back. Run on the web server as root: bash rollback.sh
set -euo pipefail
BASE=${BASE:-/srv/ecb-site}; OLD=$(cat "$BASE/previous-site.txt"); [ -s "$OLD/index.html" ] || { echo "$OLD has no site in it"; exit 1; }
NOW=$(readlink -f "$BASE/current"); ln -sfn "$OLD" "$BASE/.next"; mv -T "$BASE/.next" "$BASE/current"; echo "$NOW" > "$BASE/previous-site.txt"
echo "Back on: $OLD (run again to switch forward)"
