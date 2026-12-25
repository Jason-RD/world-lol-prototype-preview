# Pass 15 · Verification

**Offline candidate · Dec 25, 2026.** This review covers the working prototype and its portable frontend. Real trading, real wallet authentication, live venue quotes and actual prizes were disabled. No production service was changed.

## Browser matrix

| Theme | Phone | Paired desktop | Inherited | Additional | Passed | Exit |
|---|---|---|---:|---:|---|---:|
| Light | 390×664 | 1440×900 | 164 | 24 | [188/188](evidence/checks/matrix/light-664-desktop.log) | 0 |
| Dark | 390×664 | 1440×900 | 164 | 24 | [188/188](evidence/checks/matrix/dark-664-desktop.log) | 0 |
| Light | 390×844 | 1440×900 | 164 | 24 | [188/188](evidence/checks/matrix/light-844-desktop.log) | 0 |
| Dark | 390×844 | 1440×900 | 164 | 24 | [188/188](evidence/checks/matrix/dark-844-desktop.log) | 0 |

Four paired executions cover six distinct viewport/theme combinations. Desktop runs twice per theme. **188 distinct checks** includes the 70 original results plus A1–A118. The raw logs contain the assertions and measured values. The [gallery](screenshots/index.html) holds 364 PNG files. File dimensions and gallery coverage were checked for every capture. Visual review was selective. The gallery labels the immediate post-rejection board separately from the clean board.

**During development** a separate leaderboard navigation row moved the first Perps chart to y=309 on phone and y=267 on desktop. Moving the link into the existing header restored y=235 and y=193. Home starts at y=258 and y=204. One earlier Chromium process crashed during concurrent testing. The matrix was rerun with staggered starts. A first-screen audit also identified double-counted ETH in the holder badge. The complete suite was rerun after the distinct-asset correction.

## Browser checks added in Pass 15

| IDs | Verified behavior |
|---|---|
| A95–97 | All 15 connected identities visible above the fold, including the holder’s 18 unique assets. Fixed Market → Popular → Perp Tokens → Buy 3 as a pack prefix for 16 personas. A saved override cannot move or hide the fixed positions. |
| A98 | Fixed seed, 100,000 paired visitors, exact static baseline, strict improvement in all three modeled rates for that seed. |
| A99–101 | Rendered the Pulse section for 732 assets per surface, verified 549 known and 183 missing shares, separated missing map/flows, visited all nine packet profiles and decoded their images. |
| A102–103 | The $100 portfolio copy offers an explicit $19 alternative, verifies the Ethereum leg and rechecks on click. A changed cart with $5 already in CAP prevents a stale add. |
| A104–107 | Demo tier labels, three profile deep links, pressure bars recomputed from snapshot dollars and stock view-only enforcement. |
| A108–112 | Leverage control, position value, liquidation, stake percentage, TP/SL, one-tap Long, Close, Short, three counted fills, current paper wallet and stale-price guard. |
| A113–118 | Fair launch and split copy, referral volumes, era crossing, invalid input, Reset, restricted mode and runtime errors. |

**Regression changes**. The 70 original tests remain. A5 and A51 now enforce the new pinned positions instead of the old Keep shopping / persona placement. A72 still settles three lines through the signature map and receipt, now using CAP $8, SENT $6 and LIT $5 instead of $43, $32 and $25. The larger pack fails the new 10× check. The resized demo receipt uses four simulated signatures, a 4.75 LOL estimate and a total of $19.3275 before display rounding. A70–71 still exercise pack visibility and individual add. The old suite and the previous A51/A72 source are retained for comparison. Use pass15-acceptance.js for this candidate.

## Performance and independent coverage

| 390×844 | Switches | Median click to layout | Slowest click to layout | Slowest next animation callback |
|---|---:|---:|---:|---:|
| [Light](evidence/checks/switch-light.jsonl) | 16 | 28.50 ms | 42.2 ms | 43.4 ms |
| [Dark](evidence/checks/switch-dark.jsonl) | 16 | 28.20 ms | 43.1 ms | 44.3 ms |

The isolated Playwright harness taps the actual Demo picker, starts at capture of the selection click, then requires the switched identity, closed dialog, retained Popular node, twelve picks and a forced layout read. The next animation callback is separate. Measurements exclude operating system touch delay, display scanout and lazy hydration. These are Chromium phone viewports on the test host, not measurements from Jason’s iPhone.

- [First load](evidence/checks/initial-bytes.json) totals **168,920 bytes** for each Home entry, 1,080 below 170,000. Standalone store/index.html is 165,573 bytes. The inherited calculation independently compresses HTML, referenced JS, initial data and styles at gzip level 6. Images, fonts, optional review tools and later scripts/data have their own transfer cost.
- [First-screen audit](evidence/checks/first-screen.csv) checked actual DOM lead products against the benchmark across 32 small-phone visits. The fixed header occupied 102 of 664 px (15.36%). All six active Perp Tokens led at least one persona. The 16 lead pack sequences were distinct.
- [Row sweep](evidence/checks/row-sweep.csv) exercised 25 pages × 4 windows × 2 surfaces with at least 20 rows, first and last hydrated and zero horizontal overflow.
- [Rebuild check](evidence/checks/patch-build.log) applied the source delta to a fresh copy of Pass 14 and produced an identical store tree.
- [Module tests](evidence/checks/prod-kit.tap) passed 42/42. [Portable browser tests](evidence/checks/kit-browser.log) confirmed a 614-file runtime match, standalone navigation, embeddable trading controls, stale quote rejection and independent calculator operation.
- [Benchmark](ai-formula/SIM-100K-REPORT.md) recovered Perp Token exposure. The primary personalized run produced 0.21192 fills per visitor, 2.556% Ensemble conversion and 4.660% pack attach, from 0.19418, 2.527% and 3.564%. For 40 follow-up seeds, fills and attach improved in 40 runs and Ensemble in 19. The mean Ensemble difference was −1.18 per 100,000 simulated visitors. The model draws preference uniformly. A true content-matching effect needs a controlled trial.

## Reproduce

Check SHA256SUMS.txt first. Run from a fresh extraction. The recorded environment used Node 24, Playwright 1.63 and Chromium. CHROME_BIN may point to a compatible installed browser. Do not run the timing test under competing browser load.

~~~sh
sha256sum --quiet -c SHA256SUMS.txt
(cd source && npm install && npx playwright install chromium && npm run build)
node evidence/initial-bytes.cjs
node evidence/collect-exposures.cjs
node ai-formula/sim-100k.mjs
THEME=light node evidence/switch.cjs >evidence/checks/switch-light.jsonl
THEME=dark node evidence/switch.cjs >evidence/checks/switch-dark.jsonl
CAPTURE=1 node pass15-acceptance.js
node evidence/first-screen.cjs
node evidence/row-sweep.cjs
node evidence/gallery15.cjs
(cd prod-kit && node --test)
node evidence/kit-browser.cjs
~~~

Use THEME=dark HEIGHT=664 for a single pair. Physical iOS/Android sign-off, original V1 spec review and live staging are separate gates. See [open items](Pass15-OPEN-ITEMS.md).
