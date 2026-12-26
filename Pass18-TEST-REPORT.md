# world.lol · Pass 18 test report

**Scope** — local Demo candidate from the Pass 17 master. No preview deployment or transactions. Both attached lane archives were available. Baseline checksums matched for 3,808 master files, 118 holder package files and 2,685 desk files. The archive includes the original check.py. Its READY verdict covers design package structure and manifest integrity only.

## Wallet switching

Playwright tapped the real picker. The run covered four repetitions × 16 wallets × two phone heights (390×664 and 390×844) × light and dark in offline Chromium with reduced motion. Each set used a new page. The legacy metric starts at the captured click and stops after selection, picker dismissal, the updated Popular heading and a forced opening-control layout read. It excludes picker open time and physical display latency.

| Measurement in milliseconds | Under 50 | Min | Mean | Median | p90 | p95 | p99 | Worst |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Selection commit | 256/256 | 12.9 | 18.25 | 16.5 | 23.7 | 27.7 | 34.2 | 48.0 |
| Next animation callback | 254/256 | 15.7 | 21.79 | 20.1 | 27.3 | 31.5 | 42.7 | 55.0 |
| Popular rail with all twelve chart windows and layout read | 252/256 | 20.6 | 27.78 | 26.1 | 34.9 | 39.8 | 60.5 | 67.9 |

**Result** — the comparable Pass 17 switch gate passed. The stricter full-rail metric missed four times. These are renderer timings on this host. Neither callback timestamps nor layout reads measure a physical screen refresh.

| Phone | Commit count | p50 | p95 | Maximum |
|---|---:|---:|---:|---:|
| 390×664 light | 64 | 16.5 | 28.6 | 34.9 |
| 390×664 dark | 64 | 16.5 | 27.7 | 48.0 |
| 390×844 light | 64 | 16.7 | 24.9 | 34.1 |
| 390×844 dark | 64 | 16.2 | 25.8 | 34.2 |

The supplied Pass 17 baseline had 246/256 under 50 ms and a 212.9 ms maximum. The first integrated measurement in evidence/18/before had 254/256 and a 62.9 ms maximum. The next code change moved plan construction for unpinned rows out of the critical path and batched offscreen chart hydration into one callback. The visible cards and offscreen links and buttons commit immediately. The next draw restores the full custom order. The test checks row identity, zero horizontal offset, 12 picks, 12 chart windows and zero pending cards. See evidence/18/timing.csv for each tap, distribution.csv for nearest-rank percentiles and evidence/checks/timing for raw logs. Tests of a deliberately swiped rail are separate from the timing tests.

## Home budget

| Path | Bytes | Margin to 170,000 |
|---|---:|---:|
| HTTP clean guest, all 14 compressed response bodies including fonts and images | 162,029 | 7,971 |
| HTTP browser resource transfer estimate including headers | 166,229 | 3,771 |
| Folder phone and desktop wrappers, gzip level 6 sum of startup HTML, CSS, JS and data | 164,920 | 5,080 |
| Direct store/index.html with the same code budget | 161,996 | 8,004 |

All six cold HTTP runs agreed in 390×664, 393×852 and 1440×900, both themes. The HTTP guest begins with four shelves. Interaction starts the full store. Images, charts, filters and later shelves remain available. The wrapper budget excludes separately loaded images and fonts. The different methods must be evaluated separately. See evidence/lane6/home-*.json and evidence/checks/initial-bytes.json.

## Checks executed

| Suite | Passed | Evidence in evidence/18 |
|---|---:|---|
| Store integration, 15 groups per viewport and theme | 60/60 | test-*.log and four JSON reports |
| Pass 16 protections, A119–135 paired at phone and desktop per theme | 34/34 | legacy16-light.log and legacy16-dark.log |
| Pinned shelves after switching each of 16 wallets in the four configurations | 64/64 | pins.log |
| LIT, ENA, SHIB through the checkout bill | 4/4 | basket.log |
| Embedded desk | 32/32 | desk-results.json, merged-desk.log |
| Standalone desk | 25/25 | desk-standalone-results.json, perps.log |
| Intelligence | 61/61 | intelligence.log |
| Standalone holder explorer | 2/2 viewport runs | holder-browser.json |
| Standalone kit and embeddable controls | 2/2 viewport runs | kit-browser.log |
| Core and host | 109/109 and 15/15 | modules.tap and host.tap |
| Perps unit and integration | 54/54 and 16/16 | perps.log |
| Holders and intelligence units | 18/18 and 23/23 | holders.log and intelligence.log |

**235 unit and integration tests passed.** Browser groups, running samples and individual assertions have different units, so they are listed separately. D55 screened seven featured records, 29 linked excerpts and 45 additional profiles. The desk suite ran against the integrated Demo before the final phone-only redraw optimization. The storefront, pack, shared kit and A119–135 checks ran again after that optimization. The historical 205-check sweep was interrupted by Chromium target crashes. Incomplete viewport groups are not counted as passes. See Pass18-OPEN-ITEMS.md.

## What those checks establish

- 390×664 and 1440×900, light and dark. For each configuration the renderer evaluated 98 category/timeframe combinations across 23 categories, all with at least 20 rows. Actual control tests included meme intervals, three display modes, sorting and reordering. Programmatic renderer checks are distinct from manual navigation through every combination.
- The 13 backfills were opened and checked against their link and date. Source details are in prod-kit/holder-maps/data/backfill-13.csv. The app retains 13 older distributions alongside the 65 Lane 5 maps, including the entire fixed Top 50. 1,490 ranked balances cover 1,260 network-address profiles. Rendering checks covered every profile. Selected tap paths exercised navigation, wallet context, board, ONDO filter, proof and Back.
- Replaying the evidence yielded 307 directed pairs across 295 distinct transaction references. Of these, 33 run directly between ranked endpoints, 44 connect a common sender to actual recipients and 230 record other transfers to or from an external endpoint. None represents a common-owner inference. See prod-kit/holder-maps/DATA.md and data/edge-register.csv under that directory.
- Basket tests checked real pointer hits, 32 px assets, repeated-add protection and the LIT $50, ENA $25 and SHIB $25 order. The Demo checkout showed $100.72 and four signatures. CAP and SENT were absent. Both ineligible Solana profiles explained the third leg.
- The dedicated tests cover personalized first-card alignment, 433 catalog pulse checks, the $7,640 VOL ceiling on the dated size, guest amounts, clean coin copy, neutral BTC, ETH, SOL and HYPE market copy, lack of Perp Token social panels, six NAV displays, shelf order and practice trading. The spot order box remains separate from Ensemble.
