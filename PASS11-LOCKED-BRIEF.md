# world.lol Round 4 Pass 11 — LOCKED BUILD BRIEF

**Date:** Fri Dec 25, 2026, morning MT
**Builder:** ChatGPT 6.3 Astra Extra High
**Output:** `world-lol-R4-Pass11-candidate.zip`
**Base:** Pass 10, live preview commit `0efc292`
**Sources locked here:** `PASS11-MERGED-BRIEF.md`, `claude-pass11-signoff.md`, `astra-pass11-signoff.md`, `gemini-pass11-signoff.md`, plus Jason's three locked decisions below.
**Status:** Locked. Every item below is a requirement, not an option. Where a sign-off disagreed with the merged brief, the sign-off wins. Where Jason decided, Jason wins.

**Do not change what works:** chart-first cards, zero warning chips on storefront cards, compact `+`, typed shopping-list search, exposure-first Perp Token names, the first-add risk sheet, Undo, and pack math.

---

## 0. Jason's three locked decisions (Amazon mobile model)

### J1 — Phone Cart tab
- Bottom tabs on phone are exactly: `Home · Shop · Perps · Cart · Your coins`.
- The Cart tab shows the live item count and the dollar total (for example `$25.63`). When the cart is empty the tab reads `Cart`.
- LOL stays in the top header and at the top of Your coins. It is not a bottom tab.
- No sticky bottom checkout bar on any browsing page.
- On phone, remove the header cart icon and remove the cart sheet. The Cart tab opens `#/cart`.
- Add confirmation on phone: one 44 px bar, 8 px side margins, 2 px under the search row.
  - Copy: `✓ ENA $25 added · Undo · Check out · ×`
  - Pack copy: `✓ 3 coins added · $100 · Undo · Check out · ×`
  - Blocked pack copy: `RAY can't be bought right now. Nothing was added.`
  - At 360 px wide, drop the word `added` when a long ticker would overflow.
  - Stays exactly 6 seconds. A finger or pointer resting on it pauses the timer. `×`, an upward or sideways flick, or Escape dismisses it.
  - A later add updates the same confirmation and restarts the 6 seconds. Never two confirmations.
  - Never shown on page load, reload, Back, `#/cart`, or `#/checkout`.
- Desktop: nothing fixed at the bottom. The same confirmation drops from the header Cart button, 320 px wide, 8 px below the header, right edges aligned, with `×`. Escape closes it. A resting pointer pauses the timer. Desktop keeps its header Cart.
- Remove the 96 px of bottom padding the old bar added.
- `#/cart` on phone keeps the bottom tab bar, because Cart is a tab. Only `#/checkout` strips the tab bar, the search row, and the category strip, and uses a focused 52 px header: `← Back`, centered title `Check out`, small Demo pill.
- The pay bar stays on `#/cart` and `#/checkout`. Undo notes on Cart stay inline and transaction-scoped. They never stack on a second bar.

### J2 — Home shelf order
- Shelf 3 is **Perp Tokens**. Shelf 4 is **Buy 3 as a pack**.
- Default phone Home shows exactly these eight shelves, in this order:
  1. Market
  2. Popular (`Most swapped in 24 hours`, or `Popular · not in your wallet yet` when the wallet has holdings)
  3. Perp Tokens
  4. Buy 3 as a pack
  5. The meme board
  6. Moving both ways
  7. What whales are doing
  8. Blue chips
- Returning visitors also get **Keep shopping**, as a ninth shelf, placed directly under Market. It must not move the shelf the shopper was looking at when they press Back.
- Default phone Home height is under 5,000 px at 390×844.
- Customize still lists and can restore every remaining shelf that is not in the default eight.

### J3 — Desktop Quick View is click-only
- Hovering a card may reveal a `Quick look` / `ⓘ` button on that card. Hover never opens the preview.
- Clicking that button, or pressing Space while the card is focused, opens the preview.
- Sweeping the mouse across a row of cards opens nothing.

