#!/bin/bash
# Puts the browser games live at eastcoastbazaar.ca/play. Usage: bash play-install.sh ecb-play.tgz play.caddy
# Adds one folder and one block of web settings. If a check fails, the settings go back by themselves.
set -euo pipefail
T=$(readlink -f "$1"); B=$(readlink -f "$2"); C=/etc/caddy/ecb-site.caddy; S=$(date +%Y%m%d-%H%M%S); CUR=$(readlink -f /srv/ecb-site/current)
rm -rf "$CUR/.play-new"; mkdir "$CUR/.play-new"; tar xzf "$T" -C "$CUR/.play-new" --no-same-owner; [ -s "$CUR/.play-new/play/index.html" ]
chown -R --reference="$CUR/index.html" "$CUR/.play-new"; [ -e "$CUR/play" ] && mv "$CUR/play" "/root/newsite/play-old-$S"; mv "$CUR/.play-new/play" "$CUR/play"; rmdir "$CUR/.play-new"
cp "$C" "$C.bak-$S"
if ! grep -q 'handle /play/\*' "$C"; then
  awk -v f="$B" '{print} /^\troute \{/ && !d {while((getline l < f)>0) print "\t\t" l; d=1}' "$C.bak-$S" > /tmp/ecb-site.new; grep -q 'handle /play/\*' /tmp/ecb-site.new; cat /tmp/ecb-site.new > "$C"
fi
back(){ cp "$C.bak-$S" "$C"; systemctl reload caddy; echo "FAILED: $1. The old settings are back."; exit 1; }
caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile >/tmp/cv.txt 2>&1 || { tail -5 /tmp/cv.txt; back "settings not valid"; }
systemctl reload caddy; sleep 2
for u in / /fr /pages/games /go/meshy /play/ /play/cribbage/ /play/sudoku/; do c=$(curl -s -o /dev/null -w '%{http_code}' "https://eastcoastbazaar.ca$u"); echo "$c $u"; case "$u" in /go/*) [ "$c" = 302 ] || back "$u gives $c";; *) [ "$c" = 200 ] || back "$u gives $c";; esac; done
echo PLAY-LIVE-OK
