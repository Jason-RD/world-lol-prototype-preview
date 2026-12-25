# Wallet personalization: demo wallets and the instant homepage reaction

Built Friday, Dec 25, 2026 (MT). For ChatGPT Astra (prototype) and the 18-lane build team.
Plain-English spec. All wallets here are simulated demo wallets.

## 1. What this does

The second someone connects a wallet, world.lol reads what is in it and rearranges the homepage for that person:

- which shelves come first, and what they are called
- the time window on the charts (1 hour, 24 hours, 7 days, 30 days)
- tiles or the dense table
- the quick-add amounts
- the "not in your wallet yet" picks, each with a one-line reason
- three "Buy 3 as a pack" bundles
- which Perp Token to show first
- how checkout should pay, and whether to warn about network fees or suggest buying in slices

It is plain rules in code. It makes no network calls and no AI calls, so connecting a wallet costs no AI credits. In the self-test the slowest wallet took about 0.3 ms, far under the 5 ms budget.

Goal: more completed swaps, especially Perp Tokens and "Buy 3 as a pack", by always showing hot coins the person does not own yet.

## 2. Files

| File | What it is |
| --- | --- |
| `personalization/demo-wallet-personas.json` | 16 simulated customer wallets |
| `personalization/personalization-engine.js` | The rules engine: `profileWallet(wallet)` and `buildPersonalizedStorefront(wallet, catalog, formula, options)` |
| `personalization/catalog-snapshot.json` | Coin list from the Pass 12 data (Dec 23) plus real Ensemble Perp Token prices and sizes (Dec 25) |
| `personalization/test-personalization.mjs` | Self-test. Run `node test-personalization.mjs` |
| `personalization/persona-matrix-report.md` | What each of the 16 wallets sees, plus every check |
| `personalization/test-results.json` | Machine-readable test results and timings |
| `personalization/personalization-rules-v1.json` | The rules as a `personalization_rules` block to add to `storefront-formula.json` |
| `personalization/build-personas.mjs`, `personalization/build-catalog.mjs` | Rebuild the persona file and the catalog snapshot |

## 3. The 16 demo wallets

Five are the Pass 12 demo wallets, upgraded with the new fields and keeping their Pass 12 ids and balances: `new`, `returning`, `buyer`, `holder`, `trouble`. In Pass 12, "returning" is the shopping wallet (`buyer`) that has looked at coins before, so `returning` uses the same balances plus the coins it viewed (SOL and WIF). The other 11 are new.

| Group | Demo wallets |
| --- | --- |
| Newcomer | `new` Fresh first-time visitor ($0, no wallet) · `returning` Returning window shopper ($5,865) · `trouble` Dust and low-gas trouble wallet ($1,634) |
| Meme Traders | `sol_meme_sniper` Pure Solana meme sniper ($4,200, 14 meme bags, 68 swaps a month) · `micro_degen` Micro-cap degen starter ($145) |
| Blue-Chip HODLers | `btc_hodler` Concentrated BTC holder ($85,000, 88% BTC) · `eth_maxi` Concentrated ETH DeFi maxi ($46,000, 82% ETH) · `rwa_allocator` RWA and blue-chip allocator ($12,600) |
| Whales & Dry Powder | `buyer` Shopping wallet ($5,865, mostly stablecoins) · `dry_powder_whale` Dry-powder stablecoin whale ($620,000) · `cycle_whale` Long-term multi-cycle whale ($1,850,000) |
| Chain-Specific | `base_social` Base social-meme trader ($6,800) · `bnb_retail` BNB Chain retail trader ($680) · `holder` Existing LOL power holder ($5,984, 19 balances on five chains) |
| Perps/DeFi | `hyperevm_perps` HyperEVM perps power user ($18,500) · `ai_gaming` AI and gaming speculator ($7,200) |

Every wallet has: id, name, tagline, group, tier, totalUsd, chains, holdings (symbol, chain, usd, sharePct), activity over 30 days (swaps, average trade, typical hold, preferred time window, hours since last swap), concentration (top asset and its share, stablecoin, meme, blue-chip, DeFi and Perp Token shares), LOL balance, gas status, coins looked at, and a sample address marked `demo_simulation`.

Notes on the data:
- Dollar values use the Pass 12 price snapshot (Dec 23, 2026). Perp Token values use Ensemble prices from Dec 25, 2026.
- WBTC, CBBTC, stETH, DEGEN, TOSHI, MEW and GIGA are not in the Pass 12 coin list. They use demo placeholder prices and carry a `catalogNote`. WBTC and CBBTC count as BTC, and stETH counts as ETH.
- The Pass 12 shopping wallet holds a little ETH and USDC on Arbitrum. That is kept for compatibility. world.lol sells on six chains: Solana, Ethereum, BNB, HyperEVM, Base and Robinhood.

