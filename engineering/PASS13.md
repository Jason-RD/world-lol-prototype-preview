# Pass 13 · Engineering map

The distribution runs from disk. The supplied inputs are preserved under `inputs/`. The store source lives in `source/` and the compiled storefront lives in `store/`. The earlier routing and money rules are documented in [PASS12.md](PASS12.md).

## How the shopper changes Home

| Responsibility | File under source | Behavior |
|---|---|---|
| Demo, connect, disconnect | src/lazy/demo.js, src/core/shell.js, src/core/who.js | Six groups, all sixteen IDs, sample connect as buyer. A demo selection restores initial balances and history. |
| Rules adapter | src/lazy/personal.js | Imports the supplied engine and persona fixture, merges runtime holdings by asset group, and computes preferences locally. The profile is invalidated by a wallet, holdings, pending rewards or region change. |
| Home | src/core/rows.js, src/core/pulse.js, src/lazy/market.js | Preserve the chart area. Apply the plan to the row program, existing subtitle slot, window and view. Personal defaults yield to a saved arrangement. Market opens first, Popular follows. Keep shopping appears for a visitor with history. |
| Amounts | src/core/parts.js, src/core/shell.js | Active preset tiers follow the engine. Explicit local amounts and bundle weights leave the global amount intact. |
| Merchandise | src/lazy/shop.js, src/lazy/personal.js | Apply eligibility and wallet ownership before drawing offers. Fall back to affordable local packs. Preserve the opt-in step before leveraged products. |
| Payment | src/lazy/checkout.js, src/shared/quote.js | Pay with and Change keep the existing routing logic. A low-gas hint reflects the actual funding source. Native BNB uses the existing funding asset ID. A token can fund an order without being available as a purchase. |
| Holdings | src/lazy/yours.js | Keep sample-only assets outside the spendable list. Avoid invented cost bases. |
| Intel | src/core/api.js, src/lazy/coin.js, src/lazy/ptok.js, src/lazy/intel.js | Only a token detail or wallet route requests the intel module. Classic bundled JS carries the original JSON for offline browsers. Token pages render their chart before requesting the module. |
| Wallet navigation | src/core/nav.js, src/core/search.js, src/core/state.js | Hash routes support Ethereum and Solana lookups. Existing contract search keeps matching tokens. A wallet link opens the address view. History restores pixel position and section state. |
| Styling | css/zzzz13.css | Deferred responsive panels, profile picker and scoped wallet layout. |

## Tradeoffs carried into the code

- The canonical storefront JSON includes the provided personalization rules. The bundled pure function still owns style, timeframe, shortlist, pack themes and exposure choice. Store checks own spendability, regional restrictions and eligibility. There is no model request or remote balance lookup.
- The engine returns 10 personalized recommendations. The Pass 12 rail has 12 slots. Keep the qualifying personalized choices first, apply the trading-size floor and fill remaining space from eligible activity. Use the first visible choice in the subtitle. Wrapped BTC, cbBTC and BTC are one ownership group. ETH includes WETH, stETH and wstETH. SOL includes JitoSOL and mSOL. Even small positive balances are excluded.
- Guests retain the original four Home packs and the original global quick-add choices. Connected shoppers get three 50/25/25 packs and wallet-specific amounts. Price each prospective cart with checkout before display. The $102 ceiling applies to the $100 starting packs. A personalized theme may lose a slot if its delivery costs are too high. The replacement is named for its own chain and contents.
- The supplied profile data puts the existing holder in Perps/DeFi, while the switcher specification puts it in Chain-Specific. The picker follows the explicit section 4 grouping. The data, ID and balances are unchanged.
- A pack on an owned asset's detail page uses the most relevant available unowned recipe, favoring the same chain. A wallet-copy pack retains its named assets and weights. If a leg conflicts with the shopper's holdings, the copy control is suppressed and the reason is shown.
- A BTC hedge requires at least $120 of BTC exposure. The model amount is one twelfth of the BTC balance rounded to $5. Where it exceeds remaining order capacity, the control shows only the allowed amount and the text explains the discrepancy. The region gate takes precedence. These are simulations that require review before any real use.

## Evidence and attribution

The [captured packet](../inputs/token-intel/token-intel-pack.json) is the only source for the new activity summaries. For each eligible holder with complete history, previous tokens equal balance minus signed net flow. Changes greater than 1% of the earlier balance classify as Adding or Trimming. Values inside the band are Holding. Incomplete coverage stays Not checked. The share bar includes contracts. Exchange and contract addresses are excluded from activity totals. Transfers alone do not establish trade intent or insider status.

Real wallet portfolios use the supplied visible positions at $1,000 and above with spam, dust and airdrops excluded. Labeled simulations with only shares keep their supplied weights and show missing dollars as unchecked. For the multi-token ONDO address, the top three are matched by token contract, sorted by dollar value and scaled into a $100 basket. The first two lines round to whole dollars and the last takes the remainder. Each tap uses the existing cart and pricing path.

Source links preserve provided URLs. For labels without URLs, the build links to the matching Ensemble or CoinGecko asset and related ETF coverage. X avatars use initials because the capture has no author portraits. The summary is the supplied draft with an as-of stamp. A promotional sentence is elided from a captured post. Restricted mode uses “Upside view” and “Downside view” to avoid confusion with token names.

## Deployment boundary

The input describes upstream collection and refresh triggers. This candidate contains the local reader, deterministic filters, holder calculations and complete demo routes. No paid data request, background model job, telemetry upload or wallet transaction runs. See the [open items](../Pass13-OPEN-ITEMS.md) before adapting the reader for live services.