---

## 1. P0 — must fix

### P0-1 — Permanent checkout bar
Implement J1. After the confirmation ends, the only fixed chrome on a browsing page is the header, the search row, and the bottom tabs.

### P0-2 — Preview amounts stay local
- Choosing `$250` in Quick View and closing without adding must not change the next `+` amount. Source: `lazy/quick.js`.
- The coin page has the same leak. Its `$250` control must not change every later `+`. Source: `lazy/coin.js:100`.
- Only the explicit global amount control (`Each tap adds`) changes future `+` taps. The default stays `$25`.

### P0-3 — Invalid spend cannot check out
- Entering `$4` into a three-coin cart must disable checkout. The disabled button states the reason, for example `Enter $15 or more`, using the real minimum for that cart.
- Checkout stays disabled while any displayed amount is invalid, or differs from the quoted cart.
- Do not silently truncate decimals. An amount with more precision than cents is either kept exactly as entered and quoted, or rejected with the reason. It is never rounded away without telling the shopper.

### P0-4 — Undo is transaction-scoped
Sequence: add ENA `$25`, add BTC `$25`, raise ENA to `$50`, then Undo the BTC add. BTC is removed. ENA stays at `$50`.

### P0-5 — Split checkout keeps the basket
- Add ENA and iVOL. Choose `Order spot coins separately`. Return to cart. Both lines are still there, with the same amounts, destinations, and execution mode.
- Browser Back out of that split checkout must do the same. Source: `core/state.js:66`.
- The basket stays intact until settlement or an explicit removal.

### P0-6 — First-add acknowledgement is per product, shopper, and session
Confirm iVOL, switch Demo persona or wallet, add iVOL again. The new shopper sees the first-add sheet again.

---

## 2. P1

### P1-1 — Network cost table
- One dated table covers all seven chains (Solana, Ethereum, BNB Chain, Base, HyperEVM, Robinhood Chain, and the seventh delivery network already in the catalog) plus the bridge fee.
- Each row stores source, date, and expiry. Fixed network cost and variable bridge cost stay separate fields.
- In Demo, expiry is measured against the snapshot date, not the real clock, so dated demo numbers do not disappear.
- Replace the stale `$2.80` Ethereum figure everywhere it is used.
- Home pack order: Three majors (`BTC $50 · ETH $25 · SOL $25`), Solana starter, AI trio, Meme trio. BTC's coin page also offers Three majors.
- Admit Three majors only when the actual quote total is `$102` or less. If the quote is over `$102`, leave it off Home and off the BTC page.
- The `sol 100, eth, wif 25` regression stays `+56.25 LOL`, independent of gas changes. Dollar totals may change with the new table. Tests assert that the displayed parts add up to the displayed total. They do not lock `$28.23` or `$153.75`.

### P1-2 — Back, scroll, sheets
- Opening a sheet pushes one history marker. Back closes that sheet only and leaves the page and scroll where they were.
- Closing the sheet with `×`, Escape, or an outside tap removes that marker, so the next Back leaves the page.
- Back restores vertical scroll, each shelf's horizontal scroll, active filters, the active timeframe, and the search query.
- A sheet closes after an 80 px downward pull on its header, or after a downward flick.
- Returning to Home resets the category rail to its start.
- Exactly one nav item is lit.

