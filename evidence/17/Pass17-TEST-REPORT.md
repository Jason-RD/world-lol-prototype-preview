# world.lol · Pass 17 verification

**Candidate only.** All exchange, wallet, fee, order and leaderboard interactions are Demo. No release was deployed. The browser matrix used Playwright Chromium. Browser observations, automated assertions and nested service tests have different scopes. Counts below are kept separate.

## Storefront

| Run | Result | Evidence |
|---|---:|---|
| 390×664 + 1440×900 light | 205/205 | evidence/checks/cert/light-664-desktop.log |
| 390×664 + 1440×900 dark | 205/205 | evidence/checks/cert/dark-664-desktop.log |
| 390×844 + 1440×900 light | 205/205 | evidence/checks/cert/light-844-desktop.log |
| 390×844 + 1440×900 dark | 205/205 | evidence/checks/cert/dark-844-desktop.log |
| Independent merge checks | 52/52 | pass17-merge.cjs and evidence/17/merge.log, 13 groups per requested surface |
| Independent basket walkthrough | 4/4 | evidence/17/basket.cjs and basket.log |
| Actual detail routes | 433/433 | evidence/checks/catalog-pages.csv |
| First and last discovery row hydrated | 424/424 | evidence/checks/row-sweep.csv |
| Short phone above-fold checks | 32/32 | evidence/checks/first-screen.csv |

The 820 entries in assertions.csv represent 205 checks repeated over four pairs. The desktop is repeated. Each includes the 143-test regression scope with the decisions in LEGACY-14.md. A78 reads a saved timing file. The performance table below is the independent source of truth for this artifact. The master runner originally used the inherited reference for that one assertion. Those reference files are replaced with this candidate’s measured 844 runs. Earlier job interruptions included one Chromium target crash under concurrent load. Its entire pair ran again. The perps module was rebuilt and tested after correcting a canvas opacity bug. The 844 regression runs overlapped the editorial cleanup and wallet quote refinement. The independent four-surface merge and basket sweeps cover the shipped versions.

- A5, A51, A119–121 and RAIL log lines check shelf order and first-card position after scrolling to the far edge, all 16 wallets, confirmation text and reason gating. VOL suggests $6,235 in the BTC fixture and $7,640 at the upper bound. Existing cart amount and room reduce available size. The ceiling rounds 10% of the supplied size down to $10 increments.
- A72 and A129–130 check liquidity selection and idempotence. The basket replays found $50 LIT, $25 ENA, $25 SHIB and $100.72 with costs, four simulated prompts and 43.75 LOL. The 40 separate quick-add tests on wallet grids deliberately include individual assets. CAP and SENT never enter the copied pack.
- 433 eligible assets have scoped counts. 412 have top-ten concentration. The real-route sweep found no empty panels. 51 have spot stories including the six existing profiles and 45 additional ones. Six spot pages carry the 29 source permalinks. Perp Token pages have no social feed. All six display dated observations. Charts can show measured change. Editorial copy is screened separately.
- 37 ranked maps include 389 address observations across 331 chain-specific accounts. The sample leaderboard retains 173 observations on six chains. ENA and ONDO alone have transaction evidence, 19 recorded pairs total. No entity links inferred. See DATA-SOURCES.csv and inputs/17.
- 23 spot categories each had 36–45 measured rows. Perp Tokens had 20 historical NAV rows. The rendered sweep covered Home, all these destinations, four base periods, and the three extra meme periods on each of two meme aisles across four surfaces. A separate mode test exercises numerical sorting, mini blocks, chart tiles and reordering.
- Initial scripts, styles, entry HTML and initial data at gzip level 6 totaled **169,593 bytes** for each wrapper and **166,246 bytes** for the direct entry. Budget 170,000. The measurement excludes media, fonts, and deferred chunks. See evidence/checks/initial-bytes.json.

## Wallet-switch timing

Tap-generated click dispatch through updated wallet identity, menu closure, text and forced layout on the same Popular node. This excludes the time to open the picker and is not a physical display measurement. The last column times the next animation-frame callback. One cycle per CPU condition, size and theme. Loaded cycles shared this host with verification and builds. Solo cycles ran after the other browser jobs. Both used CPU affinity 4–8. The unrestricted replication used the default host affinity (0–8). The master replication used the same affinity with the actual acceptance browser launch options (GPU off and V8 heap limit 384 MB). It supplies the paired 844 reference files for A78. Percentiles use nearest rank, median is the middle pair average. All times in milliseconds.

