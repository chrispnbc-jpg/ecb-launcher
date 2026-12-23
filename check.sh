#!/bin/bash
# After publishing: bash check.sh   (reads pages only, sends nothing)
S=${1:-https://eastcoastbazaar.ca}; bad=0
while read -r want path; do got=$(curl -s -o /dev/null -w '%{http_code}' "$S$path"); [ "$got" = "$want" ] || { echo "BAD $path is $got, expected $want"; bad=1; }; done < "$(dirname "$0")/urls.txt"
[ $bad = 0 ] && echo "All addresses answer as expected."