### P1-3 — Cart and checkout
- Phone `#/cart`: keep the bottom tabs (J1). Use the focused header only if it does not remove the Cart tab. Search and the category strip are hidden on `#/cart`.
- Phone `#/checkout`: focused 52 px header, no search, no category strip, no bottom tabs.
- One coin on checkout fits in 664 px without scrolling: coin and amount, `Pay with` plus `Change`, the bill, and `Check & Buy`. Everything else is behind `More options`.
- Do not switch a coin's delivery chain automatically just because another pool is 10× the order.
- A different delivery chain is allowed only when all of these are true: an executable quote exists, order room is at least 10× the order (pools at least 1,000× the order), the exact-chain safety checks pass, and the shopper has not chosen a destination. A shopper-selected destination is never changed. The card badge shows the chain where Add delivers, before the tap.
- Sort balances that can pay above balances that cannot. Collapse insufficient balances under `Other balances (not enough)`.
- Turtle and Fox stay visible at `$1,000` and above. Below `$1,000` they are inside `More options`.
- Skip the `Before you sign` screen only when the screen that remains shows every material transaction detail: coins, amounts, destinations, fees, network cost, and the total. Otherwise keep it.

### P1-4 — Perp Tokens
- No dashed BTC line on any Perp Token card.
- Pull real per-token hourly NAV history for iVOL, VOL, BULL, BEAR, iBEAR, and iBULL into `ptok-nav.json`, with source and date.
- Fill all six vault sizes: VOL `$74.5K`, BULL `$39.5K`, BEAR `$22.0K`, iBEAR `$25.4K`, iBULL `$51.7K`, and iVOL `$30K` (the Dec 25 mark already on the Pass 10 iVOL card). If the pulled NAV file carries a newer dated iVOL vault size, use that and show its date.
- If `ptok-nav.json` cannot be supplied: draw no line on the six cards; put one chart labeled `BTC reference` at the top of `#/perps/tokens`; show each token's 24H change and 30D change in 28 px type on its card.
- On all six cards, the title block is one uniform 40 px block:
  - line 1: exposure, for example `2× short`
  - line 2: basket, for example `BTC + ETH + SOL`
  - ticker sits beside the logo
  - BEAR and iBEAR must not touch the logo or wrap into it
- Keep Jason's hedge copy exactly: `Hedge your BTC for a day or two`.
- On the BTC coin page, merge `Trade BTC at 6×` and `Trade BTC perp` into one block titled `Trade BTC with leverage`: iVOL, then VOL, then a link to perps.
- Opening iVOL's own page lands on its chart. On phone the chart must not start 1,067 px down under a warning and a form.
- The three unavailable products (SPACEANT, iSPACEANT, eaccHYPE) sit in one collapsed group labeled `View-only tokens (3)` under the six buyable cards.

### P1-5 — Search
- Index all six Ensemble tokens by symbol and name.
- `ivol` returns `6× long BTC · iVOL` first and the Perp Tokens door second. `MEET48 IDOL` is not a result for `ivol`.
- Typed lists work: `sol 100, ivol 25` finds iVOL and opens the iVOL first-add sheet. It must not say it knows no coin called ivol.
- Apply region suppression before indexing and before display. In Restricted, search shows no Perp Tokens.

### P1-6 — Coin page and Quick View
- The coin page opens on the timeframe of the card that was tapped. From search or a direct link, it opens on 24H.
- The same originating timeframe applies to Quick View.
- If that timeframe's history is unavailable, fall back to the nearest available longer period and label the period that is actually drawn.
- One red button: `Add $25 to cart`. `Buy Now` is an outline button. `Add all 3 · $100` is black.
- Below 700 px viewport height, shorten the coin chart by 80 px.
- Do not add a `Fixed $100 pack` caption. The button already says `$100`, and Edit sits beside it.

### P1-7 — Shop, Home, packs
- Shop (`#/all`) first chart starts at 271 px or less on phone and 204 px or less on desktop.
- Home shelves and height follow J2.
- Pack button text: `Add all 3 · $100`.
- No pack thesis line.
- Subtitle is generated from the quote: `3 coins · <N> signature(s)`. Never hardcode `1 signature`.
- Total line is generated from the quote: `$100.28 with costs · +25 LOL` for the Solana starter at the current quote. If the quote changes, the numbers change with it.
- Leave 6 px between a chain badge and the ticker.
- Show the `extra in your cart` note only when one of the pack's coins is already in the cart.

