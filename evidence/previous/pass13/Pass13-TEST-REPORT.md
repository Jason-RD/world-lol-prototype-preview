# world.lol · Round 4 Pass 13 verification

**Dec 25, 2026 · Offline Chromium · Demo only.** This is a candidate for review. No live deployment, wallet connection or trade occurred.

## Full browser matrix

| Theme | Touch phone | Desktop | Inherited | New | Total | Exit | Evidence |
|---|---|---|---:|---:|---:|---:|---|
| Light | 390 × 664 | 1440 × 900 | 117/117 | 26/26 | **143/143** | 0 | [Log](evidence/checks/matrix/light-664-desktop.log) |
| Light | 390 × 844 | 1440 × 900 | 117/117 | 26/26 | **143/143** | 0 | [Log](evidence/checks/matrix/light-844-desktop.log) |
| Dark | 390 × 664 | 1440 × 900 | 117/117 | 26/26 | **143/143** | 0 | [Log](evidence/checks/matrix/dark-664-desktop.log) |
| Dark | 390 × 844 | 1440 × 900 | 117/117 | 26/26 | **143/143** | 0 | [Log](evidence/checks/matrix/dark-844-desktop.log) |

Each run pairs one phone with desktop. The desktop repeats at each height. The counts represent 70 inherited results plus A1–A47 from the earlier suite and A48–A73 for the new work. The runs cover six viewport and theme combinations. They share scenarios.

Use the [check-by-check CSV](evidence/checks/results.csv), [raw logs](evidence/checks/matrix/) and [256-screen review](screenshots/index.html). The gallery switches between both phones and desktop and shows both themes at once. All image dimensions were checked using [the gallery and deep-link test](evidence/review.cjs).

## What changed during verification

- **A5, shelf order.** The original guest, return-history and restricted sequences remain. The former static connected-holder expectation conflicts with the new wallet spec. That single expected sequence now asserts the exact holder order with no history, including its LOL row. A51 also tests all 16 defaults with their actual histories. The archived [Pass 12 runner](pass12-acceptance.js) remains available for inspection.
- **A11, pack visibility.** Moving the detail pack below every intelligence panel placed it outside the first screen. The compact pack now remains part of the purchase area, immediately ahead of intelligence. Its original geometry checks remain in place.
- **A19, restricted copy.** Unqualified “Bull case” could be read as a product name by the restricted-region check. The restricted draft uses neutral directional headings. Perp Token offers are suppressed. The check is unchanged.
- **A30, accessible purchase targets.** Removing any owned coin initially removed the buyer's ETH and SOL bundles. Both pages now surface a related unowned trio. The original hit tests are unchanged. A66 also reads all six replacement legs and checks aliases.
- **Funding.** The BNB demo has a native funding balance without a sale catalog ID. Mapping it to the existing native asset fixed three false gas blocks. The low-gas explanation now follows the selected quote. An outsize VOL estimate explains the limit and caps its add button.

## New checks

| Groups | Verification |
|---|---|
| A48–A52 | Cold Home, delayed token data, 16 actual picker selections, six sections, profile readings, fixed Market and Popular sequence, returning history, personalized subtitle, windows and display modes. |
| A53–A57 | Independent alias checks on the visible 12-card Popular row, the 10 engine picks and every Home bundle. Presets, whale controls, $102 pack ceiling, first Perp Token, VOL drift and cap, deterministic replay and timing. |
| A58–A61 | No profile rebuild on Add, restricted mode, actual trouble-wallet funding note, transaction map and 24H chip. A42 still verifies the six source histories, change marks and sizes. |
| A62–A66 | All seven featured assets, three collapsible panels, 7D and 30D states, exclusions, dates, 33 X permalink matches, source labels, summaries and missing data. |
| A67–A70 | Click and return from every holder row, exact scroll restoration, address search, unknown address, all nine supplied profiles, demo tags, portfolio counts and conditional copy control. |
| A71–A73 | Individual plus action, weighted three-token copy, review, four simulated prompts, reconciled receipt, offline, width and page-error guards. |

