# Pass 23 · Offline validation

This is a Demo candidate. The storefront comes from Pass 22. The screen directory is the design handoff, with its own frozen wallet and prices. Use **Open interactive Demo** to try the shared wallet and cart. Static design examples and the separate sample do not connect to the interactive store's wallet.

## Results

- **204/204** integrated browser checks. All 34 checks passed in each light and dark run at 390 × 664, 390 × 844 and 1440 × 900 in Chromium. These cover Home, Perp Token paint, packs, grid, charts, replay, selection, stop notice, fee copy, dormant access states and horizontal fit. Each run checked for page errors. See qa/evidence.json and qa/browser.cjs.
- Switching BTC to ETH kept balance, orders, fills, fees, position and reward state unchanged. Every selector entry was in descending volume order. BTC opened at 5× isolated with 40× available. All 149 displayed market ceilings matched the supplied Hyperliquid snapshot. For markets whose maximum is below 5×, the maximum wins.
- **64/64** fee-flow checks on the merged store, 32 per run at 393 × 852 and 1440 × 900. The Lane 44 assertions were updated for a locked fee and access on. This covers mixed orders, calculator, signature preview, receipt, retry and duplicate credits. Separately checked **12/12** $100 quotes in the compact runtime. Each of six Ensemble symbols showed $0.25 shop fee and 50 LOL in both directions. Deposit and withdrawal fees were $0.10 and $0.30 respectively.
- **18/18** pack price cases in the Lane 45 matrix. Two touch flows reached checkout, including a custom $137 pack. Quotes, sticky totals and bills agreed at $101.03 and $137.81. WIF, POPCAT and the Solana autofill PUMP showed $100.84 on both the wallet and cart. WIF, AAVE, SOL, ETH and BTC packs cleared the phone navigation by 13.8 px at 390 × 844. At 375 × 667 the complete card is reachable by scrolling.
- Lane 43's merged profile sweep exercised **200** profile templates per width at 393 and 1440, **149** mapped assets, 24 social sections and 1,888 source-backed wallet views on phone. The data set includes 2,191 evidence links. An additional offline launch via index.html opened iVOL on first tap and followed an ONDO map to a wallet without a broken image or failed request.
- The guest shop requests **94,173 gzip bytes** of HTML, CSS and JavaScript before activation. The separate design directory adds 7,614 bytes. These figures exclude images and fonts. The first interaction loads additional code and data, including a 3.1 MiB offline image registry. The preloaded Home shortcuts load these immediately. Do not interpret guest size as total download or activation cost.
- Both samples/perps screenshots matched the no-script 390 px and 1440 px captures byte for byte. Eight interactive checks of the grid, chart, picker and ETH view found no missing numeric field IDs. The full design map and the separate sample map refer to different fixtures. Do not mix their prices.

## Responsiveness in Chromium

Times below are milliseconds. Period tests measure the click until the requested chart has changed and is measurable in a frame, across four viewport sizes and two themes. Wallet timing is a separate 32-switch run at 390 × 844 across both themes. It checks all 16 personas. Every switch landed on card zero with twelve unique populated cards. The 50 ms target remains open.

| Run | Under 50 ms | Median | p95 | Worst |
|---|---:|---:|---:|---:|
| First chart sweep, with restarts | 25 / 80 | 69.40 | 330.70 | 650.70 |
| Repeat before directory integration | 48 / 80 | 41.20 | 98.60 | 180.90 |
| Packaged Home and desk | 48 / 80 | 27.25 | 121.50 | 243.20 |
| Packaged Home only | 2 / 32 | 67.90 | 158.10 | 243.20 |
| Packaged desk only | 46 / 48 | 20.40 | 47.60 | 82.60 |
| Wallet handler | 26 / 32 | 41.00 | 71.00 | 77.00 |
| Wallet through measured layout | 21 / 32 | 44.15 | 77.40 | 80.90 |
| Wallet including verification | 20 / 32 | 45.15 | 77.50 | 81.70 |

Some early test processes timed out or Chromium closed under load. Those partial runs are not counted as complete functional passes. The first timing sweep restarted the interrupted viewport, with the two superseded timings retained separately. The first phone-only wallet harness incorrectly expected 128 rows from a four-size run. The included runner derives the count from its dimensions. The performance runner deliberately exits nonzero when any switch misses 50 ms. Measurements reflect this host, not physical iPhone performance.

## Reproduce

Run from the extracted root with Node 22+ and Python 3. The browser tests additionally need Playwright and a Chromium executable in CHROME_BIN.

- Run python3 check.py for the December kit check and node qa/verify.mjs for local integrity.
- Run node package-audit.mjs and node package-audit.mjs --part for Lane 48's local master and sample checks. The sample set is the six files in samples/.
- Run node qa/browser.cjs 390 844 light, substituting the dimensions and theme above. Run node qa/periods.cjs for chart timing and node qa/wallets.cjs . ../measurements for a fresh wallet trace.

The original World Manager design-check.mjs was unavailable. Neither the official full check nor its --part mode is certified. The bundled check.py and package-audit.mjs are unchanged and have different scopes. Production implementation, real balances, external order routing and region enforcement were outside this design task.
