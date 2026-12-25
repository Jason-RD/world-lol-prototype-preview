# world.lol · Round 4 Pass 12 test report

**Dec 25, 2026 · Offline candidate · Demo balances and signatures.** The phone table and Popular failures from the [independent Pass 11 audit](evidence/PASS11-INDEPENDENT-AUDIT.md) have dedicated regressions. No deployment or real transaction occurred.

## Results

Each run pairs **one phone height with the desktop**. The suite counts 70 inherited regression results and the numbered A1–A47 groups. A1 also checks completion of the inherited set. Each pairing has 117 harness results. The four pairings repeat the desktop and share scenarios. They do not represent 468 distinct purchase journeys.

| Theme | Phone | Desktop | Results | Exit | Log |
|---|---|---|---:|---:|---|
| Light | 390 × 664 | 1440 × 900 | **117 / 117** | 0 | [Raw log](evidence/checks/matrix/light-664-desktop.log) |
| Light | 390 × 844 | 1440 × 900 | **117 / 117** | 0 | [Raw log](evidence/checks/matrix/light-844-desktop.log) |
| Dark | 390 × 664 | 1440 × 900 | **117 / 117** | 0 | [Raw log](evidence/checks/matrix/dark-664-desktop.log) |
| Dark | 390 × 844 | 1440 × 900 | **117 / 117** | 0 | [Raw log](evidence/checks/matrix/dark-844-desktop.log) |

Node 24.24.0, Playwright 1.63.0 and Chromium 133.0.6943.0 ran against local HTML files. Both phone contexts used touch. **A28 covers 28-E only.** Real iPhone Safari and Android Chrome gestures remain open under [28-M](evidence/device-check-28.md). An earlier Chromium page crashed during parallel testing. The complete pairing was rerun. The logs above are the complete runs after the long-price fix.

## What a shopper sees

1. **Full Data Table.** At 390 px the scrollable table has a 356 px inner width. Coin with its 44 × 44 add control, Price and the selected return use 46%, 30% and 24%. The next column starts at the right edge. Stacked actions stay hidden. A40 checks DOM text bounds, not just the text value, for the opening five at 24H, 7D and 30D. ONDO appears in full. A wider sweep caught Baby Doge spilling beyond its price cell. Prices with 14 or more characters use tighter typography. A40 sorts by price and rechecks all digits of $0.0000000002127.
2. **All table rows.** The [supplemental sweep](evidence/table-sweep.py) expanded Home to all 644 rows exposed by its catalog filters at 390 × 664. That is a subset of the 732 listings. Across 3,864 row observations, 644 × 3 periods × 2 themes, there were zero price/change overflows and zero ticker/add overlaps. See [light](evidence/checks/full-table-light.json) and [dark](evidence/checks/full-table-dark.json).
3. **Wallet.** A41 starts with “Most swapped in 24 hours”, chooses the 18-asset holder, visits Your coins and returns. It reads the actual shelf heading “Popular · not in your wallet yet” and intersects visible IDs with positive holdings. It repeats the exclusion for Buyer and Trouble and adds a tiny balance without changing personas. The previous caption no longer contradicts the heading. The shelf stays stable on Add.
4. **Browsing.** The first Home chart starts at 258 px on phone and 204 px on desktop. The phone Cart tab, short undo confirmation, shelf 3 Perp Tokens, shelf 4 packs, desktop click-only Quick View, search, history restoration, restricted products, quantity changes and money checks remain under regression.
5. **Checkout.** The compact payment summary shows the selected balances and a Change link. The expandable Transaction & Signature Map separates wallet prompts from router operations. Approval or permit limits are not extra payments. The reserve reads “Stays in your Ethereum wallet for future gas. No extra fee.” A43 checks the summary, Change, total and sticky action within the phone viewport. A44 clicks all prompts on a split payment and reconciles the receipt.

## Funding evidence

The [route replay](evidence/checks/routes.json) records the rendered map and underlying cents for a funded buyer. The demo calculates the 0.25% standard and 1% meme fees before display rounding. The table shows dollar totals rounded to two decimals.

