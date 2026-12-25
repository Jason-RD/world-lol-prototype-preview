# Pass 10 · Design rationale

**Scope.** This is a local candidate built on the supplied Pass 9 archive. I accepted the later build brief embedded in `claude-pass10-agreement.md`. I used its product marks and exposures as a dated demo input. Neither its market observations nor the terms of a commercial agreement were verified live.

## One glance, one decision

The Market chart stays first. Price, period and signed move stay together. The pool estimate gets a tilde. The third metric is consistent across the opening cards. Measured pace wins when every card has it. Otherwise the row uses percentage points versus the market median. A missing reading never becomes zero. At most three of five get a short cue. Only positive moves qualify, using matched observations. Volume thresholds precede buy counts, then a matching whale window and rising volume. A current position snapshot alone cannot establish what whales bought over a day.

A shorter ticker on phone keeps its name to distinguish a coin such as AI from the category. A compact plus has its own target. Tapping the rest opens details. Desktop hover, keyboard Space and a phone hold reveal Quick View. Contract facts stay at the decision point. Hard stops still block purchase. See `source/src/core/tile.js`, `chart.js`, `pulse.js` and `source/src/lazy/quick.js`.

## What comes after Market

| Order | Shelf | Reason |
|---|---|---|
| 2 | Most swapped in 24 hours / Popular · not in your wallet yet | Broaden discovery beyond the opening five. The eligible pool comes from the snapshot, with a $50 average trade minimum, falling to $25 only if fewer than five remain. Exclude $1+ held across networks and the initial cart. Sort by swap count, DEX dollars, depth and ID. Freeze while adding so a repeat tap hits the same coin. |
| 3 | Perp Tokens | Explain exposure before the ticker. Omit the entire shelf in Restricted. |
| 4 | Keep shopping | Returning shoppers only. No empty heading. |
| 5 | Buy 3 as a pack | A priced, editable cart saves three separate searches. Includes spot assets only. |
| 6–10 | The meme board, Moving both ways, A faster week, What whales are doing, Blue chips | Alternate themes and chart formats without another hero. Existing shopper customization takes precedence. |

The Home pack ceiling applies to the estimated cost of an independent $100 order. The pack stays at $100 when the single-coin amount changes. The editor allows $50, $100, $250, custom dollars, equal weights and removal. Whole-dollar splits allocate any remainder to the first asset. Cart merges preview the incremental cost. Eligibility, destinations, capacity and line limits are checked before committing the combined change. Undo restores the prior amounts and destinations in one action.

### How the pack is chosen

The viewed asset starts at $50. Two $25 companion slots prioritize compatible, unheld products with measured history, sufficient room and destination gas at most $0.25 per line. The cap uses destination gas. The complete quote includes shared gas, bridges and other applicable costs. BTC’s ETH-on-Base candidate fails the snapshot chain check. ETH only has an Ethereum listing here, so HYPE fills the slot. No route is fabricated.

The engine in `source/src/shared/quote.js` supplies the estimate and the checkout amounts, including fractional cents. Net change to a cart can differ from a standalone pack because funding and shared routes change. The funded buyer can get the AI trio for $100.71 where the disconnected estimate is $100.72. Quotes are recomputed. No API call or real transfer is made.

Under cart lines the order of preference is a missing Home pack coin, then a BTC long after demonstrated Perps interest, then a compatible companion for the biggest line. Never stack the offers. Checkout is reserved for funding, the agreed order, costs, safety and delivery. Small orders can show unchanged gas only after re-quoting the $100 alternative. The bridge remains a separate, variable cost.

## Perp Tokens

The six exposures come from the Dec 25 brief. Tick direction cannot be inferred from the names. iBEAR is 2× long BTC, ETH and SOL. iBULL is 3× short BTC and HYPE. A measured BTC path with an explicit BTC period is context only. NAV and its date are printed separately. No fake NAV series, current product return or invented vault size is shown. The available 30-day marks are clearly labeled. The first intent to add or buy each exposure includes a direction example, the 30-day and since-Sep-30 changes, and the possibility of total loss.

The BTC hedge requires actual wallet BTC of $120 or more. The suggested amount equals one twelfth of the holding, rounded to $5. At the stated 6× target this approximates half the initial exposure in the opposite direction. The copy makes the short horizon and drift explicit. The cart is excluded. No blanket VOL pitch is used. A Perp Token earns no LOL under the supplied zero store fee. The Ensemble deposit cost is inside the quoted shares. Slow spot orders have a separate-order path.

New components and actions live in `source/src/lazy/shop.js`. Paint and responsive behavior live in `source/css/zshop.css`. The new module loads after the initial Home render or on demand for a dependent route. This keeps the pre-rendered opening independent of the quote and product modules.

## What to measure on a later preview

Track unique sessions that open a pack, edit, add, undo, reach review, and settle all lines. Separate repeat plus taps from unique orders. Check abandonment after the first loss sheet, error recovery, route price drift and accidental removals. Segment by wallet state, device and region. No conversion lift or revenue is claimed from a local simulation.
