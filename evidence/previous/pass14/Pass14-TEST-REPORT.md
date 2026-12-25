# Pass 14 · Verification

**Dec 25, 2026 · Offline candidate · Chromium 133.0.6943.0, Playwright 1.63.0, Node 24.24.0.** These are prototype checks. Buying is simulated. There is no deployment, live source verification or physical phone sign-off.

## Browser acceptance matrix

| Theme | Touch viewport | Paired desktop | Inherited | Pass 14 | Result | Exit |
|---|---|---|---:|---:|---|---:|
| Light | 390×664 | 1440×900 | 143 | 21 | [164/164](evidence/checks/matrix/light-664-desktop.log) | 0 |
| Dark | 390×664 | 1440×900 | 143 | 21 | [164/164](evidence/checks/matrix/dark-664-desktop.log) | 0 |
| Light | 390×844 | 1440×900 | 143 | 21 | [164/164](evidence/checks/matrix/light-844-desktop.log) | 0 |
| Dark | 390×844 | 1440×900 | 143 | 21 | [164/164](evidence/checks/matrix/dark-844-desktop.log) | 0 |

The four runs cover six distinct viewport and theme combinations. Desktop repeats once per phone height in each theme. This is the same 164-check suite run four times. The inherited 70 results and A1–A73 are retained. The gallery has 298 review captures, 50 per phone variant and 49 per desktop theme. Visual inspection was selective.

| Checks | Evidence |
|---|---|
| A74–78 | Guest presets, manually selected 1H change labels and values, two 1H profiles, BTC headline, independent phone timing logs. |
| A79–86 | Lazy module boundary, 25 scopes × 4 windows, mutation of a volume input, wallet change, persisted ordering, mouse drag and keyboard move, reset, cart action, category sync. |
| A87–92 | Paper hub navigation, six active instruments × four supplied periods, positive and negative BTC weights, invalid amount recovery, 20 dated rankings and matching detail controls. |
| A93–94 | Region gate, page errors and viewport width. |

## Phone switch benchmark

The timing harness runs separately to avoid making the browser compete with other matrix jobs. Both runs use the real Demo selector and 16 Playwright taps at 390×844 with touch, offline mode and reduced motion. Timing starts at the wallet button's captured click. It ends after the dialog closes, selected identity changes and a forced layout reads the opening controls and Popular heading. The next animation callback is a separate measurement. A78 validates the raw logs in each paired run.

| Run | Wallet changes | Median through layout | Slowest through layout | Slowest next callback |
|---|---:|---:|---:|---:|
| [Light](evidence/checks/switch-light.jsonl) | 16 | 28.05 ms | 37.9 ms | 39.1 ms |
| [Dark](evidence/checks/switch-dark.jsonl) | 16 | 27.4 ms | 32.4 ms | 33.2 ms |

Every sample retained the same Popular section and contained 12 picks. The renderer reuses keyed nodes, short-circuits equal subtrees, computes each page layout once per draw and avoids a duplicate island pass. During a top-of-Home phone switch, visible rows, the first eight table records and on-screen columns take priority. Horizontal columns and offscreen sections follow on animation frames or intersection. These timings measure the initial visible redraw, not touchscreen hardware, the operating system's compositor or completion of work outside the viewport. One pass per wallet per theme is a regression measurement, not a latency guarantee.

## Load and coverage

- [Critical bytes](evidence/checks/initial-bytes.json) count Home HTML and directly referenced JS and CSS separately compressed at gzip level 6. Both Home entries measure **168,781 bytes**, +675 from the reported Pass 13 baseline, leaving 1,219 bytes to the decimal 170,000 threshold. The store-only entry measures 165,434. These figures exclude assets and deferred work. The prototype schedules the inherited shop module after the first frame. Navigation or proximity loads discovery, the simulator and intelligence separately.
- The original Home chart begins at 204 px desktop and 258 px phone. A5 initially failed because the phone reserved too much offscreen row space. The final build uses 318 px per unmeasured secondary shelf. The cold phone measured 4,799 px in the focused check. No inherited threshold was lowered.
- [Supplementary row sweep](evidence/checks/row-sweep.csv) drives 25 pages × 4 periods × 2 surfaces. The script visits the actual hash routes, invokes each window button, scrolls to the last row and requires first and last cards to mount. The two surfaces are dark 390×844 and light 1440×900. The broader A80 calculation runs on all matrix surfaces. Each spot program contains 27 or 28 rows and each Ensemble program 20.
- [Production module tests](evidence/checks/prod-kit.tap) cover 29 cases. The route adapter checks stale and unaffordable quotes, unexpected destinations, prompt uniqueness, split sources and malformed totals. Other tests cover wallet identity, consent and eligibility boundaries, unknown holder data, unsafe URLs, ranking and BTC basket calculations.
- [Simulation](ai-formula/SIM-100K-REPORT.md) uses one seeded 100,000-visitor cohort and paired counterfactuals. It captures actual shelf positions and candidate sets once per persona. No commercial outcome was measured. See the explicit null and placement controls.

## Reproduction

Extract the entire archive and keep the root directory intact. Install development dependencies from source/package.json and a compatible Playwright Chromium. CHROME_BIN can point to an installed executable. No installation is needed for normal browsing or the module tests.

~~~sh
(cd source && npm install && npx playwright install chromium && npm run build)
node evidence/initial-bytes.cjs
THEME=light node evidence/switch.cjs > evidence/checks/switch-light.jsonl
THEME=dark node evidence/switch.cjs > evidence/checks/switch-dark.jsonl
CAPTURE=1 node pass14-acceptance.js
node evidence/row-sweep.cjs
node evidence/collect-exposures.cjs
node ai-formula/sim-100k.mjs
(cd prod-kit && node --test)
~~~

Set THEME to light or dark and HEIGHT to 664 or 844 for one paired run. Verify SHA256SUMS.txt before any command that regenerates evidence. For remaining gates see [Pass14-OPEN-ITEMS.md](Pass14-OPEN-ITEMS.md).
