# world.lol Pass 31 — Token Quality & Ordering Audit

**Audited:** Dec 26, 2026 (America/Denver MT)  
**Scope:** Every coin shelf, hero strip, category rail, perp-token shelf, and `<img>` asset across all 38 page directories (`phone.html` + `desktop.html`, 76 HTML surfaces total).

## Executive Summary
| Check | Result |
|---|---|
| Total local `<img>` references checked | **1,794 / 1,794 valid (100.0% logo coverage)** |
| Broken / missing / zero-byte logos | **0** |
| Duplicate tokens on any single shelf | **0** |
| Phone vs Desktop shelf-order parity | **100% identical** |
| Shelves audited | **15 distinct coin/perp shelves** across `home`, `category`, `explore`, `perp-tokens`, `coin`, `solana`, `cart`, `checkout`, `markets`, `market-grid` |
| Ordering defects caught & fixed in Pass 31 | **8 shelves reordered** across 6 HTML surfaces |

## Shelf-by-Shelf Audit & Pass 31 Fixes

### 1. `pages/home/{phone,desktop}.html`
- **Top `Market` Hero (`section.p-picks`, 5 tiles)** — **FIXED**
  - *Before (Pass 30):* `ENA ($322M) → BTC ($34.4B) → SOL ($3.79B) → ONDO ($118M) → ETH ($11.6B)` (mid-cap ENA led ahead of BTC/ETH/SOL).
  - *After (Pass 31):* **`BTC ($34.4B) → ETH ($11.6B) → SOL ($3.79B) → ENA ($322M, +5.6%, 1.42×) → ONDO ($118M, 2.14×)`**. Flagship volume leaders anchor slots 1–3, followed by the top breakout momentum movers.
- **`Most swapped in 24 hours` (12 tiles)** — **FIXED**
  - *Before (Pass 30):* `PUMP → SKYAI → DGAI → VVV → VIRTUAL → JUP → AAVE → LINK → CAKE → USELESS → PEPE ($287M at #11!) → CARDS`.
  - *After (Pass 31):* Strictly sorted by **24h Volume descending** so the shelf matches its headline to the dollar:
    **`PEPE ($287M) → LINK ($168M) → AAVE ($148M) → PUMP ($113M, 1.56×) → SKYAI ($63M, 4.03×) → VVV ($45.9M) → JUP ($32M) → DGAI ($31M) → VIRTUAL ($27.1M) → CAKE ($26.6M) → USELESS ($13.9M) → CARDS ($2.04M)`**.
- **`Perp Tokens` (6 tiles)** — **PASS (verified)**
  - Order: `pt-ivol → pt-vol → pt-bull → pt-bear → pt-ibear → pt-ibull` (Ensemble flagship 6× BTC pair leads).

### 2. `pages/category/{phone,desktop}.html`
- **Top Hero (`section.p-picks`, 5 tiles)** — **FIXED**
  - *Before:* `BTC → ETH → ENA → SOL → HYPE` (SOL $3.79B sat behind ENA $322M).
  - *After:* **`BTC ($34.4B) → ETH ($11.6B) → SOL ($3.79B) → HYPE ($899M) → ENA ($322M)`**.
- **`One-day pool leaders` (14 tiles)** — **FIXED**
  - *Before:* `SOL → ETH → BTC → XAUT → LINK → ENA → UNI → AAVE → MORPHO → VVV → CC → ASTER → CRO → WBT`.
  - *After:* Strictly **24h Volume descending**: **`BTC → ETH → SOL → ENA → UNI → LINK → AAVE → WBT → XAUT → ASTER → VVV → MORPHO → CC → CRO`**.
- **`Deep pools` (14 tiles)** — **FIXED**
  - *Before:* `HTX ($304K pool)` sat ahead of `ENA ($2.49M)`, `HYPE ($1.62M)`, `ASTER ($1.62M)`, and `MORPHO ($1.04M)`; `SKY ($12.9M)` and `VVV ($10.9M)` sat behind `XAUT ($10.4M)`.
  - *After:* Strictly **Pool liquidity descending**: **`ETH ($166M) → BTC ($90.8M) → SOL ($29.4M) → UNI ($17.5M) → LINK ($16.2M) → SKY ($12.9M) → VVV ($10.9M) → XAUT ($10.4M) → AAVE ($7.44M) → ENA ($2.49M) → HYPE ($1.62M) → ASTER ($1.62M) → MORPHO ($1.04M) → HTX ($304K)`**.
- **`Largest by market cap` (14 tiles)** — **FIXED**
  - *Before:* `figure-heloc (FIGR_HELOC, Pool —)` sat at #6 ahead of `TRX`, `HYPE`, `ADA`, `LINK`, `ZEC`, `XLM`.
  - *After:* **`BTC → ETH → BNB → XRP → SOL → TRX → HYPE → ADA → LINK → ZEC → XLM → WBT → XMR → FIGR_HELOC`**.
- **`All 17 coins` (17 tiles)** — **FIXED**
  - *Before:* `CC ($12.2M vol, $94.1K pool, −6.7%)` sat at #6 ahead of `ENA ($322M)`, `UNI ($202M)`, `AAVE ($148M)`.
  - *After:* Strictly **24h Volume descending**: **`BTC → ETH → SOL → HYPE → ENA → UNI → HTX → LINK → AAVE → XAUT → ASTER → VVV → SKY → GRAM → MORPHO → CC → CRO`**.

### 3. `pages/explore/{phone,desktop}.html`
- **`Perp Tokens` (6 tiles)** — **FIXED**
  - *Before:* `pt-bear` led ahead of `pt-ivol` and `pt-vol`.
  - *After:* **`pt-ivol → pt-vol → pt-bull → pt-bear → pt-ibear → pt-ibull`** (100% consistent with `home` and `perp-tokens`).

### 4. Other Surfaces Verified Clean (0 changes needed)
- `pages/perp-tokens/{phone,desktop}.html`: `pt-ivol, pt-vol, pt-bull, pt-bear, pt-ibear, pt-ibull` — 0 duplicates, 100% valid logos.
- `pages/coin/{phone,desktop}.html` & `pages/solana/{phone,desktop}.html`: `More in Layer 1, largest first` — 10 unique L1s, 0 duplicates, 100% valid logos.
- `pages/markets/{phone,desktop}.html` & `pages/market-grid/{phone,desktop}.html`: Estimated 24h perp volume strictly descending (`BTC $2.94B → ETH $614.92M → HYPE $152.30M → SOL $135.03M → XRP $42.42M → DOGE $5.22M`).
- `pages/cart/{phone,desktop}.html` & `pages/checkout/{phone,desktop}.html`: Multi-chain order (`SOL` on Solana, `ETH` on Ethereum, `VOL` on HyperEVM) — 0 duplicates, 100% valid logos.

## Micro-Polish Fixes Included in Pass 31
1. **Wallet Page (`Linked Cluster Wallets`)**: Added `.p29-linked-meta` / `.p29-linked-addr` vertical flex stacking so wallet labels (`Whale #2 · Treasury Cold Wallet`) and truncated addresses (`0x4E91d0…63C55E9`) always sit on separate, cleanly spaced lines.
2. **Wallet Page (`Copy address`)**: Added `e.preventDefault(); e.stopPropagation();`, connected `showToast('Copied ' + shortAddr(addr))`, and guarded `assets/preview.js` so Pass 29/30/31 interactive buttons never trigger the legacy `#review48` design-review dialog.
