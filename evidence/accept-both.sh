#!/usr/bin/env bash
# Run from the unpacked candidate root with Playwright + Chromium installed in source.
set -eu
export NODE_PATH="$PWD/source/node_modules"
mkdir -p evidence/checks
python3 -m http.server 8765 --bind 127.0.0.1 >/dev/null 2>&1 & server=$!
trap 'kill "$server" 2>/dev/null || true' EXIT
sleep .5
kill -0 "$server"
for theme in light dark; do (
 if [ "$theme" = dark ];then export NODE_OPTIONS="--require=$PWD/evidence/dark-context.cjs";fi
 log=evidence/checks/accept-$theme.log
 code=0
 P10_CAPTURE=1 node pass10-acceptance.js http://127.0.0.1:8765 >"$log" 2>&1 || code=$?
 echo "$code" >"$log.exit"
 echo "$theme exit $code"
 tail -n 2 "$log"
 [ "$code" = 0 ] && grep -q '^98 of 98 checks passed$' "$log" || exit 1
) & if [ "$theme" = light ];then light=$!;else dark=$!;fi;done
rc=0
wait "$light" || rc=1
wait "$dark" || rc=1
exit "$rc"
