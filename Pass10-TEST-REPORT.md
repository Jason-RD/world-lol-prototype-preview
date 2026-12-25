# world.lol · Round 4 Pass 10 candidate

**98/98 automated results in light and 98/98 in dark. Both processes exited 0. Physical sign-off is outstanding.** The agreed brief has 70 inherited checks, 27 new browser checks and one manual check. That gives 97 verified requirements and a passing emulated proxy for the last one. Check 28 still needs a human using both an iPhone and an Android phone. See [the procedure](evidence/device-check-28.md).

All orders, wallets, prices used for execution, signatures, funding routes and deliveries are Demo. No real transaction, account connection or production deployment took place.

## Acceptance runs

| Chromium run | Pass 9 | Pass 10 A1–A27 | A28-E | Output | Exit |
|---|---|---|---|---|---|
| [Light](evidence/checks/accept-light.log) · both widths | 70 | 27 | Pass | 98 of 98 checks passed | 0 |
| [Dark](evidence/checks/accept-dark.log) · both widths | 70 | 27 | Pass | 98 of 98 checks passed | 0 |

The runner aggregates 37 phone and 33 desktop checks per theme. The 28 extensions group the cross-screen results. This is two complete runs spanning four viewport/theme combinations. Logs contain the printed chart bounds and merchandising tables. Reproduce with `bash evidence/accept-both.sh` after [setup](README.md). The script uses a local HTTP server and an injected browser color scheme for dark. Additional file-based replays exercise the extracted site without a network connection.

Two inherited expectations follow the updated data. The five-minute endpoint check finds the activity strip, since isolated observations no longer get a connecting price line. Active Holder’s marks moved by 180 × ($0.70 − $0.62) + 12 × ($6.80 − $7.43) = $6.84. The wallet delta consequently changes from $230.84 (+4.3%) to $237.68 (+4.4%). Both scripts are included to make those differences reviewable.

## Storefront

| Viewport | Latest first chart on the 24 storefront pages | Perps | Perp Tokens |
|---|---:|---:|---:|
| 390 × 844 · both themes | 271 px | 243 px | 263 px |
| 1440 × 900 · both themes | 204 px | 193 px | 192 px |

- [Opening rows](opening-rows.csv) covers 116 default slots per combination, including repeats across aisles. The four replays exercised 444 buyable slots and 20 view-only stock slots. Page, rank, identity, chain, quote eligibility and displayed values are recorded. Opening order stays consistent across Chart Tiles, Full Data Table and Mini-Block Rows.
- The home card checks found zero warning chips. A21–A25 cover positive cues, the three-cue limit, subtitles, GRIFFAIN’s 7D fallback and the 14 sparse histories. No fabricated lines fill missing history.
- No `ptok-nav.json` was present. A15 checks the labeled BTC reference fallback. The Dec 23 reference and the Dec 25 Perp Token marks have separate labels. A16–A20 cover exposure names, confirmation by token, held-BTC thresholds, region suppression and three read-only products.
- [202 screenshots](screenshots/index.html) cover light and dark at both sizes. [Build measurements](evidence/build.log) show 61.7 KB of first-load compressed script and 163.1 KB including initial data, markup and styles under the existing build measurement. The deferred shop module measures 6.4 KB compressed.

## Checkout and receipts

Across four display combinations the regular run completed 13 scenarios each, with 52 practice orders, 112 settled legs and 76 simulated signatures. The expanded replay completed 16 scenarios each, with 64 orders, 124 settled legs and 88 signatures. The latter accelerated post-signature demo timers. The two sweeps overlap. They total **116 simulated orders, 236 completed legs and 164 simulated signatures**.

Those paths include all three Home packs, an aisle pack, pack editing and completion, the contextual iVOL and companion offers, held-BTC VOL, SOL’s paired token, direct products, both **Make it $100** entry points and a typed basket. Together they exercise all six active Perp Tokens through settlement. Separate tests cover merge, undo, rejection without a partial cart change, first confirmation and repeat add, restricted mode, a single cart suggestion and none in checkout. A separate replay covers a Perp Token instant order alongside a saved Turtle or Fox order.

| Funded Buyer example | Displayed bill | Estimated LOL |
|---|---:|---:|
| SOL $100, ETH $25, WIF $25 | $153.75 | 56.25 |
| Solana starter | $100.28 | 25 |
| AI trio | $100.71 | 25 |
| Meme trio | $101.03 | 100 |
| ENA $25 | $28.23 | 6.25 |
| ENA reset to $100 from either surface | $103.46 | 25 |
| VOL add-on alone, $100 | $100.92 | 0 |

The store fee is 0.25% on standard spot lines and 1% on memes. One fee cent earns one LOL. Preserve fractional cents through the calculation and round the displayed USD total. The typed basket earns 25 + 6.25 + 25 = 56.25 LOL. Its internal total is $153.7525. Perp Token lines have zero store fee and earn zero LOL under this brief. Funding and issuer costs remain separate. For ENA, the fixed network component is $2.81 and the bridge changes from $0.36 to $0.40. The prompt quotes only the fixed component. The AI pack also varies with funding.

See [normal traces](evidence/checks/purchases-390-light.json), [expanded traces](evidence/checks/purchases-post-1440-dark.json) and the other [per-configuration logs](evidence/checks/). The final regression followed a drawer quote fix. [Supplemental checks](evidence/checks/supplement.json) exercised iBEAR, checkout, region switching and five-minute endpoints in all four configurations. [Offline smoke](evidence/checks/offline-smoke.json) covers keyboard access to funding.

## Reproducibility and limits

- [Patch replay](evidence/patch-replay.txt) from the clean Pass 9 archive matched 140 source files and reproduced 1,372 built files byte for byte. [The patch](patches/01-pass10.patch) covers source changes. Tests and the gallery ship separately inside this archive.
- [Touch event results](evidence/checks/interaction-pass10.json) record browser events in emulated phone profiles. They cover press, selection, release and swipe cancellation. Native Safari callouts and Android menus remain unverified.
- [Open items](Pass10-OPEN-ITEMS.md) distinguish the hardware check, data fallback, production safety gates and commercial approvals. See [interaction coverage](ACTIONS-CHECKLIST.md) for limits of the browser run.
