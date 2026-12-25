# world.lol Round 4 Pass 11 — independent audit

**When:** Fri Dec 25, 2026, morning MT  
**Candidate:** `next-pass/master-pass11/world-lol-R4-Pass11-candidate.zip`  
**Verdict:** **Do not deploy.** The candidate's own suite passes, and the sticky checkout bar is gone, but two locked shopper requirements still fail: the phone Full Data Table clips the active 24H column, and a holder wallet still sees `Most swapped in 24 hours` instead of `Popular · not in your wallet yet`. Physical device check 28-M is still pending. Demo only. Live preview was not changed.

## 1. Package integrity

| Check | Result |
|---|---|
| ZIP size | 31,497,621 bytes |
| ZIP SHA-256 | `8997c5b2c2e2a1c33fd1d8ca1c77e1427174529a9c332151d06f23e431ac17e7` — matches the stated hash |
| `unzip -t` | No errors detected |
| Unpacked vs ZIP | `diff -rq` found 0 differences |
| `SHA256SUMS.txt` | 1,707 of 1,707 files OK |

## 2. Candidate acceptance suite

Run from inside `unpacked/`, offline Chromium. Each paired run is phone plus desktop. ChatGPT's 109/109 is the harness count (70 inherited + 39 numbered), not 109 shopper journeys.

| Theme | Phone | Desktop paired | Result |
|---|---|---|---|
| Light | 390×664 | 1440×900 | **109/109**, exit 0 |
| Light | 390×844 | 1440×900 | **109/109**, exit 0 |
| Dark | 390×664 | 1440×900 | **109/109**, exit 0 |
| Dark | 390×844 | 1440×900 | **109/109**, exit 0 |

Logs: `pass11-simulation/acceptance/`.

A passing harness does not override the independent failures below. The suite does not catch the clipped 24H table column or the holder Popular label.

## 3. Locked-brief results