## 4. "Try a demo wallet" switcher for the prototype

Add a **Try a demo wallet** menu next to the existing demo wallet picker. Group the 16 wallets under six headings, in this order:

1. **Newcomer**: Fresh first-time visitor · Returning window shopper · Dust and low-gas trouble wallet
2. **Meme Traders**: Pure Solana meme sniper · Micro-cap degen starter
3. **Blue-Chip HODLers**: Concentrated BTC holder · Concentrated ETH DeFi maxi · RWA and blue-chip allocator
4. **Whales & Dry Powder**: Shopping wallet · Dry-powder stablecoin whale · Long-term multi-cycle whale
5. **Chain-Specific**: Base social-meme trader · BNB Chain retail trader · Existing LOL power holder
6. **Perps/DeFi**: HyperEVM perps power user · AI and gaming speculator

Each row shows the name, one-line tagline and wallet value. When Jason picks one:

1. Load that wallet as the connected demo wallet (same as the Pass 12 demo switch).
2. Run `buildPersonalizedStorefront(persona, catalog, formula, { region })`.
3. Apply the plan: shelf order and titles, shelf 2 subtitle, time window, tiles or table, quick-add amounts, recommendations, packs, Perp Token lead, checkout hints.
4. Show a small "Why this layout" panel (demo only) listing how the wallet was read: size, chains, concentration, style. This makes the rules visible to Jason.

Switching wallets should redraw in place, with no page reload. Keep the existing Region switch: in Restricted, every Perp Token shelf and suggestion disappears and the gaps close.

Keep the five Pass 12 ids working, so existing Pass 12 tests and scenes still pass.

## 5. Step 1: how a wallet is read

**Size**

| Size | Wallet value |
| --- | --- |
| No wallet | Not connected, or $0 |
| Micro | Under $500 |
| Small | $500 to $5,000 |
| Mid-size | $5,000 to $50,000 |
| Affluent | $50,000 to $250,000 |
| Whale | $250,000 and up |

**Chains**: "Solana only", "Ethereum only", "Base only", "BNB only" or "HyperEVM only" when the top chain holds 70% or more and the second chain holds under 15%. Otherwise "Multi-chain".

**Concentration**

| Reading | Rule |
| --- | --- |
| Mostly stables | Stablecoins are 50% or more of the wallet |
| Extreme | One coin that is not a stablecoin is 75% or more |
| High | One coin that is not a stablecoin is 50% to 74% |
| Balanced | Everything else |

**Style**, first match wins:

1. Newcomer: not connected, or no swaps yet and not mostly stablecoins.
2. Perps user: 10% or more in Perp Tokens, or HyperEVM only with 20+ swaps a month.
3. Dry powder: mostly stablecoins, and has swapped before.
4. Newcomer: connected, no swaps yet.
5. Meme sniper: 40% or more in memes and 20+ swaps, or 25+ swaps with a typical hold of 2 days or less.
6. Blue-chip holder: 60% or more in blue chips, typical hold 90+ days, 3 or fewer swaps a month.
7. DeFi builder: 20% or more in DeFi and 60% or more in one coin.
8. Active swing: everyone else.

## 6. Step 2: the rule table (what the homepage does)

Shelves 1 and 2 never move: **Market**, then **Popular · not in your wallet yet** (or **Most swapped in 24 hours** with no wallet). If the person has looked at coins before, **Keep shopping** sits at shelf 3. Perp Tokens never go above shelf 3. A shopper's own saved shelf order still wins.

