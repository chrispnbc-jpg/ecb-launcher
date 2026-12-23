#!/bin/bash
# After publishing: bash check-play.sh        (reads pages only, sends nothing)
S=${1:-https://eastcoastbazaar.ca}; bad=0
say(){ echo "BAD  $*"; bad=1; }
for g in "" solitaire spider freecell cribbage wordsearch backgammon checkers dailyword sudoku; do
  for p in "/play/$g" "/play/$g?from=pc"; do c=$(curl -s -o /dev/null -w '%{http_code}' "$S$p"); [ "$c" = 200 ] || say "$p answers $c"; done
done
html=$(curl -s "$S/play/checkers")
wasm=$(grep -oE '/play/assets/engine-[0-9a-f]+/godot\.wasm' <<<"$html" | head -1); pck=$(grep -oE '/play/assets/checkers-[0-9a-f]+/main\.pck' <<<"$html" | head -1)
[ -n "$wasm" ] && [ -n "$pck" ] || say "the Checkers page doesn't name its files"
h=$(curl -sI -H 'Accept-Encoding: br' "$S$wasm" | tr -d '\r')
grep -qi '^content-type: application/wasm' <<<"$h" || say "engine isn't sent as application/wasm (slower start)"
grep -qi '^content-encoding: br' <<<"$h" || say "engine isn't sent compressed: is the play block in the Caddyfile?"
grep -qi '^cache-control:.*immutable' <<<"$h" || say "engine has no long caching: is the play block in the Caddyfile?"
curl -sfo /dev/null "$S$pck" || say "game file missing"
echo "engine download: $(grep -i '^content-length' <<<"$h" | cut -d' ' -f2) bytes"
[ $bad = 0 ] && echo "All play pages answer as expected."