| Requirement | Result | Measured |
|---|---|---|
| J1 / P0-1 No sticky bottom checkout bar after one add | Pass | After ENA +$25, fixed chrome is header + top confirmation + bottom tabs. After 6 s, only header and tabs remain. |
| Confirmation copy and placement | Pass | `✓ ENA $25 added · Undo · Check out · ×`, top 104 px, height 44 px. |
| Confirmation lasts 6 seconds | Pass | Visible at 5.67 s, gone at 6.18 s. |
| Reload / Back do not bring confirmation back | Pass | Reload kept cart `1 $25.50` and showed no confirmation. |
| Phone tabs `Home · Shop · Perps · Cart · Your coins` | Pass | Empty tab reads `Cart`. After one add: `1 $25.50`. |
| LOL stays in header and Your coins | Pass | Cold header shows `Earn LOL`. After add the chip reads `+6.25` with aria `+6.25 LOL in this cart`. Your coins (`#/portfolio`) shows LOL rewards. Phone header cart button is 0×0. |
| P0-2 Coin page $250 does not change next + | Pass | After choosing $250 on Bitcoin, next SOL + added $25. Global amount stayed 25. |
| P0-2 Quick View $250 does not change next + | Pass | Desktop Quick View $250, Escape, next BTC + added $25. |
| P0-3 $4 disables checkout and says why | Pass | ENA set to $4: both checkout buttons disabled and read `Enter $5 or more`. The $5 floor is the per-coin minimum. |
| P0-3 Extra decimals not silently truncated | Pass | ENA `25.555` stayed in the field. Checkout disabled and read `Enter dollars with up to 2 decimals`. Cart quote stayed $25 until accepted. |
| P0-4 Undo is transaction-scoped | Pass | Add ENA $25, add BTC $25, raise ENA to $50, Undo BTC. Result: ENA $50 only. |
| P0-5 Split checkout keeps basket, including browser Back | Pass | ENA + iVOL, `Order spot coins separately` shows only ENA and `Your original cart is saved`. `Return to cart` and browser Back both restore ENA $25 and iVOL $25. |
| P0-6 First-add sheet returns after persona switch | Pass | Confirmed iVOL, switched to buyer, added iVOL again. Sheet returned. |
| Back closes Demo sheet and stays on page | Pass | Demo sheet open, browser Back closed it, hash stayed `#/`. |
| Back restores shelf position, sideways scroll, timeframe | Pass | Before: scroll and popular rail left 171, shelf top −79, 7D pressed. After Back: rail left 171, shelf top −79, 7D still pressed. |
| Back restores search query | Pass | Search `ondo`, open Ondo, Back. Query `ondo`, suggestions open. |
| `ivol` search | Pass | First result `6× long BTC · iVOL`, then `Perp Tokens`. No MEET48. |
| Typed list `sol 100, ivol 25` | Pass | Opens the iVOL first-add sheet. Does not say the coin is unknown. |
| Restricted `ivol` shows no Perp Tokens | Pass | Result is `MEET48 IDOL`. No Perp Token. Odd match, but the suppression rule holds. |
| One-screen checkout at 390×664 | Pass | Coin, Pay with + Change, bill, and pay button all on screen. Focused header `‹ Back · Check out · Demo`. No bottom tabs. |
| Coin page opens on tapped period | Pass | Home set to 7D, tap LDO. Coin page 7D pressed. Direct `#/coin/solana` opens on 24H. |
| One red button | Pass | `Add $25 to cart` is red. `Buy Now · $25` is outline. `Add all 3 · $100` is black. |
| Shop first chart ≤271 phone / ≤204 desktop | Pass | Phone 219 px. Desktop 193 px. |
| Home under 5,000 px at 390×844 | Pass | 4,901 px. |
| Home shelf 3 Perp Tokens, shelf 4 packs | Pass | Market, Most swapped in 24 hours, Perp Tokens, Buy 3 as a pack, The meme board, Moving both ways, What whales are doing, Blue chips. |
| Returning Keep shopping under Market | Pass | Seen on return to Home. |
| Desktop Quick View click-only | Pass | Sweeping cards opened nothing. One `Quick look` became visible on hover. Click opened the preview. |
| Perp Token charts | Pass, fallback path | Not real NAV lines. Cards have no line. One chart labeled `BTC reference · 24H · Dec 23 · Separate from token prices`. iVOL detail chart starts at 263 px and is also labeled BTC reference. 24H/30D figures are 28 px. |
| Vault sizes | Pass vs brief marks | iVOL $30K, VOL $74.5K, BULL $39.5K, BEAR $22.0K, iBEAR $25.4K, iBULL $51.7K. |
| Phone table internal note | Pass | `Spikes use one pool...` is gone. Source line remains: `HeyZibi · Hyperliquid, Dec 23, 3 PM MT. DefiLlama fundamentals.` |
| Phone Full Data Table first screen | **Fail** | Coin and Price are visible. The active 24H values are clipped: `+5.56%` is cut, and the 7D column peeks in as `+22`. ONDO is cut to `ON...`. Compact `+` is present; stacked Add/Buy Now are width 0. Screenshot: `shots/phone-table.png`. |
| Card `touch-action` | Pass | Computed `manipulation` on storefront cards. `user-select: none`. `pan-y` remains on the perps chart and quick-view sheet, not on cards. |
| Holder Popular label | **Fail** | Holder portfolio shows $5,987.56 and 18 assets. Home Popular heading stays `Most swapped in 24 hours`. `not in your wallet yet` is in the code but not shown. |
| Formula loaded and driving rows | Pass, with caveat | `formula.js` is 1,064 bytes and loads before `core.js`. `W.FORMULA` is exposed. Changing copy, popular length 12→8, and shelf order after the locked first two changed the rendered store. Missing or broken `formula.js` opened the default store. |
| Formula source is the canonical file | Caveat | Candidate `ai-formula/storefront-formula.json` is a reconstructed 1.5 KB v1.1 subset, not the 37 KB optimization formula. Validator locks `home_order[0]=ptoks` and `[1]=trios`, and locks pack membership. ChatGPT's open items say the config was reconstructed. |
| First load ≤170 KB | Caveat | Referenced home scripts/CSS plus HTML: 542,312 bytes raw, 179,894 bytes gzip. Over 170 KB even compressed. |

### NAV comparison

`ptok-nav.json` was supplied for this audit (captured Dec 25, 2026, 7:56 AM MT). The candidate says no verified file came with its snapshot and uses the allowed fallback.

