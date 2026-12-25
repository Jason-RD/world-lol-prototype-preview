#!/bin/bash
set -eu
export REPLAY=post-
for w in 390 1440;do for t in light dark;do (
 python3 -u evidence/purchases.py "$w" "$t" iVOL CoinPair VOL "Solana starter" "AI trio" "Meme trio" Cart100 Buy100 Counterpart Complete Edit Aisle Typed token-BULL token-iBULL token-BEAR >evidence/checks/replay-$w-$t.log 2>&1
) & done;done
wait