## Timing and weight

- **0.4 ms** was the slowest per-persona median of nine calls to the supplied engine, measured across 128 profile selections in the four paired runs. **128 of 128** initial calls were under 5 ms. The slowest initial call was **1.6 ms**. [Timings and first picks](evidence/checks/timings.csv) include the individual readings. This measures the engine after the data is in memory. It excludes browser rendering, downloads and demo wallet dialogue timing.
- At gzip level 6 each offline Home entry totals **168,106 bytes**, 1,894 bytes below the decimal 170,000-byte limit. The store entry is **164,759 bytes**. The [byte ledger](evidence/checks/initial-bytes.json) follows the Pass 12 definition, HTML plus directly linked CSS and JS compressed file by file. The [build log](evidence/build.log) also reports script and data separately.
- The deferred intelligence bundle is 31,490 gzip bytes. Personalization is 24,354 gzip bytes and loads with the deferred shopping or wallet code. These transfers, later styles, imagery, fonts and NAV history are outside the inherited first-load figure. No intel request occurs on cold Home or a persona switch. All eight input files in `inputs/` match the supplied archive byte for byte.

## Shopper paths and accounting

- **ONDO holder.** The factual portfolio lists twelve visible assets. The three highest balances map to CAP $43, SENT $32 and LIT $25. The buyer quote at **$100.53**, **25 LOL** and **four simulated signatures** matched the receipt in every pairing. The runner advances only the demo settlement clock after signing. A [pixel log](evidence/checks/scroll-restore.csv) records the same vertical position before the wallet tap and after Back.
- **45 connected-wallet Home recipes.** The [quote sweep](evidence/checks/profile-quotes.json) applied all three $100 packs from each of the fifteen funded personas to an empty demo cart. All starting bills reconciled and stayed within the $102 limit. Thirty-nine were immediately payable. Three AI/Gaming orders required approval to deduct network costs from the payment asset. Three micro-wallet packs needed a smaller amount. The separate quote sweep exercised a $50 resize. It did not sign the 45 quotes.
- **18 independent receipt replays.** Each of six browser configurations connected through the simulated Phantom chooser. Three real control paths per configuration then exercised the first Home pack. BNB retail automatically used native BNB. Micro accepted “Spend $58 instead”. AI/Gaming accepted the $0.01 network fee from RENDER. [Each receipt matched the reviewed totals, signatures and LOL](evidence/checks/recovery.log). The store applies its established 0.25% standard and 1% meme fee logic before display rounding.
- **Additional iPhone-sized check.** In [393 × 852 touch emulation](evidence/checks/iphone-size.log), the ETH holder profile opened in 7D. Search for ONDO, open a holder and use browser Back. Both themes restored scroll to exactly 1,427 pixels.
- **Additional deep links.** The [review probe](evidence/checks/review.log) reloaded the Ethereum wallet from a cold local URL, exercised the SOL and WIF demo packs, and verified that PUMP's two visible assets cannot form a copy pack.

## Run again

Use the [setup notes](README.md) at the archive root. The original run used Node 24.24.0, Playwright 1.63.0 and Chromium 133.0.6943.0. The complete suite is `node pass13-acceptance.js`. To isolate a pairing, set `THEME=light` or `THEME=dark` and `HEIGHT=664` or `HEIGHT=844`. Use `P13_ONLY=1` only for focused development. The extra probes are `node evidence/profile-sweep.cjs`, `node evidence/recovery.cjs` and `node evidence/review.cjs`.

**Scope.** Physical Safari and Android check 28-M is pending. Browser emulation covers 28-E. X and holder records are captured samples. Offsite publishing permissions, URL uptime, live market accuracy, real wallet signatures, regulated access and monetization remain outside this test. See [open items](Pass13-OPEN-ITEMS.md).