| Token | Shown 24H / 30D | Real NAV 1D / 30D | Shown vault | File vault |
|---|---|---|---|---|
| iVOL | +24.3% / −90.4% | +3.8% / −89.35% | $30K | $28,878.90 |
| VOL | −23.5% / −5.6% | −7.23% / −14.6% | $74.5K | $76,437.24 |
| BULL | +8.8% / −13.8% | +0.78% / −9.8% | $39.5K | $38,777.20 |
| BEAR | −6.5% / +8.3% | −1.03% / +3.35% | $22.0K | $22,129.59 |
| iBEAR | +5.6% / −21.6% | +0.67% / −18.38% | $25.4K | $25,108.69 |
| iBULL | −8.8% / −28.6% | −1.3% / −31.09% | $51.7K | $53,094.56 |

The fallback is allowed by locked brief §6, and the cards do not pretend the top chart is token NAV. The 24H marks on the cards still do not match the Dec 25 NAV file, while the cards say `NAV · Dec 25`. Do not turn those marks into a live NAV chart until the supplied hourly series is wired.

## 4. Five personas

| Persona | What happened | Friction |
|---|---|---|
| New | Home, add ENA, confirmation, browse, Perp Tokens, BTC, Cart, Checkout. | None on the add flow. Confirmation cleared. |
| Returning | After visiting SOL and BTC, Home shows Keep shopping under Market. | None. |
| Buyer | Typed `sol 100, eth, wif 25` added SOL $100, ETH $25, WIF $25. Cart total $151.02, +56.25 LOL. Checkout opened. | Pay click did not reach a receipt in this run because the visible action was wallet connect. Not scored as a basket bug. |
| Holder | Portfolio $5,987.56, 18 assets, LOL rewards visible. | Popular shelf did not switch to `Popular · not in your wallet yet`. |
| Trouble | Checkout showed POPCAT $50, AERO $50, ENA $25, total $134.08, 4 signatures. | Bill includes leftover lines (`ETH left for later $6.00`) that are easy to misread as an extra charge. Worth a copy check, not counted as a locked-brief fail. |

No page errors were required to complete these paths. Desktop persona switching from checkout could not click the hidden Demo button; the same switch worked through the demo action.

## 5. Recordings

- Phone 390×844: `/workspace/world-lol-critique/top500-coins-dec23/pass11-simulation/world-lol-phone-pass11-customer-sim.mp4` (27.2 s). Shows add confirmation, confirmation gone, Home shelves including Perp Tokens and packs, Perp Tokens page, Bitcoin coin page, Cart, Checkout, then later personas.
- Desktop 1440×900: `/workspace/world-lol-critique/top500-coins-dec23/pass11-simulation/world-lol-desktop-pass11-customer-sim.mp4` (26.0 s).
- Contact sheet: `/workspace/world-lol-critique/top500-coins-dec23/pass11-simulation/pass11-contact-sheet.png`

## 6. Deploy decision

**Not safe to deploy.** Do not promote this zip to the live preview.

Blockers for a shopper-ready Pass 12:

1. Phone Full Data Table clips the active 24H change column, and truncates ONDO.
2. Holder / wallet-with-holdings Home still says `Most swapped in 24 hours`.
3. 28-M physical iPhone Safari and Android Chrome is still pending.

Not deploy blockers by themselves, but next-pass work:

4. Wire the supplied `ptok-nav.json` hourly series, or keep the labeled BTC fallback and stop dating mismatched 24H marks as if they were that file.
5. Replace the reconstructed formula fixture with the canonical formula, and stop locking shelf order and pack membership if the optimizer is supposed to change them.
6. Recheck the 170 KB first-load budget. Measured gzip aggregate is about 180 KB.

## 7. Recommended next-pass fix list

1. On phone Full Data Table, fit Coin, Price, and the active change column inside 390 px with no clipped digits. Keep the compact `+`. Do not bring back stacked `Add $25` and `Buy Now`.
2. When the demo wallet or connected wallet has holdings, change Popular to `Popular · not in your wallet yet` and exclude held coins.
3. Keep the J1 confirmation, Cart tab, shelf order, click-only Quick View, and the P0 money fixes. They passed here.
4. If NAV charts are enabled, draw each token from `ptok-nav.json` hourly closes and show that file's vault sizes and dates. Until then, keep no line on cards and the `BTC reference` label, and label the card percentages with the snapshot they actually use.
5. Compile `formula.js` from the canonical `storefront-formula.json`, keep the folder-open fallback, and document which keys stay locked.
6. Run 28-M on a real iPhone and a real Android phone before any live claim.
