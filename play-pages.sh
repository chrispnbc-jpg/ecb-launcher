#!/bin/bash
# Swaps only the play PAGES (no game files). Usage: bash play-pages.sh play-pages.tgz. Keeps the old ones; puts them back if a check fails.
set -euo pipefail
T=$(readlink -f "$1"); CUR=$(readlink -f /srv/ecb-site/current)/play; S=$(date +%Y%m%d-%H%M%S); N=$(mktemp -d)
[ -s "$CUR/index.html" ]; tar xzf "$T" -C "$N" --no-same-owner; [ "$(find "$N/play" -type f ! -name 'index.html*' | wc -l)" = 0 ]
miss=0; for a in $(grep -rhoE '/play/assets/[A-Za-z0-9._/-]+\.[a-z0-9]+' "$N/play" --include=index.html | sort -u); do [ -e "$CUR/${a#/play/}" ] || { echo "missing $a"; miss=1; }; done
[ $miss = 0 ] || { echo "Nothing changed."; exit 1; }
(cd "$CUR" && tar czf "/root/newsite/play-pages-before-$S.tgz" $(find . -name 'index.html*'))
chown -R --reference="$CUR/index.html" "$N/play"; cp -a "$N/play/." "$CUR/"
bash /root/newsite/check-play.sh | tee /tmp/cp.txt; grep -q 'All play pages answer' /tmp/cp.txt || { tar xzf "/root/newsite/play-pages-before-$S.tgz" -C "$CUR"; echo "Put the old pages back."; exit 1; }
echo PAGES-LIVE-OK
