# world.lol · Round 4 Pass 11 candidate

Dec 25, 2026 · Offline Chromium · Demo transactions only

**All 39 automated checks passed in every paired run. Physical check 28-M remains pending.** No production service, real wallet, signing key or customer funds were used. The preview was unchanged.

## Execution matrix

Each run exercises one phone viewport alongside desktop. Both phone heights were run in each theme, so desktop was exercised twice per theme. A paired run reports 70 inherited regression results plus the 39 numbered acceptance results. A1 summarizes the inherited suite. These counts describe the harness, not 109 independent shopper journeys. Check 28 covers 28-E emulation only.

| Theme | Phone | Desktop | A1–39 | Total | Exit | Raw evidence |
|---|---|---|---|---|---|---|
| Light | 390 × 664 | 1440 × 900 | 39/39 | 109/109 | 0 | [Log](evidence/checks/light-664-desktop.log) |
| Dark | 390 × 664 | 1440 × 900 | 39/39 | 109/109 | 0 | [Log](evidence/checks/dark-664-desktop.log) |
| Light | 390 × 844 | 1440 × 900 | 39/39 | 109/109 | 0 | [Log](evidence/checks/light-844-desktop.log) |
| Dark | 390 × 844 | 1440 × 900 | 39/39 | 109/109 | 0 | [Log](evidence/checks/dark-844-desktop.log) |

Two earlier parallel attempts ended with Chromium renderer interruptions. The interrupted logs are preserved in evidence/checks/renderer-interruption*.txt. We staggered full runs against the same source. There was no failed money, eligibility or safety assertion to waive.

## What changed for shoppers

- **Phone Cart.** Home · Shop · Perps · Cart · Your coins. The empty tab says Cart. After an add it shows count and dollars. LOL stays in the header and Your coins. The temporary add confirmation supports Undo, checkout and dismissal. Its six-second timer pauses during interaction. Expiry leaves the cart intact.
- **Home.** Market, Popular, Perp Tokens, Buy 3 as a pack, The meme board, Moving both ways, What whales are doing, Blue chips. Keep shopping returns below Market when history exists. Cold 390 × 844 Home measured 4,901 px. First chart positions measured 258 px on phone and 204 px on desktop for Home, 219 px and 190 px for Shop.
- **Quick look.** Sweeping across desktop cards opens nothing. Clicking Quick look or using Space opens the preview. A 7D selection persisted through preview and coin detail. Back and sheet dismissal checks separately exercised route and scroll restoration.
- **Fixed controls.** On the 664 px viewport, after seven seconds scrolled Home used 108 px (16.3%), Cart 124 px (18.7%) and Checkout 116 px (17.5%). The desktop measurements were 72 px (8%). The limit is 20%.
- **Evidence.** [Supplemental interaction measurements](evidence/checks/interaction-extras.json) include 360 px phone width, the hover timer, sheet flicks and preservation of a selected Ethereum destination. [Screenshots](screenshots/) cover the requested size and theme combinations.

## Matched Pass 10 controls

All 21 targeted probes failed on the supplied Pass 10 baseline and passed on the packaged Pass 11 behavior. The probes cover reproduced defects rather than requiring unrelated checks to fail. On the short phone Pass 10 still used 195 px of fixed controls seven seconds after Add. Its tray took the tap meant for the pack. Pass 11 reduced that to 108 px and the same probe hit the pack. [Paired observations](evidence/checks/negative-controls.json) · [Readable log](evidence/checks/baseline.txt).

The baseline was the available Pass 10 archive with SHA-256 `a19b384c1679baa9937d173f2c934565ad9fd14696ae7c72d1e2bc9f55ba34b3`. Its identity with deployed commit `0efc292` was not independently verified. The [source patch](engineering/pass11-source.diff) was replayed on a baseline copy and the resulting source and formula files matched.

## Checkout evidence

