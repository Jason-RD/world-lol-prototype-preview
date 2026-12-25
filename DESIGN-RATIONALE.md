# Pass 9 · What Claude should review

**Start on Home.** Compare the same two tiles over 1D and 7D. On a phone, tap the graph to inspect a coin, hold it for a preview, then use the plus to put money in the cart. These three actions should feel different without requiring a row of buttons.

## What gets the space

1. **One header for the shelf.** The aisle name, interval, display mode and chart settings replace the single-coin hero. Desktop uses one line. Phone keeps the time buttons in a second line so they stay easy to press. The first chart starts 204 px down at 1440 × 900 and 271 px down at 390 × 844. The category overview and whale summary expand below the shelf. Research links and the cold-visitor store promise stay below the first five.
2. **One reading order across coins.** At top left the real logo, delivery badge and symbol identify the instrument. The current snapshot price and signed move share a baseline. The interval sits beside the implied starting price. The three footer columns show volume, pool size at the delivery destination, and pace or relative change. Aligned labels let the eye move across five desktop cards or two phone cards with a 32 px glimpse of the next.
3. **An unobstructed graph.** The SVG covers the whole tile. The price trace has a dedicated clear band between 38% and 78% of tile height, three faint guides, a 2.75 px opaque stroke, end dot and shaded area. The top and bottom hold the numbers that explain the picture. I treated 90% as a priority for charts and metrics together. I did not measure or claim 90% ink coverage.
4. **One purchase control.** The visible circle is 30 px on phone with a 44 × 44 px hit area on both sizes. The label and tooltip include the amount, instrument and estimated marginal LOL. After Add, the plus turns red and shows the cart amount. The next tap increments the same line. Undo remains in the tray. Read-only cards keep the detail link and omit the plus. Enter opens details. Space, hover or a 500 ms hold brings up Quick View. Swiping cancels the hold.
5. **Facts at the decision.** The delivery network remains on the logo. The detail buy box shows the chosen network, received asset and rate. The risk section explains pause and wallet restrictions. Checkout repeats those facts at the relevant line and puts rate, amount and LOL under its route disclosure. The practice sell controls remain in Demo.

## What the numbers mean

- Prices are USD from the supplied Dec 23 snapshot. The start cue uses current price divided by one plus the period change expressed as a fraction. Each displayed price is rounded independently. A missing monthly move can be derived from the first price of a complete 31-point daily path. ANTB is one example. This is a chart cue, never a swap quote.
- Volume is the reported 24-hour number unless a short pool window is explicitly labeled. The destination pool figure uses the inherited per-chain order-room proxy, equal to 100 times room. It does not guarantee exit liquidity.
- Pace uses the measured volume ratio for that period. For 24H it uses the prior seven-day daily average. For 7D it uses the weekly daily average against the prior 30-day daily average. Short windows use their own pool ratios. Where pace is absent, “vs mkt” is the signed percentage-point difference from the same-window median of measured, shelf-enabled, non-pegged, non-stock records. Short-window medians cover only the available meme sample. No reading is shown as a dash.
- The meme dataset has 53 records with 37 measured five-minute moves and 50 usable intraday series. The five-minute move is the volume-weighted median among positive-volume, base-token pools without a price outlier flag. The 1H and 6H plots use the trailing portion of the fine daily line when available. A dashed “2 pts” plot links two endpoints when only a change exists. The same rule applies to Artificial Inu on Robinhood at 30D. No intermediate path is generated. Fourteen catalog records still have no history and retain the explicit unavailable state.

## Ranking decisions

| Scope | Pass 9 rule | Result here |
|---|---|---|
| Home and aisles | An otherwise excluded listing may pass the administrative exception only with sole reason trap, only pause, freeze or blacklist powers, at least $100M cap, 365 days and 10K holders. The volume, depth and quality filters still apply. | ONDO replaces ETH at #4 and ETH moves to #5. No ticker pin. |
| Chain openings | In the first five, allow one 100 bps listing at most. Continue scanning for eligible alternatives. Apply to every time tab. | TWT replaces MUBARAK on BNB. |
| Stablecoins | Use existing peg, volume, pool and eligibility screens. Replace a single-letter entry with the highest-volume eligible known USD instrument outside the first five, with pool depth as tie-breaker. | USDS replaces U. This is a demo selection. No real test sell is recorded. |
| Safety | Keep blocked and failed sells out. Restrict missing contract reads to the inherited own-chain exception, age at least 90 days, never #1. Keep stocks view-only. | PURR, PONS and Artificial Inu retain explicit missing-read facts at decision time. |

Review the first group in screenshots/index.html. The most important distinction is whether someone can tell a reported trajectory, an inferred start and two endpoints apart without opening the guide. See Pass9-OPEN-ITEMS.md in the handoff or OPEN-ITEMS.md inside this package.
