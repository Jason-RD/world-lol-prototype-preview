# world.lol · Pass 19 test report

**Demo candidate.** The offline paths are [phone](pages/home/phone.html) and [desktop](pages/home/desktop.html). The master archive for the baseline was `world-lol-R4-Pass18-candidate.zip`, SHA-256 `cbdf3412a289cf7566600cd8dfd6bfd7b202293ef138bbefb952f146d7425ec3`. The audit supplied with this request describes the earlier Pass 16 material. This pass exercised the running Pass 18 files first. No live service was changed.

## Test counts

| Suite | Completed and passing | Scope and evidence |
|---|---:|---|
| Older acceptance sweep | 205/205 | Paired Chromium run in light mode at 390×664 and 1440×900. See `evidence/19/light/` |
| Pass 19 audit | 80/80 | 20 per size and theme, light and dark at both sizes. `pass19-blockers.cjs`, logs, JSON and PNG |
| Four-window layout and merged reserve | 4/4 | All four screen/theme combinations in `evidence/19/surfaces.cjs`. Same $131.85 on button and checkout, with $6.00 retained for gas |
| Shelf positions | 64/64 | 16 personas × 2 sizes × 2 themes. Popular starts the shelf group, Perp Tokens and Packs follow at storefront positions 3 and 4. `pins.log` |
| Standalone practice desk | 25/25 | 24 first-attempt passes and 1 after retry |
| Desk embedded in store | 32/32 | 24 first-attempt passes and 6 on automatic retry. The remaining 2 ran with Playwright `--last-failed`. All are counted once |
| Cross Communicator components and host | 120/120 + 15/15 | `kit.tap` and `host.tap` |
| Desk units and integration | 76/76 | `desk-node.log`, including all six capacity boundary tests and database cases |
| Holder maps and intelligence | 18/18 + 23/23 | `maps.tap` and `intel.tap` |
| Separately copied kit | 4/4 workflows | Compiled runtime and host controls on 390 dark and 1440 light, `kit-browser.log` |

Pass 16 17/17 · Pass 15 24/24 · Pass 14 21/21 · Pass 13 26/26 · Pass 12 8/8 · navigation 11/11 · base 98/98.

The hosted kit and browser scenarios overlap. The recorded desk logs include infrastructure retries and one position-close wait that passed on retry. The browser suites overlap. The counts do not represent distinct users. Chromium ran in a constrained host with intermittent process terminations. A terminated attempt does not count as a pass. The old suite ran in groups. Read [replay instructions](evidence/19/REPLAY.md) for assertion migrations and the exact comparison scope. The updated assertions cover the approved changes to rewards, cap behavior, wallet logo sheets, wrapper data, integrated URLs and map rendering. The 205 count is one paired light run. It is not multiplied by the number of themes.

## What changed and how to reproduce

| Claude item | Status | Direct evidence |
|---|---|---|
| LOL fair launch | Fixed | `before.log` and `390-light-fair.png`. The approved half of each daily unlock is next to the required wording. |
| Wrapper counts | Fixed | Named WBTC, WETH and WSOL reads only. Both BTC and ETH had a conflicting unscoped label. Browser tests reject that label and fictional seller rows. |
| Perps windows | Fixed | `390-light-sim.png`. The 24H, 7D, 30D and Sep 30 controls have equal width. All are interactive. The four neutral exposure descriptions were already in Pass 18. |
| Vault capacity | Fixed | Whale preset, type, Add, consent, limit, stale checkout and service tests. See [raw limits and rounding](CHANGES.md). |
| Trader board | Fixed | `1440-dark-rank.png`. Weekly completed trades and session volume, no prize offers or weekly issuance. |
| Wallet marks | Fixed | `before.png` and `390-light-logos.png`. Ten frames per configuration. Sheet identity and both crop offsets are verified after decoding. |

File names in the matrix are relative to [evidence/19](evidence/19/). The fully funded buyer's LIT, ENA and SHIB quote was $100.72. The running checkout returned four signatures in `P13.log`. A second tap did not duplicate the legs. Separate scenarios verified the two ineligible Solana wallets, the already-filled cart with a reserve, and a six-second top confirmation. No native holder number was substituted. The evidence replay validated 65 maps, 1,260 wallet profiles and all 307 links against the supplied records.

## Home and wallet timing

Level-6 independent resource compression totals **164,770 bytes** on each offline entry and **161,846 bytes** for the hosted resource list. The HTTP browser observed **162,247–162,247 encoded body bytes** across six cold loads, including 393×852. The 165,000-byte target refers to gzip payloads. The browser's larger transfer field also includes network overhead. The initial script alone is 65.9 KB compressed. See `evidence/checks/initial-bytes.json` and `evidence/19/http`.

| Measurement | n | min | mean | p50 | p90 | p95 | p99 | max | under 50 ms |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ms | 256 | 14.2 | 18.37 | 17 | 21.9 | 24.6 | 38.3 | 48.4 | 256 |
| toFrameMs | 256 | 15 | 19.36 | 17.9 | 23.1 | 26.1 | 39.7 | 51.3 | 255 |
| layoutMs | 256 | 15.1 | 19.4 | 18 | 23.1 | 26.1 | 39.9 | 51.5 | 255 |

Measurements are milliseconds from selection of a persona. The first row ends with DOM and layout committed. The last includes the following frame's layout and verification of all 12 Popular charts. Every complete sample checks the actual first-card scroll offset. The picker-opening interaction is separate. Four repetitions cover all 16 choices at 390×664 and 390×844 in each theme. Restarted 1 incomplete sequences with 13 additional observed taps. These are in `evidence/19/incomplete` outside the balanced sample. Their worst observed layout was 25.2 ms and 13 were under 50 ms.

The earlier run encountered two browser interruptions. It recorded 238 choices, 235 under 50 ms including layout, median 20.1 ms, p95 36.2 ms, maximum 96.9 ms. Raw measurements are in `evidence/19/pressure`. Those misses remain part of the record even if the balanced run is faster. This is not a guaranteed sub-50 ms result on every device.

Across the complete run and both sets of interrupted-run observations, 503 of 507 recorded chart layouts finished in under 50 ms. The one slow sample in the complete 256 was the Recovery wallet (`trouble`) on the short phone in light mode. The worst case is still open. The runner includes cache reuse, normal scheduling and a layout read. Host load may have differed from the Pass 18 benchmark.

## Handoff

`check.py --write` regenerates the locked manifest. `check.py`, the supplementary verifier and all SHA-256 entries are checked on an extracted copy. The SHA list omits itself and the manifest to avoid circular hashing. The manifest covers the SHA list. The kit includes both compiled and editable builds. The local READY result applies to the package only. See [outstanding boundaries](Pass19-OPEN-ITEMS.md).
