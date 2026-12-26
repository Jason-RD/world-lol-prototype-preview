#!/bin/bash
set -u
mkdir -p evidence/checks/timing
for round in 1 2 3 4;do
 for h in 844 664;do
  for t in light dark;do
   f=evidence/checks/timing/r$round-$h-$t
   CHROME_BIN=${CHROME_BIN:-/tmp/chromium} MASTER=1 HEIGHT=$h THEME=$t node evidence/switch.cjs >$f.jsonl 2>$f.err
   echo "$f status=$?"; cut -d, -f2 $f.jsonl|xargs
  done
 done
done