| Order and selection | Payment | Network | Bridge | Total | Est. LOL | Wallet prompts |
|---|---|---:|---:|---:|---:|---:|
| $100 SOL + $25 ETH + $25 WIF · automatic | Solana USDC + Ethereum USDT | $0.16 | $0.00 | $150.72 | 56.25 | 3 |
| Same basket · manual | Solana USDC | $0.10 | $0.36 | $151.02 | 56.25 | 1 |
| $25 ENA · automatic | Ethereum USDT | $0.14 | $0.00 | $25.20 | 6.25 | 2 |
| $25 ENA · manual | Solana USDC | $0.08 | $0.36 | $25.50 | 6.25 | 1 |
| $2,500 ENA · no single source covers it | Ethereum USDT + Solana USDC | $0.22 | $0.79 | $2,507.26 | 625 | 3 |

For the typed basket, $125 × 0.25% + $25 × 1% = $0.5625, or 56.25 LOL. The local path saves $0.30 in this fixture. One Solana batch covers both Jupiter swaps. An Ethereum token approval and swap through 1inch add two prompts. Manually choosing one Solana source replaces those two prompts with a routed Relay bridge. The displayed count is exact for this demo plan. Live provider and wallet behavior remains unverified.

**Additional journeys.** [Twelve phone paths](evidence/checks/purchases-pass12-390-light.json) reached simulated delivery, including the four Home packs, the typed list, completion and alternate offers. The replay uses browser actions and advances the settlement clock. A [separate dark phone run](evidence/checks/direct-order.json) followed the first-use disclosure through iVOL Buy now to an Ensemble HyperEVM mint receipt ($25.88, one signature, zero store LOL), then opened a $1,000 ENA Turtle Order Box with two signatures for four slices. A45 checks both Turtle and Fox, the Solana and EVM bridge choices, a permit, the deposit and wallet reserve. No prompt is added for an automatic scheduled execution.

## Six NAV charts

The [supplied snapshot](source/gen/ptok-nav.json) was captured Dec 25 at 07:56:54 MT. The percentages below are the supplied window marks. The current metric can differ from the close of the latest hourly bucket. A42 checks six distinct chart paths in every window, including their actual normalized y coordinates, detail-page data, date, vault size, marks and an artificially missing series. All 11,712 observed closes are preserved. The remaining 738 of 12,450 buckets stay empty. Missing observations split the line. No BTC reference or invented interpolation is used.

| Product | Observed hours | Dec 25 size | 1D | 7D | 30D | Since Sep 30 |
|---|---:|---:|---:|---:|---:|---:|
| VOL | 1,961 | $76.4K | -7.23% | -52.95% | -14.6% | +180.72% |
| iBULL | 1,951 | $53.1K | -1.3% | -26.43% | -31.09% | +52.22% |
| BULL | 1,974 | $38.8K | +0.78% | +29.6% | -9.8% | -76.71% |
| iVOL | 1,944 | $28.9K | +3.8% | +64.5% | -89.35% | -99.22% |
| iBEAR | 1,926 | $25.1K | +0.67% | +18.72% | -18.38% | -71.14% |
| BEAR | 1,956 | $22.1K | -1.03% | -18.85% | +3.35% | +136.24% |


## Formula, fallback and build

The supplied [formula](ai-formula/storefront-formula.json) and NAV file match their uploads byte for byte. The [compiler](source/tools/formula.mjs) generates store/js/formula.js. A46 compares the generated bytes and W.FORMULA to a fresh compile. The canonical file lacks full category program definitions and predates the signed-off shelf order. [Pass 12 policy](ai-formula/pass12-policy.json) supplies the additional category inputs and preserves the newer layout. The store evaluates ranking, eligibility, backfill and tie rules on the available data. History, specialty data and pack recipes retain their own eligibility rules. A38 exercises invalid and missing configuration. The fallback is embedded so file-open usage needs no fetch.

The [isolated configuration test](evidence/checks/formula-test.json) retained all 732 listings. The default has 22 rule slots for each of 23 categories. Their eligibility and visible counts depend on the data. Changing scoring and thresholds in an isolated browser moved the Home opener from ENA, BTC, SOL, ONDO, ETH to BTC, SOL, ENA, ETH, PUMP. Another test setting reduced the trading pool from 123 to 3 and the category length from 22 to 12. The check also varies DeFi priorities and pack order.

