# world.lol · Round 4 Pass 9 candidate

**Local verification only.** Built from the Pass 8 candidate archive, identified by Jason as the baseline for preview `79231b7`. The tests used the supplied Dec 23 snapshot, demo wallets and simulated settlement. The preview was not modified.

## What changed and why

Read a tile from price to movement to depth. A logo, ticker and delivery badge identify the asset. The signed move and start cue carry the period, so a shopper can see which price changed over what interval. An unobstructed line runs edge to edge above volume, destination pool and pace. If the volume ratio is missing, the corresponding move versus the market median is labeled in percentage points. Cards use the full area for the chart and its context. The 90% direction is a hierarchy goal, not a measured percentage of screen pixels.

The aisle heading now shares the toolbar with the timeframe, views and chart settings. The giant winner headline and repeated warning, route and fee pills are gone. A shopper taps the graph for details, holds or hovers for Quick View and taps the plus to add. The 44 px target retains an amount and LOL estimate in its accessible description. Contract facts and fees remain on detail and checkout. Full decisions and examples are in DESIGN-RATIONALE.md.

| Measured on Home | 390 × 844 | 1440 × 900 |
|---|---:|---:|
| Top of first card | 271 px | 204 px |
| Card and SVG | 161 × 271 | 251.19 × 318 |
| Plus hit target | 44 × 44 | 44 × 44 |
| Visible shelf | Two cards and 32 px of the third | Five cards |

## Default opening rows

| Aisle | First five | Reason |
|---|---|---|
| Home | ENA · BTC · SOL · ONDO · ETH | The established admin-only exception now applies on Home. |
| BNB Chain | ASTER · CAKE · BROCCOLI · B2 · TWT | One 100 bps instrument in the first five. |
| Stablecoins | USDT · USDC · USD1 · RLUSD · USDS | An eligible recognized dollar listing replaces the one-letter U. No real sell-test evidence is present. |

Four of 116 default slots changed from Pass 8. All 116 display price, start, change, volume, pool and a relative metric. There are 96 pace readings and 20 “vs mkt” readings. The complete CSV shows the prior occupant, selection reason, badge, destination, fee, numbers as rendered and four viewport/theme confirmations. Status names in the CSV are audit fields. They do not appear as tile chips.

## Browser results

**70 of 70 checks passed in light and 70 of 70 passed in device dark. Both runs exited 0.** Each ran 37 phone checks at 390 × 844 and 33 desktop checks at 1440 × 900. The successful runs recorded no console or page errors, broken opening images, horizontal page overflow or prohibited debug copy. These are local Chromium results.

| Independent replay | Observed result |
|---|---|
| Scope | Home, 23 destinations and 72 page/window combinations. Chart, table and block ordering checked. |
| Real opening controls | 111 adds and 5 view-only checks per configuration. All 444 adds matched both the displayed badge and the quoted destination. No plus on the stock shelf. |
| Market stress | No empty or short shelf under −4, −6 or −10 point shocks across the 24 routes. The declining Home changes its ranking label and avoids a false positive sign. |
| Hard stops | Injected failed sells, honeypot, rug, hard-stop and practice declines remained blocked. ONDO, RENDER, LDO and KITE disclosures were found on detail and checkout. WIF showed the 1% fee. BTC disclosed WBTC. |
| Order math | A $25 ENA purchase showed $28.23 throughout. The SOL $100, ETH $25 and WIF $25 order showed $153.75 and 56.25 LOL through receipt. The recovery wallet exercised a different source, combined funding and a reduced spend. |
| Card actions | Hover, touch hold, keyboard preview, detail link, amount change, increment, undo and practice sell scenarios exercised. Two $50 taps kept one $100 ENA line. |
| Catalog | 732 records × 5 surfaces × 4 configurations, or 14,640 component checks. No failing checks, broken images or uncaught errors in this matrix. The explicit unavailable state is valid for the 14 listings without history. The cart audit includes eligibility handling for unavailable assets. |
| Numeric fit | 5,856 card layouts covering 732 symbols, four standard periods and two widths. No price row, start cue or footer breached the tested bounds. The touch rail passed 10 runs over five widths. |
| Discovery | Two runs of 75 checks. Each of the 23 category programs contained 22 populated rows. ETH ranked first for eth. XRP resolved with unsupported-chain guidance. The ticker, name and duplicate sweep covered all 732 records. Header checks passed for 680 cases at 17 widths plus 135 search checks. |
| Broader regression | 295 legacy assertions across 36 groups, 309 next-pass checks, 218 shopper checks and 61 full-flow assertions in each of four configurations. Six background checks confirmed opaque checkout controls. These suites overlap and are reported separately. |
| Data and build | 732 distinct logo IDs verified against the asset manifest. The 718 stored history records, chain rooms and coin data match the baseline. The 53 short-window records were recomputed from the original kit and bundled price packs. First-load JS measured 154,896 bytes raw and 60.0 KB compressed. The builder reports 161.4 KB compressed including initial data, CSS and HTML. |

## What the replays caught

- Artificial Inu has a 30-day return but no matching path. Its 30D card now connects two endpoints with a dashed line. ANTB has 31 daily points without a reported 30D return. Its cue now uses the first full-month price. Both states were rechecked with visible captures.
- Earlier D6 and J3 tests still targeted the retired link and text-button label. D6 now follows the full-card anchor. J3 checks the accessible estimate on the plus. The original regression log records those four failures at two widths. The two groups passed 26/26 on rerun. The phone alignment test now accounts for the rail’s measured inset.
- One earlier concurrent Chromium test renderer exited during the preliminary dark sweep. The acceptance results above are from the subsequent complete passes. The original Pass 8 warning-chip and single-token headline assertions were replaced by checks of eligibility, actual controls and decision-time facts. The checkout, recovery, red-day, routing, portfolio and copy checks remain.

## Replay and evidence

Unzip and open `pages/home/desktop.html` or `pages/home/phone.html`. Use `screenshots/index.html` for 328 PNG captures in 83 groups, including phone-specific screens. The gallery includes both 30D edge cases, the five-minute endpoints, chart controls, recovery and receipt.

After installing the pinned development dependencies and Chromium in source, run `bash evidence/accept-both.sh` at the extracted root. It serves the local wrappers and runs the same pass9-acceptance.js in light and device-dark mode. The dark preloader only sets and verifies the color scheme. The script exits nonzero on a failure. See `evidence/checks/accept-{light,dark}.log`, their exit files, `component-summary.csv`, `accept-index.csv`, and the JSON evidence in that folder. The root ACTIONS-CHECKLIST.md lists regression behaviors.

The source patch applies to the Pass 8 archive. A clean patch replay reproduced 25 changed source files and 1,371 built files byte for byte. The packaging check verifies the ZIP, hashes each member listed in SHA256SUMS.txt and runs a fresh-extraction smoke test in all four configurations. Open items remain in OPEN-ITEMS.md. This candidate is for independent review.