| Wallet | Shelves from 3 down | Time window | View | Quick add | Packs | Perp Token |
| --- | --- | --- | --- | --- | --- | --- |
| No wallet | Buy 3 as a pack · Starter picks · Blue chips · The meme board · Perp Tokens | 24h | Tiles | $10 / $25 / $50 | Starter, Blue-Chip, Meme Mix | Browse Perp Tokens |
| Returning window shopper | Keep shopping · Buy 3 as a pack · Starter picks · Blue chips | 24h | Tiles | $25 / $100 / $250 | Solana Momentum, Big Names, Solana Meme | iBEAR |
| Low gas / trouble | Easy to pay for from where your money is · Buy 3 as a pack · Starter picks | 24h | Tiles | $10 / $25 / $50 | Starter, Meme Mix, Blue-Chip | BULL |
| Solana meme sniper | Hot on Solana · 1-hour volume spikes · The meme board · Buy 3 as a pack · Perp Tokens | 1h | Table | $10 / $25 / $50 | Solana Momentum, Meme Mix, Blue-Chip | iVOL |
| Micro meme starter | 1-hour volume spikes · Hot on Solana · The meme board · Buy 3 as a pack | 1h | Table | $10 / $25 / $50 | Small Meme, Solana Momentum, Meme Mix | iVOL |
| Base meme trader | Hot on Base · The meme board · Buy 3 as a pack · Perp Tokens | 24h | Table | $25 / $100 / $250 | Base Movers, Meme Mix, Blue-Chip | iBEAR |
| BNB retail | Hot on BNB Chain · Buy 3 as a pack · The meme board · Blue chips | 24h | Tiles | $10 / $25 / $50 | BNB Chain, Blue-Chip, Meme Mix | iBEAR |
| Perps user | Perp Tokens · HyperEVM coins · Buy 3 as a pack · Top volume today | 24h | Table | $25 / $100 / $250 | Perps-Scene, Blue-Chip, Solana Momentum | iBEAR (or the next one not held) |
| Concentrated BTC holder | Perp Tokens (VOL first) · Blue chips you don't own · Real-world asset coins · Buy 3 as a pack | 30d | Tiles | $100 / $500 / $1,000 + slices | Majors, Gold + Blue-Chip, DeFi Builders | VOL hedge |
| Long-term whale with BTC | Perp Tokens (VOL first) · Big orders, bought in slices · Blue chips you don't own · What whales are doing | 30d | Tiles | $500 / $2,500 / $10,000 + slices | Majors, Gold + Blue-Chip, DeFi Builders | VOL hedge |
| ETH DeFi maxi | DeFi leaders · Blue chips you don't own · Buy 3 as a pack · Perp Tokens | 7d | Tiles | $25 / $100 / $250 | DeFi Builders, Solana DeFi, Blue-Chip | BEAR |
| RWA allocator | Real-world asset coins · Blue chips you don't own · DeFi leaders · Buy 3 as a pack | 7d | Tiles | $25 / $100 / $250 | Gold + Blue-Chip, DeFi Builders, Blue-Chip | iBEAR |
| Dry-powder whale | Top volume today · Buy 3 as a pack · Big orders, bought in slices · Perp Tokens | 24h | Tiles | $500 / $2,500 / $10,000 + slices | Put Idle USDC to Work, DeFi Builders, Meme Mix | iVOL |
| Shopping wallet (dry powder, mid-size) | Top volume today · Keep shopping · Buy 3 as a pack · Starter picks | 24h | Tiles | $25 / $100 / $250 | Starter, Put Idle USDC to Work, Solana Momentum | iBEAR |
| LOL power holder | Keep shopping · Your LOL rewards · Buy 3 as a pack · Perp Tokens | 24h | Tiles | $25 / $100 / $250 | Multi-Chain, Meme Mix, Solana DeFi | iBULL |
| AI and gaming speculator | AI coins · A faster week · Buy 3 as a pack · Perp Tokens | 24h | Tiles | $25 / $100 / $250 | AI, Base, Blue-Chip | iBEAR |

The exact shelf lists, picks and reasons for all 16 wallets are in `persona-matrix-report.md`.

### Recommendations

- 10 coins, all on the Home shelves (same eligibility as the formula: for sale, on the shelves, not a stock or stablecoin, pool of $1M or more).
- Never a coin the wallet already holds at $1 or more, on any chain. Wrapped BTC counts as BTC and staked ETH counts as ETH.
- Each has a one-line reason, for example: "You hold WIF and BONK. This Solana meme is among the most swapped today."
- Picks follow the wallet's niche first (Solana memes, Base, BNB Chain, AI, DeFi, real-world assets, blue chips), then fill from the most swapped coins.

### Packs

- Three "Buy 3 as a pack" bundles, split 50/25/25 as in the formula.
- Never a Perp Token, stablecoin or stock.
- If a pack coin is already in the wallet, it is swapped for a backup from the same theme, so packs lean toward coins the person does not own.

### Perp Tokens

