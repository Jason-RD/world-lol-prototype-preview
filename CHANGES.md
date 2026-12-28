## Pass 38.24 (Dec 28, 2026 MT) — Claude + ChatGPT Pass 38.23 HOLD fixes

- Sale quotes into dollars now match checkout net payouts ("You get, about" and ETH → USDC quote = payout, without double-counting Ensemble's 0.3% sell fee).
- Swap button remains visible at 720–900px widths (media query tightened from max-width 900px to 719px).
- Mixed-tier swap fee lines split meme (1%) and standard (0.25%) legs separately (e.g. ETH → PEPE and PEPE → AERO).
- Removed redundant "Bridge $0.00" row on canonical quotes and the "not on this bill" note when Ensemble redemption fee is itemized.
- All-dollar and coin-to-coin swap quotes cap to wallet-payable funds so checkout never refuses a quoted swap.
- Scoped `o` locally in `store/js/ticker.js` instead of leaking a global.
- Synced 5 stale HTML values in `field-map.json` (BEAR/VOL largest-sale amounts and perp-tokens row label) and updated `numericLabels` from 7055 to 6785.
- Updated README.md, CHANGES.md, QA.md, manifest.json, and SHA256SUMS.txt.

## Pass 38.23 (Dec 28, 2026 MT) — Claude Pass 38.22 items, Perps receipts/stability, PEPE trading & Phone swap CTA

- Addressed all 22 Claude Pass 38.22 items, Perps receipts/stability, PEPE trading, Phone swap CTA, QA, and hashes.

## Pass 38.22 (Dec 27, 2026 MT) — ChatGPT, Gemini and Claude review fixes

- Addresses the ChatGPT, Gemini and Claude findings from Pass 38.21.
- Connects Home to the shared Demo wallet and cart, and redirects the old All coins page to Home's unified #/all list.
- Refreshes the hand-off documentation, manifest and checksums. Refreshes hand-off metadata; formulas.json holds the 12 core formulas (rev2.42 / 48.0) while 2.1.0 storefront weights live in rules.json.

## Pass 30 (Dec 26, 2026 MT) — Seven polish fixes on top of Pass 29
- **Phone toast:** Sits above the fixed bottom tab bar (`bottom: 78px`), wraps within `calc(100vw - 24px)`, and uses shorter copy (`Connected Solana Degen · Home reordered`) so it never clips or covers nav icons.
- **Wallet naming:** `Whale Vault · Long-Term Fund` is now `Whale Wallet · Long-Term Fund`. Exchange custody labels no longer say Vault. “Vault” remains only for Ensemble ERC-4626 vaults.
- **Phone Home personalization:** Connected phone Home shows one compact row right above the first reordered shelf: `● Solana Degen · $14.8k · Reordered [Switch] [For you ▾]`. The “Popping tokens you don’t own yet”, “Buy 3 as a pack”, and Ensemble pitch live in the collapsed `For you` drawer. Pass 19 full-bleed tiles stay above the fold. Desktop keeps the 3-column personalization bar.
- **Bubblemaps:** Unselected bubbles raised from 0.24 opacity to 0.9, with brighter fill, stroke, and white labels.
- **Addresses:** Inspector and Wallet Page show `0x71C9a4…5a48B21`, with the full address in `title`; Copy address still copies the full address.
- **Desktop header:** The left Demo control no longer repeats the persona name. The single wallet pill stays on the right.
- **Blue-chip Buy Box:** ETH and SOL no longer show the yellow `Not checked yet` chip; they show a green `Sell-tested`.
- **Locks kept:** iVOL Dec 4 forced-close sentence stays out; no Compare; no ranking table in UI; KEY: SHARED.

## Pass 29 (Dec 26, 2026 MT) — Deep Token Pages, Interactive Wallet Pages & Instant Wallet-Connect Homepage Reorganization
- **Deep Token Pages (Feature Group A):** Added interactive SVG Bubblemaps / Holder Cluster Map (with transfer links, cluster filters, exchange/LP toggle, live inspector, and Wallet Page deep links), AI + Software Holder Analysis (plain-English summary, whale concentration, fresh inflows, smart-money net flow, diamond-hand vs flipper split, momentum/distribution meter, expandable evidence drawer), Story / Drama & Catalysts filterable timeline, X Feed with All/Whales/Builders/Drama tabs, and Popularity & Momentum Pulse with timeframe toggle and live Refresh button.
- **Working Interactive Wallet Pages:** Added `pages/wallet/phone.html` and `pages/wallet/desktop.html` with holdings, recent swaps, Demo PnL, win rate, linked cluster wallet switching, copyable address, and one-tap Add to Cart / Copy Trade Pack actions hooked into the shared Demo Cart.
- **Fake Potential Users + Instant Wallet-Connect Homepage Reorganization (Feature Group B):** Added 5 demo shopper personas (Guest, Solana Meme Degen, Blue-Chip ETH/BTC Accumulator, Perps & Leveraged Trader, Fresh $250 Newcomer) synced via localStorage across Home, Token, Wallet, Perp Token, and Cart pages. Connecting or switching persona immediately reorders Home shelves in DOM, surfaces "Popping tokens you don't own yet" with owned-coin context, adapts "Buy 3 as a pack", and adapts Ensemble Perp Token pitches (iVOL / VOL, 0.25% fee, 2× LOL on buys, 1× on sells, zero profit/return/yield/APY claims).
- **Founder Locks Preserved:** Pass 19 full-bleed Home tiles 100% intact (all new CSS strictly scoped under `.p29-*`), zero `ranking table` in UI/code, zero Compare buttons/routes, zero iVOL Dec 4 forced-close wording (Founder Decision #23), `KEY: SHARED` with zero single-owner warning.

# Pass 25

- **Sell** · The holding sentence gets the full phone width below the logo, name and change badge. A separate in-flow plot follows the actual text height. The sell-only vertical range preserves a visible line without adding padding to other cards. See store/css/later.css and store/js/yours.js.
- **Home** · Lane 61 loads the compact guest styles first and switches to the full styles on activation. The picker uses cached viewport width and releases the old sheet before installing the updated rail. Validated chart paths and card nodes update in place. Fixed-size Home chart cards contain layout and paint changes locally. Popular keeps all chart data in the DOM while the browser can skip offscreen paint. Period updates preserve the rail element, skip repeated attribute writes and avoid forced measurement on same-size rails. See store/home.html, store/boot.js, store/js/core.js, store/js/personal.js and store/css/guest.css.
- **Advanced chart** · The candle renderer batches equal-color shapes into up to six paths across wicks, bodies and volume. An individual SVG subpath preserves each data point. Labels, the live marker, overlays and indicator logic are unchanged. See store/js/desk.js and qa/bar-parity.cjs.

## Pass 24 background

- **50** added a focus desk to the market page. The shopper can change charts, select indicators, inspect fills and see the unprotected portion without any trade. The direct advanced chart remains available at #/perps/BTC. The sample desk is typed and self-contained.
- **51** leaves both product areas available. Neither browser globals nor stored region data can turn on filtering. The dormant states remain reviewable as static designs.
- **52** ports period caching, incremental shelf updates and closed-bar reuse onto the newer master. See the timing distributions in qa/chart-switches.json.
- **53** gives each Home Perp Token a solid fallback, two verified gradient stops and a matching label color. Moving the badge below the chart leaves the symbol and plus control clear.
- **54** links the coin page to dated research with wallet navigation, measured wrapper scopes, holder networks, flow windows and sources.
- **9:02 PM MT** applies the directional shop-fee rule to quotes, receipts, portfolio, calculator, handoff components, field definitions and review screens. Demo rewards derive from unrounded shop fees. An unfilled leg credits zero. A retry can credit that leg only once.