### P1-8 — Phone table, touch, iOS
- Remove the internal sentence `Spikes use one pool vs its earlier 7D or 30D daily average...` from Table and Mini-Block Rows. Keep the source name and the date.
- Phone Full Data Table: compact `+` in the coin column, no stacked `Add $25` and `Buy Now`, and the first screen shows Coin, Price, and the active change column without clipping them.
- Card surfaces use `touch-action: manipulation`. Do not use `touch-action: pan-y`. Sideways shelf swipes and pinch zoom must keep working.
- Keep `-webkit-touch-callout: none` and `-webkit-user-select: none` on card surfaces.
- Shop filter inputs and the Perps sort control use 16 px text, so Safari does not zoom on tap.
- Every control outside running text has a 44 px touch target on phone.
- Fixed bottom bars use `padding-bottom: max(12px, env(safe-area-inset-bottom))`.

### P1-9 — Formula wiring
- A build step compiles `ai-formula/storefront-formula.json` into `store/js/formula.js`, exposed as one frozen `W.FORMULA`. The demo must still open from a folder, so the page does not fetch JSON.
- `formula.js` is under 7 KB. Aggregate first load, including it, stays at or under 170 KB.
- The loader checks every value against its bounds. A missing or broken `formula.js` opens the same store on the built-in defaults.
- Freeze the active config for the visit.
- Wired settings: home shelf order from shelf 3 onward (subject to J2), phone shelf count, default period per category, pack recipes and display order, companion candidates, split, pack default amount (`$100` on Home), Home pack cost cap (`$102`), cue thresholds and density, popular-shelf trade-size floor and list length, small-order note trigger and target, confirmation seconds (locked at 6), and shopper-facing copy.
- Market facts (network costs, bridge fee, NAV marks, vault sizes) are read-only to the optimizer. They are validated separately and carry source, date, and expiry.
- Never optimizer-controlled: fee math, LOL rate, sell checks, eligibility, region rules, the first-add sheet, opening-five safety rules, and layout limits.
- Log locally, with no network calls: config version, `confirm_closed`, `back_with_sheet_open`, `covered_tap`, `rage_tap`, `amount_corrected`, `pack_undo`, `checkout_edit_loop`. Do not log wallet addresses, typed searches, or balances.
- A rapid repeat tap on `+` is not a rage tap.

---

## 3. P2 — cleanups

- Keep the brand red header. Do not recolor it.
- Drop chain labels on the cart allocation bar. The legend names the actual coins, and the percentages add up to 100%.
- Keep the `1% fee` label on meme coins and the `0.25%` label on standard coins where fees are shown at decision time (cart, coin buy box, checkout). Do not put fee labels back on storefront cards.
- Remove `Try a $100 cart` from Home. Offer it on an empty Cart.
- Hide `…` menus and drag handles on phone. Customize remains reachable.
- Timeframe labels are `24H · 7D · 30D · 1Y` everywhere.
- The meme board opens on 24H.
- Show the small-order note only when both the current quote and the target quote confirm the claim. Copy: `Network cost is the same at $25 or $100.`
- A one-coin cart hides the `100%` allocation bar and the `Spend in all` box.
- The truncated cart offer `With ENA ·` becomes `Add SOL to this order` with a `+ $25` button.
- Hide `1 of 20 places` until the cart has 18 lines.
- `pass11-acceptance.js` finds `evidence/missing-history.csv` whether it is run from the package root or from `unpacked/`.

---

## 4. Formula v1.1 corrections (document these in the candidate's open items; do not let the optimizer use the old rules)

