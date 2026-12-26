#!/usr/bin/env bash
# One measured sequence per fresh browser. Retain every completed sequence, even on a slow frame.
set -eu
export CHROME_BIN=${CHROME_BIN:-/tmp/chromium}
mkdir -p evidence/checks/timing evidence/19/incomplete
for round in 1 2 3 4;do
 for h in 844 664;do
  for t in light dark;do
   key=r$round-$h-$t
   f=evidence/checks/timing/$key
   for retry in 0 1 2 3;do
    r=0;MASTER=1 HEIGHT=$h THEME=$t node evidence/switch.cjs >$f.jsonl 2>$f.err || r=$?
    n=$(wc -l <"$f.jsonl")
    echo "$key status=$r samples=$n"
    if [ "$n" -eq 16 ];then break;fi
    cp "$f.jsonl" "evidence/19/incomplete/$key-$retry.jsonl";cp "$f.err" "evidence/19/incomplete/$key-$retry.err"
   done
  done
 done
done
python3 evidence/19/summarize.py
