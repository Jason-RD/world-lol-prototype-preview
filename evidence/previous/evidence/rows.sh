#!/bin/bash
set -eu
mkdir -p evidence/checks
for w in 390 1440; do (for t in light dark;do python3 evidence/replay-openings.py $w $t >evidence/checks/rows-$w-$t.log 2>&1 || { tail -c620 evidence/checks/rows-$w-$t.log; exit 1; };done) & done;wait
python3 evidence/replay-openings.py combine
cp evidence/opening-rows.csv .
