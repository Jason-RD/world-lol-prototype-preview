# world.lol · Round 4 · Pass 38.24

Updated Dec 28, 2026 (MT). Live Demo preview: https://jason-rd.github.io/world-lol-prototype-preview/

Unzip first. Open **index.html** and choose **Open interactive Demo**. The same shop opens from **store/home.html**. The phone and desktop links in the directory are annotated design references. Open **pages/home/phone.html** or **pages/home/desktop.html** without a review query to start the interactive shop at those entry points. No server or login is needed.

## A short review

1. Choose a funded Demo wallet. Scroll from Popular to the colored Perp Tokens shelf and the next pack shelf. Pick iVOL. The buy box and cost explanation distinguish the two charges.
2. Use $100. Inspect the cart, checkout, signature preview and receipt. Open Your coins and choose Sell to see the rate change. A newly acquired lot may be worth less than $100 after provider and route charges. For the exact $100 buy and redemption examples, choose World Manager sample → Perp Tokens → iVOL → Buy or Sell. The fee sheet is under the six cards.
3. Perps opens the grid. Choose BTC for the advanced chart. Switch the market or open Focus desk for the replay sample, indicator controls and inactive-stop explanation. The focus view reads the same available Demo amount as the storefront. The separate review sample starts with its own illustrative $10,000 fixture.
4. In the interactive shop, try #/perps/BTC?state=partial or #/wallet/solana/demo-wif-demo-whale. In the latter, inspect the source of the third coin and check the pack total against the cart.
5. Open ONDO from search, select Explore ONDO research and choose a holder. Research opens as a separate offline view. Browser Back retraces that path. The logo returns to Home. Research and the chart sample use dated data.
6. The two unavailable designs can be inspected in pages/not-offered-perps and pages/not-offered-tokens. They cannot restrict a visitor. Both product areas remain enabled.

## What to check in Pass 38.24

Pass 38.24 builds on Pass 38.23 (dc49779) and addresses all Claude and ChatGPT Pass 38.23 HOLD items: net sale quotes matching checkout payouts, Swap button visibility across 720–900px, mixed-tier meme/standard fee splits, removal of redundant $0.00 bridge and Ensemble redemption notes, wallet-capped swap quotes, scoped ticker state, and synced field-map.json values and header count. Home uses the shared Demo wallet and cart, including Home's Sell, Swap, Rebalance and list controls. The old All coins page opens Home's unified #/all list. Swap and Rebalance charge the shop fee on both the sale and the purchase, consistent with the cart.

The following behavior was introduced in earlier passes and remains part of Pass 38.24. Home keeps the Pass 19 full-bleed coin tiles. On a phone, the sell page keeps the holding sentence on its own row above the chart. A $100 Ensemble buy earns 2× LOL, and a sell earns 1× LOL, both at the 0.25% shop fee. The holder Home basket link reads **View basket breakdown**.

Each Perp Token detail page says:

> If this vault is shut down, you are paid only when its owner opens the payout. The code sets no time limit for that.

The same pages replace the old "Large redemptions may wait" note with the free-cash rule: a sale back larger than the vault's free cash is refused in full, not paid in part and not paid later, and one shopper can buy at most the smaller of 10% of the vault's worth and the remaining free dollars. The interactive pages get this from **store/js/ptok.js**. The static references are **pages/vol**, **pages/ivol** and **pages/bear** (phone and desktop). The homepage does not show this text.

Open **Your coins** with a funded Demo wallet. Choose a holding, then **Sell**. The amount and network explanation have their own row above the chart, and the chart fills the width beneath the sentence. Review the [phone capture](qa/layout/ivol-390x844-light.png) or [dark version](qa/layout/ivol-390x844-dark.png).

## Status

This is the Pass 38.24 Demo preview, built on Pass 38.23 (dc49779). The demo has no real account connection or execution. formulas.json holds the 12 core storefront, vault, and perps formulas (rev2.42 and 48.0); the 2.1.0 daily storefront weights and schedule live in rules.json.

Verify file integrity with sha256sum -c SHA256SUMS.txt. The check.py script is not included in this package and is void for intake. See QA.md for the available verification steps.