| Entry | Raw bytes | Gzip level 6 | Gzip level 9 |
|---|---:|---:|---:|
| pages/home/phone.html | 507,598 | 167,556 | 166,897 |
| pages/home/desktop.html | 507,600 | 167,556 | 166,897 |
| store/index.html | 498,503 | 164,209 | 163,551 |

The [size test](evidence/checks/initial-bytes.json) compresses each HTML file and each directly referenced CSS/JS file individually and adds the sizes. The stricter decimal limit is 170,000 bytes. The audit baseline was 179,894. The larger measured Home result now has 2,444 bytes of headroom. Column-oriented coin data and on-demand review assets reduce the initial payload. The build tool prints a smaller subtotal. The independent check above includes the frame, review stylesheet and compiled settings. Deferred resources are extra, including the NAV file requested when the shopping module loads (95,379 bytes gzip level 6). This is the brief's referenced-asset measure, not a full waterfall.

A separate local rebuild reproduced store/, pages/, assets/ and ai-formula/ byte for byte. The starting Pass 11 archive matched the audited SHA-256 and all 1,707 manifest entries. The new SHA256SUMS.txt covers every packaged file except the manifest itself.

## Coverage and reproduction

The test entry point is [pass12-acceptance.js](pass12-acceptance.js) with [navigation](evidence/navigation11.cjs) and [Pass 12 additions](evidence/pass12.cjs). The inherited P1-3 now checks the automatic local quote against all feasible single sources. P1-8 uses the supplied marks to independently revalue held BULL and BEAR. The 18-asset demo total consequently changes from $5,987.56 to $5,983.62. The fee and eligibility protections remain enabled.

After extracting the package, verify the checksums before generating any new evidence. Install dependencies as described in [README](README.md). The default suite runs all four pairings sequentially. For a single paired run set THEME and HEIGHT. Set CHROME_BIN only to supply a custom Chromium executable. CAPTURE=1 writes screenshots.

```sh
sha256sum -c SHA256SUMS.txt
node pass12-acceptance.js
THEME=dark HEIGHT=664 CAPTURE=1 node pass12-acceptance.js
node evidence/initial-bytes.cjs
node evidence/check-formula.cjs
node evidence/route-replay.cjs
```

Supplemental scripts are in evidence/. The Python scripts require Python Playwright with Chromium installed. Use THEME=dark or THEME=light for table-sweep.py and CHROMIUM to provide a browser path. Supporting replays seed demo state for targeted cases and can advance the simulated clock. Counts below describe named groups. Only the automated portion of A28 passed.

| Check | Scope |
|---|---|
| A1 | Pass 9 regression suite |
| A2 | 26 first-chart bounds |
| A3 | Layout, first-load budget and browser health |
| A4 | Basket totals and reward |
| A5 | Shelf sequencing |
| A6 | Owned exclusion |
| A7 | Popular stays put and increments |
| A8 | Trade sizes and exclusions |
| A9 | SOL starter quote |
| A10 | Home cost cap |
| A11 | Pack visibility |
| A12 | Companion matrix |
| A13 | Atomic pack, merge, undo and named refusal |
| A14 | Excluded products |
| A15 | Distinct NAV integrity |
| A16 | Exposure first |
| A17 | Per-token first add and repeat |
| A18 | BTC-only hedge |
| A19 | Restricted suppression |
| A20 | Three locked products |
| A21 | Positive and capped cues |
| A22 | Price paths and copy |
| A23 | GRIFFAIN consistency |
| A24 | Missing catalog entries |
| A25 | Plain subtitles |
| A26 | Small-order prompts |
| A27 | Offer and checkout paths |
| A28 | 28-E emulated hold only · device sign-off outstanding |
| A29 | fixed chrome + confirmation (42 assertions) |
| A30 | accessible purchase targets (150 assertions) |
| A31 | reload / Back (4 assertions) |
| A32 | sheet history (24 assertions) |
| A33 | scroll / context (8 assertions) |
| A34 | sheet pulls (4 assertions) |
| A35 | Quick look (9 assertions) |
| A36 | tap areas + Shop (19 assertions) |
| A37 | transaction integrity (28 assertions) |
| A38 | search + runtime formula (14 assertions) |
| A39 | replacement contracts (4 assertions) |
| A40 | Table geometry and active column |
| A41 | Wallet change, true holdings and title |
| A42 | Matched hourly NAV, marks, sizes, dates |
| A43 | Local payment and explicit override |
| A44 | Two-source funding, signatures and receipt |
| A45 | Order Boxes, bridge, deposit and gas reserve |
| A46 | Canonical compilation, row policy and load bytes |
| A47 | Eligible route and error-free handoff |