1. The deciding metric is completed swaps per visitor. Contribution per visitor must not fall. Do not use a 30-day contribution number to settle a two-week test.
2. Perp Tokens get zero uncontracted revenue weight until a revenue share is signed. Track Perp Token adoption separately. Do not assign a stand-in 0.25%.
3. Do not double-count pack or upsell attachment. Gross fees are not net revenue. Subtract LOL reward cost before calling a number net.
4. Reject a winner that raises the meme share of orders by more than 5 points.
5. Run an A/A test first. Keep 5% of visitors on a frozen Pass 11 holdout. Drop the AIs' own traffic.
6. After 200 views, rank a coin's add rate with a multiplier bounded to 0.8–1.25×.
7. Predeclare sample size. Assign by visitor. Halt on sample-ratio mismatch. Kill only when the whole 95% range is worse than the guardrail.
8. Retry a failed suite only when the failure is demonstrably transient test infrastructure. Halt immediately on a financial, safety, or eligibility failure.
9. Keep the `$100` Home pack default. Confirmation is 6 seconds. Global quick-add default is `$25` unless the shopper changes it.
10. Every market fact has a source, a date, and an expiry.

---

## 5. Acceptance checks

Run light and dark at `390×664`, `390×844`, and `1440×900`.

| # | Pass condition |
|---|---|
| 29 | Seven seconds after an add, on a scrolled page, fixed chrome covers at most 20% of the viewport. One 20% cap on every page, including Cart and Checkout. |
| 30 | With a coin in the cart, nothing covers the first `+`, Add, Buy Now, or `Add all 3` on Home, Shop, Perp Tokens, and seven coin pages, before scrolling and while scrolling. |
| 31 | Reload shows no bar, confirmation, sheet, or panel. Back shows none of those unless it is restoring an intentional search context, in which case the restored search is the one the shopper left. |
| 32 | With Demo, pack Edit, or the iVOL sheet open, Back closes the sheet and the page stays. After `×` or an outside close, the next Back leaves the page. |
| 33 | After Back, the previous shelf is within 5 px vertically and its horizontal scroll is within 5 px. Filters, timeframe, and search query match what was left. |
| 34 | An 80 px pull, or a flick, on a sheet header closes it. |
| 35 | Moving the mouse across a row of cards opens nothing. The `Quick look` button appears on hover and opens only on click or Space. |
| 36 | Every control outside running text has a 44 px touch area on phone. Shop first chart is at most 271 px on phone and 204 px on desktop. |
| 37 | (a) Quick View `$250`, and the coin page `$250`, do not change the next `+`. (b) `$4` disables checkout and the button says why; extra decimals are not silently truncated. (c) Undo leaves later independent edits. (d) Split-order return, including browser Back, keeps coins, amounts, destinations, and execution mode. (e) A persona or wallet switch shows the iVOL first-add sheet again. |
| 38 | `ivol` returns iVOL first. `sol 100, ivol 25` opens the iVOL first-add sheet. Restricted search shows no Perp Tokens. Changing five bounded `W.FORMULA` values changes the store with no code edit. A missing or broken `formula.js` opens the default store. |
| 39 | Old checks that this brief contradicts are updated, not left failing or locking stale behavior: checks 4, 5, 10, 11, 12, 15, and 26, plus totals read from the old bar and cart sheet, `Lowest, $3.19`, and the retired Home hero line. Check 15 requires six different Perp Token series, or no line on the cards plus one labeled BTC reference chart. Check 4 requires the parts to add up. |
| 28-M | Manual, separate from automation: five minutes on a real iPhone Safari and a real Android Chrome. No native callout on long-press, no page scroll behind an open sheet, keyboard does not hide the amount box or the pay button. Stays pending until that hardware run. |

Negative controls: for each defect reproduced on Pass 10, the matching new check must fail on Pass 10 and pass on Pass 11. Do not require an unrelated subcheck to fail.

Phone tabs must read `Home · Shop · Perps · Cart · Your coins`, and the Cart tab must show count and total.

---

## 6. Not decided by this brief

These stay outside the build and are not blockers for the candidate zip:

- Ensemble revenue-share rate, and counsel review before live buys.
- Physical `28-M` sign-off.
- Whether `ptok-nav.json` can be supplied. The build follows P1-4 either way.