A supplementary funded-buyer run at 390 × 844 light completed **12 simulated receipts**. The browser followed the order and signing flow, then advanced the demo settlement clock. All receipt lines reached done. [Receipt observations](evidence/checks/purchases-receipts390-light.json) · [Short log](evidence/checks/receipts.txt).

| Home pack | Demo total | LOL |
|---|---:|---:|
| Three majors | $100.80 | 25 |
| Solana starter | $100.28 | 25 |
| AI trio | $100.71 | 25 |
| Meme trio | $101.03 | 100 |

The other paths covered completing a pack, iVOL, the ENA companion, VOL, a related Perp Token, pack editing, aisle entry and the typed list. Funding changes route costs. These values use the funded fixture.

For `sol 100, eth, wif 25` the displayed bill reconciled to **$151.02**. The basket was $150, with $0.56 displayed store fee, $0.10 network and $0.36 bridge. Internally $125 × 0.25% plus $25 × 1% gives $0.5625. Computing the rebate before currency display rounding preserves **56.25 LOL**. The four-slice Ethereum example showed 4 × $0.07 = $0.28 in network estimates. These are demo inputs.

## Check index

All rows below passed in the four logs above. A30 and A36 cover the routes and controls enumerated by the harness. Physical keyboard, long-press and scroll behavior still need [28-M](evidence/device-check-28.md).

| Check | Tested behavior |
|---|---|
| 1 | Pass 9 regression suite |
| 2 | 26 first-chart bounds |
| 3 | Layout, first-load budget and browser health |
| 4 | Basket totals and reward |
| 5 | Shelf sequencing |
| 6 | Owned exclusion |
| 7 | Popular stays put and increments |
| 8 | Trade sizes and exclusions |
| 9 | SOL starter quote |
| 10 | Home cost cap |
| 11 | Pack visibility |
| 12 | Companion matrix |
| 13 | Atomic pack, merge, undo and named refusal |
| 14 | Excluded products |
| 15 | Reference integrity |
| 16 | Exposure first |
| 17 | Per-token first add and repeat |
| 18 | BTC-only hedge |
| 19 | Restricted suppression |
| 20 | Three locked products |
| 21 | Positive and capped cues |
| 22 | Price paths and copy |
| 23 | GRIFFAIN consistency |
| 24 | Missing catalog entries |
| 25 | Plain subtitles |
| 26 | Small-order prompts |
| 27 | Offer and checkout paths |
| 28 | 28-E emulated hold only · device sign-off outstanding |
| 29 | fixed chrome + confirmation (42 assertions) |
| 30 | accessible purchase targets (150 assertions) |
| 31 | reload / Back (4 assertions) |
| 32 | sheet history (24 assertions) |
| 33 | scroll / context (8 assertions) |
| 34 | sheet pulls (4 assertions) |
| 35 | Quick look (9 assertions) |
| 36 | tap areas + Shop (19 assertions) |
| 37 | transaction integrity (28 assertions) |
| 38 | search + runtime formula (14 assertions) |
| 39 | replacement contracts (4 assertions) |

## Reproduce

1. Extract the entire archive. For shopping, open pages/home/phone.html or pages/home/desktop.html directly. For testing, use Node 24 and install dependencies with `npm install` and `npx playwright install chromium` in source/.
2. From the package root run `node pass11-acceptance.js`. For one paired run use `THEME=light HEIGHT=664 CAPTURE=1 node pass11-acceptance.js`. Substitute dark and 844 as needed. Set CHROME_BIN for a local browser. Actual environment used Node 24.24.0, Playwright 1.63.0 and Chromium 133.0.6943.0.
3. Run `sha256sum -c SHA256SUMS.txt` before making changes. The manifest excludes itself. The editable build runs with `npm run build` inside source/. [Build output](evidence/build.log) measured 164.5 KiB compressed first load, including initial data, styling and HTML, within the brief’s 170 KiB script ceiling.

See [open items](Pass11-OPEN-ITEMS.md) for the NAV fallback, eligibility and safety limits, configuration reconstruction, quote assumptions and Formula v1.1 guardrails. This candidate does not authorize real purchases.