## Visual evidence

- [390 × 664 · light](screenshots/390x664-light/) · [Table](screenshots/390x664-light/60-full-rows.png) · [Popular](screenshots/390x664-light/61-holder.png) · [NAV](screenshots/390x664-light/62-nav.png) · [Quote](screenshots/390x664-light/64-automatic.png) · [Signature map](screenshots/390x664-light/65-prompts.png) · [Route](screenshots/390x664-light/65-route.png) · [Split receipt](screenshots/390x664-light/67-split-receipt.png)
- [390 × 844 · light](screenshots/390x844-light/) · [Table](screenshots/390x844-light/60-full-rows.png) · [Popular](screenshots/390x844-light/61-holder.png) · [NAV](screenshots/390x844-light/62-nav.png) · [Quote](screenshots/390x844-light/64-automatic.png) · [Signature map](screenshots/390x844-light/65-prompts.png) · [Route](screenshots/390x844-light/65-route.png) · [Split receipt](screenshots/390x844-light/67-split-receipt.png)
- [1440 × 900 · light](screenshots/1440x900-light/) · [Table](screenshots/1440x900-light/60-full-rows.png) · [Popular](screenshots/1440x900-light/61-holder.png) · [NAV](screenshots/1440x900-light/62-nav.png) · [Quote](screenshots/1440x900-light/64-automatic.png) · [Signature map](screenshots/1440x900-light/65-prompts.png) · [Route](screenshots/1440x900-light/65-route.png) · [Split receipt](screenshots/1440x900-light/67-split-receipt.png)
- [390 × 664 · dark](screenshots/390x664-dark/) · [Table](screenshots/390x664-dark/60-full-rows.png) · [Popular](screenshots/390x664-dark/61-holder.png) · [NAV](screenshots/390x664-dark/62-nav.png) · [Quote](screenshots/390x664-dark/64-automatic.png) · [Signature map](screenshots/390x664-dark/65-prompts.png) · [Route](screenshots/390x664-dark/65-route.png) · [Split receipt](screenshots/390x664-dark/67-split-receipt.png)
- [390 × 844 · dark](screenshots/390x844-dark/) · [Table](screenshots/390x844-dark/60-full-rows.png) · [Popular](screenshots/390x844-dark/61-holder.png) · [NAV](screenshots/390x844-dark/62-nav.png) · [Quote](screenshots/390x844-dark/64-automatic.png) · [Signature map](screenshots/390x844-dark/65-prompts.png) · [Route](screenshots/390x844-dark/65-route.png) · [Split receipt](screenshots/390x844-dark/67-split-receipt.png)
- [1440 × 900 · dark](screenshots/1440x900-dark/) · [Table](screenshots/1440x900-dark/60-full-rows.png) · [Popular](screenshots/1440x900-dark/61-holder.png) · [NAV](screenshots/1440x900-dark/62-nav.png) · [Quote](screenshots/1440x900-dark/64-automatic.png) · [Signature map](screenshots/1440x900-dark/65-prompts.png) · [Route](screenshots/1440x900-dark/65-route.png) · [Split receipt](screenshots/1440x900-dark/67-split-receipt.png)

In each folder, 60-full-rows and 60-small-price cover text fit. 61-holder shows the wallet title. 62-nav and 63-ivol show the category and product. 65-prompts and 65-route show the mixed cart. 64-automatic through 67-split-receipt show the funding review and order. 68-turtle and 68-fox show the schedules. The [extra captures](screenshots/extra/) include the individual mint and running Order Box. See [open items](Pass12-OPEN-ITEMS.md) for release gates.
