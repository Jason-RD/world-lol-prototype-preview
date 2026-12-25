#!/bin/bash
set -e
for w in 390 1440;do (for t in light dark;do python3 -u evidence/purchases.py $w $t >evidence/checks/pay-$w-$t.log 2>&1 || exit 1;done) & done;wait