| Cycle | n | Under 50 | Median | p95 | Max | Next frame p95 |
|---|---:|---:|---:|---:|---:|---:|
| loaded-664-dark | 16 | 14 | 31.0 | 58.7 | 58.7 | 63.6 |
| loaded-664-light | 16 | 16 | 34.1 | 46.9 | 46.9 | 48.2 |
| loaded-844-dark | 16 | 13 | 36.25 | 74.3 | 74.3 | 78.2 |
| loaded-844-light | 16 | 16 | 33.2 | 45.6 | 45.6 | 47.5 |
| loaded combined | 64 | 59 | 33.0 | 57.1 | 74.3 | 62.1 |
| solo-664-dark | 16 | 16 | 23.5 | 47.5 | 47.5 | 48.9 |
| solo-664-light | 16 | 15 | 24.9 | 75.7 | 75.7 | 77.8 |
| solo-844-dark | 16 | 16 | 26.15 | 41.3 | 41.3 | 42.5 |
| solo-844-light | 16 | 15 | 27.1 | 68.9 | 68.9 | 70.6 |
| solo combined | 64 | 62 | 25.8 | 41.3 | 75.7 | 42.5 |
| unrestricted-664-dark | 16 | 16 | 24.25 | 38.5 | 38.5 | 40.3 |
| unrestricted-664-light | 16 | 16 | 24.85 | 46.8 | 46.8 | 48.7 |
| unrestricted-844-dark | 16 | 14 | 29.0 | 76 | 76 | 77.2 |
| unrestricted-844-light | 16 | 16 | 27.9 | 47.3 | 47.3 | 49 |
| unrestricted combined | 64 | 62 | 26.75 | 46.8 | 76 | 48.7 |
| master-664-dark | 16 | 15 | 24.2 | 212.9 | 212.9 | 215.2 |
| master-664-light | 16 | 16 | 23.3 | 34 | 34 | 35.5 |
| master-844-dark | 16 | 16 | 27.7 | 37.6 | 37.6 | 39.2 |
| master-844-light | 16 | 16 | 27.3 | 40 | 40 | 40.9 |
| master combined | 64 | 63 | 25.6 | 34 | 212.9 | 35.5 |

**Overall, 246 of 256 switches were under 50 ms.** Median 27.40 ms, p95 47.3 ms, max 212.9 ms. The slowest switch was dry_powder_whale in dark mode on the 390×664 master run. A78 is specifically a saved 390×844 gate. Both current master 844 samples passed that gate, but a universal under-50 bound did not pass.

All samples, including slow ones, remain in evidence/checks/timing. Any switch at or over 50 fails the strict timing probe. The separate Lane 4 baseline replay measured its own older application and is recorded in LEGACY-14.md.

## Engineering tests

| Scope | Passed | Proof |
|---|---:|---|
| Store modules, formula, quote and receipt math, policy, address projection | 95/95 | evidence/checks/prod-kit.tap |
| Host rules, adapters, React rendering, D55 CLI and Order Box | 15/15 | evidence/17/host.tap |
| Standalone Perps, unit / integration / browser | 51/51 + 14/14 + 25/25 | evidence/17/shipped-perps.log |
| Standalone Intelligence, unit / browser | 23/23 + 61/61 | evidence/17/shipped-intelligence.log |
| Next production build, 98 API windows and two checkout widths | passed | evidence/17/next.log |
| Byte-equivalent standalone kit, embeds, teardown and calculators | passed | evidence/checks/kit-browser.log |
| D55 featured records, linked excerpts and added profiles | passed | evidence/checks/d55.log |

The isolated modules and baseline logs are not additional master-suite counts. No live vendor calls are required for the provider contract tests. The host quote endpoint refuses unconfigured access and never forwards signing payloads.

## Reproduce

Verify a pristine extraction with sha256sum --check --quiet SHA256SUMS.txt, python3 check.py and python3 evidence/verify-delivery.py. The supplied checker is unchanged. Its READY result covers the handback structure and manifest only. Run tests in a separate copy after npm install inside source and Playwright Chromium setup.

~~~sh
export CHROME_BIN=/path/to/chromium
for theme in light dark
do
  for height in 664 844
  do
    THEME=$theme HEIGHT=$height node pass17-acceptance.js
    MASTER=1 THEME=$theme HEIGHT=$height node evidence/switch.cjs
  done
done
node pass17-merge.cjs
node evidence/17/basket.cjs
node evidence/catalog-pages.cjs
node evidence/row-sweep.cjs
node evidence/initial-bytes.cjs
~~~

The handoff contains 394 regression captures and 48 focused screenshots. See screenshots/index.html and evidence/17/index.html. Use prod-kit/README.md to run each package.