- **VOL as a BTC hedge** only when the wallet holds $120 or more of BTC, as the formula says. Suggested amount = BTC value ÷ 12, rounded to $5. Copy: "Hedge half your BTC today" plus the drift caveat.
- **Concentrated ETH holder with no BTC**: BEAR (2× short BTC + ETH + SOL), called "a short-term trade, not insurance". The brief suggested VOL here too, but the formula says VOL is never offered as a hedge for any coin other than BTC, so the formula wins.
- **Meme snipers**: iVOL (Solana) or iBEAR (Base). **Perps users**: the first of iBEAR, iBULL, iVOL they do not hold. **Dry-powder whale**: iVOL.
- Exposure comes before the ticker, for example "6× long BTC · iVOL". The first-add opt-in sheet stays. Real results stay one tap away.
- Region gating wins: in Restricted, nothing about Perp Tokens shows.
- Promoting or selling Perp Tokens still needs counsel, as the formula says.

### Checkout hints

- Pay with a stablecoin on the wallet's main chain first, then the largest stablecoin, skipping any chain that is short on network fees.
- Low gas gets a plain note, for example: "Not enough SOL for network fees on Solana. Pay with USDC on Ethereum, or let checkout add a little gas that stays yours."
- Affluent and whale wallets get: "For orders of $1,000 or more, Turtle or Fox can buy in smaller slices over time."
- Coins on another chain arrive through a bridge (Relay or LI.FI) in the same order.

## 7. Rules that stay fixed

- No new hero banner. The personal hook is the **subtitle of shelf 2** (`heroBanner.placement = "shelf_2_subtitle"`), because the formula allows no hero banner, pop-up or new nav.
- Homepage cards stay chart-first, with no warning clutter. Personalization changes order, titles and defaults, not card design.
- Shelves 1 and 2 stay fixed. Never rebuild on Add to cart. A shopper's saved order wins.
- No profit, return, yield or APY promises. The self-test scans every output line for these words.
- "Vault" is never used in personalization copy. Turtle and Fox are slice orders, not vaults.
- Perp Tokens stay behind region gating and the opt-in sheet.

## 8. Plugging into the formula and the 18 lanes

**Formula.** Add the block in `personalization-rules-v1.json` to `storefront-formula.json` as `personalization_rules` version 1.0. It adds a new key only and changes no existing key. The engine already reads `perp_tokens.vol_hedge.min_btc_held_usd` and `packs.split_pct` from the formula, so tuning those in the formula also tunes personalization.

**Lanes.**

| Step | Lane | What happens |
| --- | --- | --- |
| Wallet read on connect | L9 (wallet read) | Returns balances by chain, including wrapped and staked versions, plus 30-day swap count, average trade and typical hold. Demo mode uses `demo-wallet-personas.json`. |
| Instant re-rank | L11 / L1 (client) | Runs `profileWallet` and `buildPersonalizedStorefront` in the browser in under 5 ms, and redraws shelves in place. Target under 50 ms from connect to redraw. |
| Catalog and eligibility | Storefront lane | Supplies the same eligible Home pool the formula uses. |
| Checkout hints | L3 (money) with checkout | Uses `checkoutHints` as a suggestion only. Quote and payment rules stay with checkout. |
| Measurement | Storefront lane | Logs the four profile readings and the plan with each event, so experiments can compare layouts by wallet type. |

Zero AI credits per page load. AI is not needed for any of this.

## 9. How Astra should wire it

```js
import { buildPersonalizedStorefront } from "./personalization-engine.js";

// on wallet connect, wallet switch, demo wallet pick, or completed purchase
const plan = buildPersonalizedStorefront(wallet, catalog, formula, { region });
applyShelfOrder(plan.shelfOrder);          // shelves 1 and 2 unchanged
setShelf2Subtitle(plan.heroBanner.line);   // personal hook, no banner
setTimeframe(plan.defaultTimeframe);
setDisplayMode(plan.defaultDisplayMode);
setQuickAdd(plan.quickAddPresets);
setRecommendations(plan.recommendedTokens);
setPacks(plan.recommendedPacks);
setPerpLead(plan.perpTokenUpsell);         // skip if region is restricted
setCheckoutHints(plan.checkoutHints);
```

For the Pass 12 demo wallets, map the Pass 12 `who` value to the persona with the same id. For "returning", use persona `returning`.

## 10. Test result

`node test-personalization.mjs`: **653 passed, 0 failed**. It checks persona fields, matrix coverage, no errors, speed under 5 ms, fixed shelves 1 and 2, Perp Tokens never above shelf 3, Keep shopping placement, held coins excluded from recommendations and packs, pack rules, Perp Token rules, checkout hints, region gating, distinct layouts for all 16 wallets, banned wording, no "vault", no network or AI calls, and repeatable results.
