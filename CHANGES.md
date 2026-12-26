# Changes from Pass 18

The starting point is the verified Pass 18 ZIP. See `evidence/19/before.log` for observations on the running build before editing.

| Finding | Previous behavior | Pass 19 |
|---|---|---|
| Fair launch | Insider language conflicted with the unlock rule. | The requested sentence is verbatim in `source/src/lazy/lol.js`. The neighboring text distinguishes the locked starting pool and the restricted half of each daily unlock, as specified in the Dec 23 kit's LOL rules and `source/src/lazy/ledger.js`. |
| Wrapper data | The source was identified but an unrelated concentration summary appeared above it on BTC and ETH. | `intel.js` and `coin.js` retain the named, sourced WBTC, WETH and WSOL observations. No native inference, concentration badge or simulated seller row on these real token pages. |
| Historical views | The market wording was already neutral. The simulator selected the longest window. | `simulator.js` and the separate BTC desk show 24H first. Four equal controls select the history. Historical NAV is labelled by window. The BTC, ETH, SOL and HYPE product descriptions remain factual. |
| Capacity | Full-wallet presets exceeded the vault limit outside the VOL hedge. | `vol-policy.mjs`, `money.js`, `cart.js`, `shop.js`, `ptok.js` and `checkout.js` enforce limits before and after adding. The desk validates purchases in `prod-kit/perps/backend`. A stale cart must be corrected before continuing. |
| Leaderboards | Weekly examples displayed unapproved awards. | `gc-view.js`, `godcandle.js`, `perps-service.js` and the practice desk use trading activity. Fee rebates remain separate. |
| Logos | Wallet CSS shrank a whole 4×4 image sheet inside one frame. | `zzzzz15.css` constrains the 32 px frame and leaves its 128 px sheet at the intended scale. The ten rendered cells are recorded for each viewport and theme. |
| Pack | The button advertised only the principal. | `Shop 3 of their coins` uses the quote for the merged basket. The visible total includes any reserve. The quoted total may change with funding, wallet or cart contents. Only eligible coins enter the order. |
| Confirmation | Bottom notices obscured information. | Top, nonblocking notices in the storefront, quick practice and integrated desk clear after six seconds. |
| Home | Additional chart insertion and a redundant rail scan on the next frame. | Synchronous chart fragments, cached paths for immutable input series and keyed nodes preserve the actual twelve charts and scroll position reset. |

## Snapshot order limits

For each active Ensemble token, round the 10% limit **down** to whole $10 steps. Subtract outstanding use and cart reservations before offering another add. A remaining amount below $10 cannot be added. The figures below are before deductions. The live production host needs current provider capacity.

| Token | Dec 25 size | Limit |
|---|---:|---:|
| VOL | $76,437.24 | $7,640 |
| iVOL | $28,878.90 | $2,880 |
| BULL | $38,777.20 | $3,870 |
| BEAR | $22,129.59 | $2,210 |
| iBULL | $53,094.56 | $5,300 |
| iBEAR | $25,108.69 | $2,510 |

The brief used the displayed $28.9K. The actual iVOL record permits $2,887.89 before rounding. Offering $2,890 would exceed that by $2.11.

---

# Changes from the Pass 17 master

| Surface | What changed | Files |
|---|---|---|
| Token and wallet | Lane 5 replay, UTC source lines, distinct wrapper and native reads, selectable balances, transfer drill-down, labeled address filter, six-chain rankings, exact amounts and source-aware wallet navigation | source/src/shared/atlas18.js, atlas17.js, source/src/lazy/intel.js, source/css/zzzzzz18.css |
| Home | The initial core uses the existing symbol sheet. Fully diluted valuations load on demand, repeated pool-age fields use a lossless sentinel and the frame helper is minified. The served guest entry derives the first four shelves and retina marks from this store. Scrolling, searching, opening a control or any saved session activates the full catalog. | source/tools/build.mjs, home.mjs, intent.js, engineering/frame-source.js |
| Wallet switch | Blur the picker before removing its focused node, reuse the Popular rail, avoid an unneeded header measurement and commit the first three full tiles immediately. The remaining cards have working names, prices, links and add controls at commit and gain full charts on the next animation frame. Check the second timing column before drawing conclusions about paint. | source/src/core/state.js, nav.js, tile.js, pulse.js, source/src/lazy/personal.js, shop.js |
| Perps | Markets and the original BTC practice flow remain accessible. The added desk uses Lane 6’s persistent mount, funding, copy drawer, prize rules, six NAV charts and spot-cart bridge. The desk has a compact phone header. Gradients support the RGB theme. | source/src/lazy/desk.js, perps.js, perp.js, coin.js, shop.js, source/css/perps.css, prod-kit/perps |
| Guardrails | A consent sheet that still displayed hypothetical and historical percentage gains now describes daily exposure and loss risk. The VOL policy accounts for held and pending amounts. Desk order and checkout quotes validate capacity again. | source/src/lazy/shop.js, pay.js, checkout.js, source/src/core/money.js, prod-kit/perps |
| Delivery | Reproducible standalone Demo, snapshot gate, home generator, compiled assets, paper service, HTTP and WebSocket contracts, source and tests. | prod-kit/, start-demo.mjs, evidence/18/ |

The earlier wallet lists remain available for their dated flows. The newer map links have a chain, complete address and asset context. Source dates travel with each observation. A balance in a ranked sample alone cannot establish an account’s total portfolio or qualify it for a basket.
