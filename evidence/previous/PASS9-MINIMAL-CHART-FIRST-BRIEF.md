# world.lol Round 4 Pass 9 — Minimal, Chart-First Redesign Brief (Direct from Founder)

**Base build:** Round 4 Pass 8 candidate (`79231b7`, 46/46 acceptance light & dark).

## Founder Direction (Dec 24, 2026 — Highest Priority)
Jason reviewed the Pass 8 screenshots and gave a sharp, decisive UX reset for storefront cards and above-the-fold layouts:

1. **90% of visual space = clean charts + core trading metrics.**
   - Storefront pages (Home, Category aisles, Chain aisles) must feel ultra-clean, high-signal, and uncluttered — zero junk, zero repetitive filler text.
   - Each card should let the **chart dominate the tile**, paired cleanly with only the essentials a real crypto buyer wants at a glance:
     - **Clear chart with readable price + timeframe context** (e.g., current price + high/low or start-to-now price cue and active timeframe label like `24H` / `7D` / `30D` / `1H`, subtle and uncluttered so you actually know what you're looking at).
     - **Percent change** (for the active filter timeframe).
     - **Volume** (24h or active timeframe).
     - **Liquidity / pool size**.
     - **Relative growth / pace over the active filter timeframe** (clean, scannable, no verbose prose).

2. **Remove the giant single-token hero headline above shelves.**
   - Cut the oversized single-token text block (e.g. giant `ENA +5.6%` / `BTC +3.3%` headline) that sits above the opening shelf and wastes prime above-the-fold space.
   - Keep the shelf header tight, minimal, and functional (aisle title + timeframe tabs + view switcher + compact filter controls) so the opening chart tiles start immediately above the fold on both phone (`390×844`) and desktop (`1440×900`).

3. **No warning chips or repetitive clutter on homepage / storefront cards.**
   - Remove `"Can be paused"`, `"Can be frozen"`, `"Unchecked"`, `"1% fee"`, and repetitive route/warning pills from homepage and storefront opening cards.
   - Established, sell-tested coins like `ONDO`, `RENDER`, `LDO`, and `KITE` must **not** carry warning chips or be hidden from Home just because their contract has an institutional pause/freeze switch (the same standard feature USDC and USDT have).
   - Move contract facts (pause/freeze notes, verification details, fee rate, delivery chain details) cleanly onto the **coin detail page** (`#/coin/...`) and **checkout breakdown**, where buyers expect full facts without cluttering browsing.
   - Keep hard safety gating under the hood: coins that fail the sell test or have real honeypot/rug flags stay blocked from opening shelves.

4. **Compact `+` button on cards (no bulky text buttons).**
   - Replace bulky `"Add $25"` / verbose edge-card buttons on storefront tiles with a crisp, compact `+` icon button (in the card corner/edge) that adds the default amount (e.g. `$25`, or increments/shows a clean compact count badge once in cart, with a subtle tooltip/aria-label like `"Add $25 to cart"`).
   - Keep Learn More via clicking the tile itself (no Compare button, no repetitive text buttons).

5. **Above-the-fold filter polish (from Pass 8 audit):**
   - Since established sell-tested coins with institutional pause/freeze (`ONDO`, `RENDER`, `LDO`, `KITE`) are no longer penalized as risky, let the ranking rule surface the genuinely hottest, highest-conviction coins on Home and every category/chain aisle cleanly.
   - Cap 1%-fee memes to at most 1 slot on non-meme chain aisles (so BNB slot 5 isn't a second meme filler).
   - Prefer recognized USD stablecoins (e.g. `DAI`, `PYUSD`, `USDS` if sell-tested) over single-letter `U` on Stablecoins.
   - Keep all Pass 3–8 working protections intact: multi-chain checkout math (`$153.75 / +56.25 LOL`), unified cart/tray/checkout totals (`$28.23` for $25 ENA), red-day resilience (0 empty pages at -4/-6/-10pt), accurate delivery-chain routing, search (`eth` → Ethereum #1, `xrp` handled cleanly), 0 debug leaks, 0 console errors, 0 broken images, 0px horizontal overflow, opaque phone checkout bar, and Demo sell-check in Demo menu.

## What to Deliver
1. **Brief design rationale** (concise, concrete) explaining how you redesigned the card anatomy, chart price/timeframe cues, above-the-fold header, and compact `+` action — ready for Claude to independently review and align on.
2. **Full working Pass 9 candidate build:**
   - `world-lol-R4-Pass9-candidate.zip` (complete offline prototype + source + screenshots at `390×844` and `1440×900`, light and dark)
   - `Pass9-TEST-REPORT.md`
   - `Pass9-OPEN-ITEMS.md`
   - `opening-rows.csv`
   - Updated acceptance script `pass9-acceptance.js` reflecting the new minimal card spec (0 warning chips on storefront tiles, compact `+` button, readable chart price + timeframe cue, no giant single-token headline, while keeping all Pass 8 safety/checkout/red-day/routing/math checks).
