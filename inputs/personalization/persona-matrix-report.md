# world.lol demo wallets: what each one sees

Built Friday, Dec 25, 2026 (MT). All 16 wallets are simulated demo wallets. Dollar values use the Pass 12 price snapshot (Dec 23, 2026) and Ensemble Perp Token prices (Dec 25, 2026).

Self-test: **653 passed, 0 failed** out of 653 checks. Slowest median build: 0.26 ms (limit 5 ms). No AI calls.

## Summary table

| # | Demo wallet | Group | Value | Size | Chains | Concentration | Style | Timeframe | View | Quick add | Perp Token shown | Pays with |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | **Fresh first-time visitor** (`new`) | Newcomer | $0 | No wallet | None | - | Newcomer | 24h | tiles | $10 / $25 / $50 | Browse Perp Tokens | Not connected |
| 2 | **Returning window shopper** (`returning`) | Newcomer | $5,865 | Mid-size | Multi-chain | Mostly stables (ETH 21%) | Newcomer | 24h | tiles | $25 / $100 / $250 | 2× long BTC + ETH + SOL · iBEAR | USDT on Ethereum |
| 3 | **Shopping wallet (Pass 12)** (`buyer`) | Whales & Dry Powder | $5,865 | Mid-size | Multi-chain | Mostly stables (ETH 21%) | Dry powder | 24h | tiles | $25 / $100 / $250 | 2× long BTC + ETH + SOL · iBEAR | USDT on Ethereum |
| 4 | **Existing LOL power holder (Pass 12 portfolio wallet)** (`holder`) | Perps/DeFi | $5,984 | Mid-size | Multi-chain | Balanced (ETH 17.8%) | Active swing | 24h | tiles | $25 / $100 / $250 | 3× short BTC + HYPE · iBULL | USDC on Solana |
| 5 | **Dust and low-gas trouble wallet (Pass 12 limited balance)** (`trouble`) | Newcomer | $1,634 | Small | Multi-chain | Mostly stables (POPCAT 3%) | Dry powder | 24h | tiles | $10 / $25 / $50 | 3× long BTC + HYPE · BULL | USDC on Ethereum |
| 6 | **Concentrated BTC holder** (`btc_hodler`) | Blue-Chip HODLers | $85,000 | Affluent | Ethereum only | Extreme (BTC 88%) | Blue-chip holder | 30d | tiles | $100 / $500 / $1,000 + slices | 6× short BTC · VOL (BTC hedge) | USDC on Ethereum |
| 7 | **Concentrated ETH DeFi maxi** (`eth_maxi`) | Blue-Chip HODLers | $46,000 | Mid-size | Ethereum only | Extreme (ETH 82%) | DeFi builder | 7d | tiles | $25 / $100 / $250 | 2× short BTC + ETH + SOL · BEAR | USDC on Ethereum |
| 8 | **Pure Solana meme sniper** (`sol_meme_sniper`) | Meme Traders | $4,200 | Small | Solana only | Balanced (SOL 21.4%) | Meme sniper | 1h | table | $10 / $25 / $50 | 6× long BTC · iVOL | USDC on Solana |
| 9 | **Dry-powder stablecoin whale** (`dry_powder_whale`) | Whales & Dry Powder | $620,000 | Whale | Multi-chain | Mostly stables (ETH 4%) | Dry powder | 24h | tiles | $500 / $2,500 / $10,000 + slices | 6× long BTC · iVOL | USDC on Ethereum |
| 10 | **Base social-meme trader** (`base_social`) | Chain-Specific | $6,800 | Mid-size | Base only | Balanced (ETH 35.3%) | Meme sniper | 24h | table | $25 / $100 / $250 | 2× long BTC + ETH + SOL · iBEAR | USDC on Base |
| 11 | **BNB Chain retail trader** (`bnb_retail`) | Chain-Specific | $680 | Small | BNB only | Balanced (BNB 44.1%) | Active swing | 24h | tiles | $10 / $25 / $50 | 2× long BTC + ETH + SOL · iBEAR | USDT on BNB Chain |
| 12 | **HyperEVM perps power user** (`hyperevm_perps`) | Perps/DeFi | $18,500 | Mid-size | HyperEVM only | Balanced (HYPE 49.7%) | Perps user | 24h | table | $25 / $100 / $250 | 2× long BTC + ETH + SOL · iBEAR | USDC on HyperEVM |
| 13 | **RWA and blue-chip allocator** (`rwa_allocator`) | Blue-Chip HODLers | $12,600 | Mid-size | Multi-chain | Balanced (ONDO 25.4%) | Active swing | 7d | tiles | $25 / $100 / $250 | 2× long BTC + ETH + SOL · iBEAR | USDC on Ethereum |
| 14 | **Long-term multi-cycle whale** (`cycle_whale`) | Whales & Dry Powder | $1,850,000 | Whale | Multi-chain | Balanced (BTC 40%) | Blue-chip holder | 30d | tiles | $500 / $2,500 / $10,000 + slices | 6× short BTC · VOL (BTC hedge) | USDC on Ethereum |
| 15 | **High-beta AI and gaming speculator** (`ai_gaming`) | Perps/DeFi | $7,200 | Mid-size | Multi-chain | Balanced (TAO 30.6%) | Active swing | 24h | tiles | $25 / $100 / $250 | 2× long BTC + ETH + SOL · iBEAR | USDC on Ethereum |
| 16 | **Micro-cap degen starter** (`micro_degen`) | Meme Traders | $145 | Micro | Solana only | Balanced (SOL 41.4%) | Meme sniper | 1h | table | $10 / $25 / $50 | 6× long BTC · iVOL | USDC on Solana |

## Wallet by wallet

### Fresh first-time visitor (`new`)

No wallet connected. Looking around before deciding.

- **Holdings:** None. No wallet connected.
- **Activity, last 30 days:** 0 swaps, average $0, typical hold n/a
- **Read as:** No wallet, None, -, Newcomer
- **Top hook (shelf 2 subtitle):** See what's most swapped today, and buy any coin on any chain in one order.
- **Shelf order:** 1. Market · 2. Most swapped in 24 hours · 3. Buy 3 as a pack · 4. Starter picks · 5. Blue chips · 6. The meme board · 7. Perp Tokens · 8. A faster week · 9. What whales are doing
- **Timeframe / view:** 24h / tiles
- **Quick add:** $10 / $25 / $50
- **Not in your wallet yet:** SOL, ETH, BTC, HYPE, LINK, JUP, AAVE, UNI, ENA, RAY
- **Why the first one fits:** A well-known coin with deep pools, easy to start with
- **Packs:** Starter 3-Pack (SOL 50%, JUP 25%, RAY 25%); Blue-Chip 3-Pack (BTC 50%, SOL 25%, HYPE 25%); Meme Mix 3-Pack (PENGU 50%, USELESS 25%, TRUMP 25%)
- **Perp Token:** Several times the move, up or down. By Ensemble. Made for days, not weeks.
- **Checkout:** Connect a wallet to see the best way to pay.
- **Build time (median of 20):** 0.154 ms

### Returning window shopper (`returning`)

Connected the Pass 12 shopping wallet, looked at SOL and WIF, has not swapped yet.

- **Holdings:** USDC on solana $1,239 (21.1%), SOL on solana $363 (6.2%), ETH on base $630 (10.7%), USDC on base $600 (10.2%), USDT on ethereum $1,998 (34.1%), ETH on ethereum $225 (3.8%), ETH on arbitrum $375 (6.4%), USDC on arbitrum $300 (5.1%), BNB on bnb $135 (2.3%)
- **Activity, last 30 days:** 0 swaps, average $0, typical hold n/a
- **Read as:** Mid-size, Multi-chain, Mostly stables, Newcomer
- **Top hook (shelf 2 subtitle):** Welcome back. The coins you looked at are in Keep shopping, and WIF is busy today too.
- **Shelf order:** 1. Market · 2. Popular · not in your wallet yet · 3. Keep shopping · 4. Buy 3 as a pack · 5. Starter picks · 6. Blue chips · 7. Perp Tokens (lead: iBEAR) · 8. The meme board · 9. A faster week
- **Timeframe / view:** 24h / tiles
- **Quick add:** $25 / $100 / $250
- **Not in your wallet yet:** WIF, JUP, RAY, PENGU, POPCAT, USELESS, GEN, PUMP, SKYAI, DGAI
- **Why the first one fits:** You looked at this last time
- **Packs:** Solana Momentum 3-Pack (PUMP 50%, JUP 25%, RAY 25%); Big Names 3-Pack (BTC 50%, HYPE 25%, LINK 25%); Solana Meme 3-Pack (WIF 50%, PENGU 25%, USELESS 25%)
- **Perp Token:** 2× long BTC + ETH + SOL · iBEAR. iBEAR moves several times as much as its coins, up or down.
- **Checkout:** Paying with USDT on Ethereum.
- **Build time (median of 20):** 0.190 ms

### Shopping wallet (Pass 12) (`buyer`)

USDC and USDT ready to spend on five chains, plus a little SOL, ETH and BNB.

- **Holdings:** USDC on solana $1,239 (21.1%), SOL on solana $363 (6.2%), ETH on base $630 (10.7%), USDC on base $600 (10.2%), USDT on ethereum $1,998 (34.1%), ETH on ethereum $225 (3.8%), ETH on arbitrum $375 (6.4%), USDC on arbitrum $300 (5.1%), BNB on bnb $135 (2.3%)
- **Activity, last 30 days:** 3 swaps, average $120, typical hold 20 days
- **Read as:** Mid-size, Multi-chain, Mostly stables, Dry powder
- **Top hook (shelf 2 subtitle):** Your stablecoins can buy any coin on any chain in one order. Start with BTC.
- **Shelf order:** 1. Market · 2. Popular · not in your wallet yet · 3. Keep shopping · 4. Top volume today · 5. Buy 3 as a pack · 6. Starter picks · 7. Perp Tokens (lead: iBEAR) · 8. Blue chips · 9. The meme board · 10. A faster week
- **Timeframe / view:** 24h / tiles
- **Quick add:** $25 / $100 / $250
- **Not in your wallet yet:** BTC, HYPE, LINK, GEN, PUMP, SKYAI, DGAI, VVV, AERO, IDOL
- **Why the first one fits:** A well-known coin with deep pools, easy to start with
- **Packs:** Starter 3-Pack (HYPE 50%, JUP 25%, RAY 25%); Put Idle USDC to Work 3-Pack (BTC 50%, LINK 25%, HYPE 25%); Solana Momentum 3-Pack (PUMP 50%, JUP 25%, RAY 25%)
- **Perp Token:** 2× long BTC + ETH + SOL · iBEAR. Most of your wallet is in stablecoins. iBEAR is a small, short-term way to take a leveraged view.
- **Checkout:** Paying with USDT on Ethereum.
- **Build time (median of 20):** 0.263 ms

### Existing LOL power holder (Pass 12 portfolio wallet) (`holder`)

19 balances across five chains, including two Perp Tokens, and LOL rewards waiting.

- **Holdings:** USDC on solana $310 (5.2%), SOL on solana $492 (8.2%), WIF on solana $459 (7.7%), BONK on solana $228 (3.8%), JUP on solana $170 (2.8%), FARTCOIN on solana $167 (2.8%), ETH on ethereum $900 (15%), PEPE on ethereum $356 (6%), UNI on ethereum $265 (4.4%), LINK on ethereum $343 (5.7%), AAVE on ethereum $287 (4.8%), ETH on base $165 (2.8%), AERO on base $560 (9.4%), VIRTUAL on base $241 (4%), HYPE on hyperevm $600 (10%), CAKE on bnb $202 (3.4%), BNB on bnb $36 (0.6%), BULL on hyperevm $122 (2%), BEAR on hyperevm $82 (1.4%)
- **Activity, last 30 days:** 14 swaps, average $110, typical hold 12 days
- **Read as:** Mid-size, Multi-chain, Balanced, Active swing
- **Top hook (shelf 2 subtitle):** You have 498.75 LOL waiting. Here are popular coins you don't own yet.
- **Shelf order:** 1. Market · 2. Popular · not in your wallet yet · 3. Keep shopping · 4. Your LOL rewards · 5. Buy 3 as a pack · 6. Perp Tokens (lead: iBULL) · 7. A faster week · 8. The meme board · 9. Blue chips · 10. What whales are doing
- **Timeframe / view:** 24h / tiles
- **Quick add:** $25 / $100 / $250
- **Not in your wallet yet:** GEN, PUMP, SKYAI, DGAI, VVV, IDOL, STONK, XDP, VELVET, RAY
- **Why the first one fits:** Among the most swapped coins in the last 24 hours
- **Packs:** Multi-Chain 3-Pack (VVV 50%, ASTER 25%, ENA 25%); Meme Mix 3-Pack (PENGU 50%, USELESS 25%, TRUMP 25%); Solana DeFi 3-Pack (KMNO 50%, RAY 25%, PUMP 25%)
- **Perp Token:** 3× short BTC + HYPE · iBULL. iBULL moves several times as much as its coins, up or down.
- **Checkout:** Paying with USDC on Solana.
- **Build time (median of 20):** 0.213 ms

### Dust and low-gas trouble wallet (Pass 12 limited balance) (`trouble`)

Money sits on Ethereum and BNB, but almost no SOL for fees, and a half-finished order.

- **Holdings:** USDC on solana $38 (2.3%), SOL on solana $0 (0%), USDC on ethereum $900 (55%), USDT on bnb $639 (39.1%), BNB on bnb $9 (0.5%), POPCAT on solana $48 (3%)
- **Activity, last 30 days:** 2 swaps, average $50, typical hold 6 days
- **Read as:** Small, Multi-chain, Mostly stables, Dry powder
- **Top hook (shelf 2 subtitle):** The money already in your wallet can pay for coins on any chain, even if one chain is short on network fees.
- **Shelf order:** 1. Market · 2. Popular · not in your wallet yet · 3. Easy to pay for from where your money is · 4. Buy 3 as a pack · 5. Starter picks · 6. The meme board · 7. A faster week · 8. Perp Tokens (lead: BULL) · 9. Blue chips
- **Timeframe / view:** 24h / tiles
- **Quick add:** $10 / $25 / $50
- **Not in your wallet yet:** SOL, ETH, BTC, HYPE, LINK, JUP, RAY, AAVE, GEN, PUMP
- **Why the first one fits:** Can be paid for with the money already in your wallet
- **Packs:** Starter 3-Pack (SOL 50%, JUP 25%, RAY 25%); Meme Mix 3-Pack (PENGU 50%, USELESS 25%, TRUMP 25%); Blue-Chip 3-Pack (BTC 50%, SOL 25%, HYPE 25%)
- **Perp Token:** 3× long BTC + HYPE · BULL. BULL can be paid from the USDC or USDT you already hold, from $10.
- **Checkout:** Paying with USDC on Ethereum. Not enough SOL for network fees on Solana. Pay with USDC on Ethereum, or let checkout add a little gas that stays yours.
- **Build time (median of 20):** 0.150 ms

### Concentrated BTC holder (`btc_hodler`)

$85K, 88% in BTC and wrapped BTC on Ethereum. Buys rarely and holds for years.

- **Holdings:** WBTC on ethereum $52,000 (61.2%), CBBTC on ethereum $22,800 (26.8%), ETH on ethereum $6,000 (7.1%), USDC on ethereum $4,200 (4.9%)
- **Activity, last 30 days:** 1 swaps, average $2,500, typical hold 420 days
- **Read as:** Affluent, Ethereum only, Extreme, Blue-chip holder
- **Top hook (shelf 2 subtitle):** Most of your wallet is in BTC. VOL, 6× short BTC, can offset part of a BTC drop for a day or two.
- **Shelf order:** 1. Market · 2. Popular · not in your wallet yet · 3. Perp Tokens (lead: VOL) · 4. Blue chips you don't own · 5. Real-world asset coins · 6. Buy 3 as a pack · 7. What whales are doing · 8. DeFi leaders · 9. A faster week
- **Timeframe / view:** 30d / tiles
- **Quick add:** $100 / $500 / $1,000 (slice badge on $1,000)
- **Not in your wallet yet:** SOL, HYPE, LINK, ENA, UNI, AAVE, PAXG, XAUT, JUP, MORPHO
- **Why the first one fits:** A large, well-known coin you don't own yet
- **Packs:** Majors 3-Pack (HYPE 50%, SOL 25%, LINK 25%); Gold + Blue-Chip 3-Pack (PAXG 50%, SOL 25%, LINK 25%); DeFi Builders 3-Pack (ENA 50%, AAVE 25%, UNI 25%)
- **Perp Token:** Hedge half your BTC today. $6,235 of VOL offsets about half of your $74,800 in BTC right now. It drifts after a day or two, and can lose even when BTC falls.
- **Checkout:** Paying with USDC on Ethereum. For orders of $1,000 or more, Turtle or Fox can buy in smaller slices over time.
- **Build time (median of 20):** 0.121 ms

### Concentrated ETH DeFi maxi (`eth_maxi`)

$46K, mostly ETH and staked ETH, plus AAVE and UNI.

- **Holdings:** ETH on ethereum $25,000 (54.3%), STETH on ethereum $12,700 (27.6%), AAVE on ethereum $3,600 (7.8%), UNI on ethereum $2,900 (6.3%), USDC on ethereum $1,800 (3.9%)
- **Activity, last 30 days:** 6 swaps, average $900, typical hold 95 days
- **Read as:** Mid-size, Ethereum only, Extreme, DeFi builder
- **Top hook (shelf 2 subtitle):** DeFi coins you don't own yet, starting with ENA.
- **Shelf order:** 1. Market · 2. Popular · not in your wallet yet · 3. DeFi leaders · 4. Blue chips you don't own · 5. Buy 3 as a pack · 6. Perp Tokens (lead: BEAR) · 7. A faster week · 8. What whales are doing · 9. Real-world asset coins
- **Timeframe / view:** 7d / tiles
- **Quick add:** $25 / $100 / $250
- **Not in your wallet yet:** ENA, MORPHO, SKY, JUP, RAY, CRV, ETHFI, SOL, HYPE, LINK
- **Why the first one fits:** A DeFi coin to go with your ETH and DeFi holdings
- **Packs:** DeFi Builders 3-Pack (ENA 50%, SKY 25%, MORPHO 25%); Solana DeFi 3-Pack (JUP 50%, RAY 25%, PUMP 25%); Blue-Chip 3-Pack (BTC 50%, SOL 25%, HYPE 25%)
- **Perp Token:** 2× short BTC + ETH + SOL · BEAR. Most of your wallet is in ETH. BEAR goes up when BTC, ETH and SOL go down. It is a short-term trade, not insurance.
- **Checkout:** Paying with USDC on Ethereum.
- **Build time (median of 20):** 0.117 ms

### Pure Solana meme sniper (`sol_meme_sniper`)

$4.2K spread over 14 small Solana meme bags. 60+ swaps a month.

- **Holdings:** SOL on solana $900 (21.4%), WIF on solana $520 (12.4%), BONK on solana $410 (9.8%), PUMP on solana $380 (9%), POPCAT on solana $300 (7.1%), FARTCOIN on solana $260 (6.2%), PNUT on solana $210 (5%), MOODENG on solana $190 (4.5%), MEW on solana $170 (4%), GIGA on solana $150 (3.6%), CHILLGUY on solana $140 (3.3%), USELESS on solana $130 (3.1%), GRIFFAIN on solana $120 (2.9%), TRUMP on solana $110 (2.6%), USDC on solana $210 (5%)
- **Activity, last 30 days:** 68 swaps, average $85, typical hold 1.5 days
- **Read as:** Small, Solana only, Balanced, Meme sniper
- **Top hook (shelf 2 subtitle):** Solana movers you don't own yet, starting with PENGU. The 1-hour view is on.
- **Shelf order:** 1. Market · 2. Popular · not in your wallet yet · 3. Hot on Solana · 4. 1-hour volume spikes · 5. The meme board · 6. Buy 3 as a pack · 7. Perp Tokens (lead: iVOL) · 8. A faster week · 9. Moving both ways
- **Timeframe / view:** 1h / table
- **Quick add:** $10 / $25 / $50
- **Not in your wallet yet:** PENGU, BOME, ZEREBRO, JUP, RAY, GEN, SKYAI, DGAI, ETH, VVV
- **Why the first one fits:** You hold WIF and BONK. This Solana meme is among the most swapped today.
- **Packs:** Solana Momentum 3-Pack (PENGU 50%, JUP 25%, RAY 25%); Meme Mix 3-Pack (PENGU 50%, BRETT 25%, BOME 25%); Blue-Chip 3-Pack (BTC 50%, ETH 25%, HYPE 25%)
- **Perp Token:** 6× long BTC · iVOL. For fast traders: iVOL moves several times as much as BTC, up or down.
- **Checkout:** Paying with USDC on Solana.
- **Build time (median of 20):** 0.170 ms

### Dry-powder stablecoin whale (`dry_powder_whale`)

$620K in USDC and USDT across Ethereum and Solana, waiting for momentum.

- **Holdings:** USDC on ethereum $310,000 (50%), USDT on ethereum $150,000 (24.2%), USDC on solana $120,000 (19.4%), ETH on ethereum $25,000 (4%), SOL on solana $15,000 (2.4%)
- **Activity, last 30 days:** 2 swaps, average $40,000, typical hold 60 days
- **Read as:** Whale, Multi-chain, Mostly stables, Dry powder
- **Top hook (shelf 2 subtitle):** Most of your wallet is in stablecoins. Here are today's most traded coins, and big orders can be bought in slices.
- **Shelf order:** 1. Market · 2. Popular · not in your wallet yet · 3. Top volume today · 4. Buy 3 as a pack · 5. Big orders, bought in slices · 6. Perp Tokens (lead: iVOL) · 7. Blue chips · 8. A faster week · 9. What whales are doing
- **Timeframe / view:** 24h / tiles
- **Quick add:** $500 / $2,500 / $10,000 (slice badge on $2,500, $10,000)
- **Not in your wallet yet:** BTC, ORE, GEN, SKYAI, AERO, DGAI, VVV, UNI, PUMP, XAUT
- **Why the first one fits:** One of the most traded coins on the pools we track today
- **Packs:** Put Idle USDC to Work 3-Pack (BTC 50%, LINK 25%, HYPE 25%); DeFi Builders 3-Pack (ENA 50%, AAVE 25%, UNI 25%); Meme Mix 3-Pack (PENGU 50%, USELESS 25%, TRUMP 25%)
- **Perp Token:** 6× long BTC · iVOL. Most of your wallet is in stablecoins. iVOL is a small, short-term way to take a leveraged view.
- **Checkout:** Paying with USDC on Ethereum. For orders of $1,000 or more, Turtle or Fox can buy in smaller slices over time.
- **Build time (median of 20):** 0.138 ms

### Base social-meme trader (`base_social`)

$6.8K on Base: BRETT, DEGEN, AERO and ETH.

- **Holdings:** ETH on base $2,400 (35.3%), BRETT on base $1,500 (22.1%), DEGEN on base $1,100 (16.2%), AERO on base $900 (13.2%), TOSHI on base $400 (5.9%), USDC on base $500 (7.4%)
- **Activity, last 30 days:** 22 swaps, average $140, typical hold 4 days
- **Read as:** Mid-size, Base only, Balanced, Meme sniper
- **Top hook (shelf 2 subtitle):** Base movers you don't own yet, starting with VIRTUAL.
- **Shelf order:** 1. Market · 2. Popular · not in your wallet yet · 3. Hot on Base · 4. The meme board · 5. Buy 3 as a pack · 6. Perp Tokens (lead: iBEAR) · 7. A faster week · 8. Moving both ways · 9. Blue chips
- **Timeframe / view:** 24h / table
- **Quick add:** $25 / $100 / $250
- **Not in your wallet yet:** VIRTUAL, VVV, MORPHO, WIF, PENGU, FARTCOIN, POPCAT, USELESS, SOL, GEN
- **Why the first one fits:** On Base, where most of your wallet is
- **Packs:** Base Movers 3-Pack (MORPHO 50%, VIRTUAL 25%, VVV 25%); Meme Mix 3-Pack (PENGU 50%, USELESS 25%, TRUMP 25%); Blue-Chip 3-Pack (BTC 50%, SOL 25%, HYPE 25%)
- **Perp Token:** 2× long BTC + ETH + SOL · iBEAR. For fast traders: iBEAR moves several times as much as BTC, ETH and SOL, up or down.
- **Checkout:** Paying with USDC on Base.
- **Build time (median of 20):** 0.136 ms

### BNB Chain retail trader (`bnb_retail`)

$680 on BNB Chain: BNB, CAKE, FLOKI and USDT.

- **Holdings:** BNB on bnb $300 (44.1%), CAKE on bnb $160 (23.5%), FLOKI on bnb $120 (17.6%), USDT on bnb $100 (14.7%)
- **Activity, last 30 days:** 9 swaps, average $45, typical hold 9 days
- **Read as:** Small, BNB only, Balanced, Active swing
- **Top hook (shelf 2 subtitle):** BNB Chain coins you don't own yet, starting with ASTER.
- **Shelf order:** 1. Market · 2. Popular · not in your wallet yet · 3. Hot on BNB Chain · 4. Buy 3 as a pack · 5. The meme board · 6. Blue chips · 7. A faster week · 8. Perp Tokens (lead: iBEAR) · 9. What whales are doing
- **Timeframe / view:** 24h / tiles
- **Quick add:** $10 / $25 / $50
- **Not in your wallet yet:** ASTER, TWT, CHEEMS, BROCCOLI, MUBARAK, BABYDOGE, SOL, GEN, PUMP, SKYAI
- **Why the first one fits:** On BNB Chain, where your wallet is
- **Packs:** BNB Chain 3-Pack (CHEEMS 50%, ASTER 25%, TWT 25%); Blue-Chip 3-Pack (BTC 50%, SOL 25%, HYPE 25%); Meme Mix 3-Pack (PENGU 50%, USELESS 25%, TRUMP 25%)
- **Perp Token:** 2× long BTC + ETH + SOL · iBEAR. iBEAR moves several times as much as its coins, up or down.
- **Checkout:** Paying with USDT on BNB Chain.
- **Build time (median of 20):** 0.122 ms

### HyperEVM perps power user (`hyperevm_perps`)

$18.5K on HyperEVM: HYPE, USDC and two Perp Tokens. Already uses leverage.

- **Holdings:** HYPE on hyperevm $9,200 (49.7%), USDC on hyperevm $4,800 (25.9%), iVOL on hyperevm $2,500 (13.5%), BULL on hyperevm $2,000 (10.8%)
- **Activity, last 30 days:** 41 swaps, average $650, typical hold 2 days
- **Read as:** Mid-size, HyperEVM only, Balanced, Perps user
- **Top hook (shelf 2 subtitle):** Perp Tokens you don't hold yet, starting with 2× long BTC + ETH + SOL · iBEAR.
- **Shelf order:** 1. Market · 2. Popular · not in your wallet yet · 3. Perp Tokens (lead: iBEAR) · 4. HyperEVM coins · 5. Buy 3 as a pack · 6. Top volume today · 7. A faster week · 8. Moving both ways · 9. Blue chips
- **Timeframe / view:** 24h / table
- **Quick add:** $25 / $100 / $250
- **Not in your wallet yet:** ASTER, JUP, ENA, PUMP, SKY, SOL, GEN, SKYAI, DGAI, ETH
- **Why the first one fits:** Tied to perps trading, like the coins you already use
- **Packs:** Perps-Scene 3-Pack (ENA 50%, ASTER 25%, JUP 25%); Blue-Chip 3-Pack (BTC 50%, SOL 25%, ETH 25%); Solana Momentum 3-Pack (SOL 50%, JUP 25%, RAY 25%)
- **Perp Token:** 2× long BTC + ETH + SOL · iBEAR. You already use leverage. iBEAR is a Perp Token you don't hold yet.
- **Checkout:** Paying with USDC on HyperEVM.
- **Build time (median of 20):** 0.122 ms

### RWA and blue-chip allocator (`rwa_allocator`)

$12.6K in ONDO, ENA, LINK, SOL and USDC. Careful swing trader.

- **Holdings:** ONDO on ethereum $3,200 (25.4%), ENA on ethereum $2,600 (20.6%), LINK on ethereum $2,400 (19%), SOL on solana $2,200 (17.5%), USDC on ethereum $2,200 (17.5%)
- **Activity, last 30 days:** 5 swaps, average $700, typical hold 35 days
- **Read as:** Mid-size, Multi-chain, Balanced, Active swing
- **Top hook (shelf 2 subtitle):** Real-world asset and blue-chip coins you don't own yet, starting with PAXG.
- **Shelf order:** 1. Market · 2. Popular · not in your wallet yet · 3. Real-world asset coins · 4. Blue chips you don't own · 5. DeFi leaders · 6. Buy 3 as a pack · 7. A faster week · 8. Perp Tokens (lead: iBEAR) · 9. What whales are doing
- **Timeframe / view:** 7d / tiles
- **Quick add:** $25 / $100 / $250
- **Not in your wallet yet:** PAXG, XAUT, ETH, BTC, HYPE, AAVE, UNI, JUP, SKY, MORPHO
- **Why the first one fits:** A gold-backed coin you don't own yet
- **Packs:** Gold + Blue-Chip 3-Pack (PAXG 50%, ETH 25%, BTC 25%); DeFi Builders 3-Pack (SKY 50%, AAVE 25%, UNI 25%); Blue-Chip 3-Pack (BTC 50%, ETH 25%, HYPE 25%)
- **Perp Token:** 2× long BTC + ETH + SOL · iBEAR. iBEAR moves several times as much as its coins, up or down.
- **Checkout:** Paying with USDC on Ethereum.
- **Build time (median of 20):** 0.110 ms

### Long-term multi-cycle whale (`cycle_whale`)

$1.85M across BTC, ETH, SOL, LINK and USDC. Fewer than 2 swaps a month.

- **Holdings:** WBTC on ethereum $740,000 (40%), ETH on ethereum $462,500 (25%), SOL on solana $277,500 (15%), LINK on ethereum $92,500 (5%), USDC on ethereum $185,000 (10%), USDC on solana $92,500 (5%)
- **Activity, last 30 days:** 1 swaps, average $60,000, typical hold 600 days
- **Read as:** Whale, Multi-chain, Balanced, Blue-chip holder
- **Top hook (shelf 2 subtitle):** You hold $740,000 of BTC. VOL can offset part of a BTC drop for a day or two, and big orders can be bought in slices.
- **Shelf order:** 1. Market · 2. Popular · not in your wallet yet · 3. Perp Tokens (lead: VOL) · 4. Big orders, bought in slices · 5. Blue chips you don't own · 6. What whales are doing · 7. Buy 3 as a pack · 8. Real-world asset coins · 9. A faster week
- **Timeframe / view:** 30d / tiles
- **Quick add:** $500 / $2,500 / $10,000 (slice badge on $2,500, $10,000)
- **Not in your wallet yet:** HYPE, ENA, AAVE, UNI, PAXG, XAUT, GEN, PUMP, SKYAI, DGAI
- **Why the first one fits:** A large, well-known coin you don't own yet
- **Packs:** Majors 3-Pack (HYPE 50%, ENA 25%, UNI 25%); Gold + Blue-Chip 3-Pack (PAXG 50%, HYPE 25%, ENA 25%); DeFi Builders 3-Pack (ENA 50%, AAVE 25%, UNI 25%)
- **Perp Token:** Hedge half your BTC today. $61,665 of VOL offsets about half of your $740,000 in BTC right now. It drifts after a day or two, and can lose even when BTC falls.
- **Checkout:** Paying with USDC on Ethereum. For orders of $1,000 or more, Turtle or Fox can buy in smaller slices over time.
- **Build time (median of 20):** 0.136 ms

### High-beta AI and gaming speculator (`ai_gaming`)

$7.2K in TAO, RENDER, FET, VIRTUAL and IMX.

- **Holdings:** TAO on ethereum $2,200 (30.6%), RENDER on solana $1,500 (20.8%), FET on ethereum $1,200 (16.7%), VIRTUAL on base $1,100 (15.3%), IMX on ethereum $600 (8.3%), USDC on ethereum $600 (8.3%)
- **Activity, last 30 days:** 11 swaps, average $300, typical hold 10 days
- **Read as:** Mid-size, Multi-chain, Balanced, Active swing
- **Top hook (shelf 2 subtitle):** AI coins you don't own yet, starting with VVV.
- **Shelf order:** 1. Market · 2. Popular · not in your wallet yet · 3. AI coins · 4. A faster week · 5. Buy 3 as a pack · 6. Perp Tokens (lead: iBEAR) · 7. Top volume today · 8. Blue chips · 9. What whales are doing
- **Timeframe / view:** 24h / tiles
- **Quick add:** $25 / $100 / $250
- **Not in your wallet yet:** VVV, GRIFFAIN, GEN, SOL, PUMP, SKYAI, DGAI, ETH, AERO, IDOL
- **Why the first one fits:** An AI coin you don't own yet
- **Packs:** AI 3-Pack (VVV 50%, GRIFFAIN 25%, GEN 25%); Base 3-Pack (AERO 50%, MORPHO 25%, VVV 25%); Blue-Chip 3-Pack (BTC 50%, SOL 25%, HYPE 25%)
- **Perp Token:** 2× long BTC + ETH + SOL · iBEAR. iBEAR moves several times as much as its coins, up or down.
- **Checkout:** Paying with USDC on Ethereum.
- **Build time (median of 20):** 0.136 ms

### Micro-cap degen starter (`micro_degen`)

$145 on Solana, chasing 1-hour volume spikes.

- **Holdings:** SOL on solana $60 (41.4%), BONK on solana $35 (24.1%), POPCAT on solana $25 (17.2%), USDC on solana $25 (17.2%)
- **Activity, last 30 days:** 27 swaps, average $12, typical hold 0.8 days
- **Read as:** Micro, Solana only, Balanced, Meme sniper
- **Top hook (shelf 2 subtitle):** Solana movers you don't own yet, starting with USELESS. The 1-hour view is on.
- **Shelf order:** 1. Market · 2. Popular · not in your wallet yet · 3. 1-hour volume spikes · 4. Hot on Solana · 5. The meme board · 6. Buy 3 as a pack · 7. Perp Tokens (lead: iVOL) · 8. Moving both ways · 9. A faster week
- **Timeframe / view:** 1h / table
- **Quick add:** $10 / $25 / $50
- **Not in your wallet yet:** USELESS, PENGU, FARTCOIN, TRUMP, MOODENG, BOME, WIF, ZEREBRO, GRIFFAIN, JUP
- **Why the first one fits:** You hold BONK and POPCAT. This Solana meme is among the most swapped today.
- **Packs:** Small Meme 3-Pack (PENGU 50%, USELESS 25%, FARTCOIN 25%); Solana Momentum 3-Pack (PUMP 50%, JUP 25%, RAY 25%); Meme Mix 3-Pack (PENGU 50%, USELESS 25%, TRUMP 25%)
- **Perp Token:** 6× long BTC · iVOL. For fast traders: iVOL moves several times as much as BTC, up or down.
- **Checkout:** Paying with USDC on Solana.
- **Build time (median of 20):** 0.109 ms

## Checks

| Result | Check | Detail |
| --- | --- | --- |
| Pass | Library has 16 personas | 16 |
| Pass | Pass 12 persona kept: new |  |
| Pass | Pass 12 persona kept: returning |  |
| Pass | Pass 12 persona kept: buyer |  |
| Pass | Pass 12 persona kept: holder |  |
| Pass | Pass 12 persona kept: trouble |  |
| Pass | Persona ids are unique |  |
| Pass | new: has every required field |  |
| Pass | new: address marked demo_simulation |  |
| Pass | new: activity fields |  |
| Pass | new: concentration fields |  |
| Pass | new: holdings add up to totalUsd | 0.00 vs 0 |
| Pass | new: holdings have symbol, chain, usd, sharePct |  |
| Pass | returning: has every required field |  |
| Pass | returning: address marked demo_simulation |  |
| Pass | returning: activity fields |  |
| Pass | returning: concentration fields |  |
| Pass | returning: holdings add up to totalUsd | 5864.59 vs 5864.59 |
| Pass | returning: holdings have symbol, chain, usd, sharePct |  |
| Pass | buyer: has every required field |  |
| Pass | buyer: address marked demo_simulation |  |
| Pass | buyer: activity fields |  |
| Pass | buyer: concentration fields |  |
| Pass | buyer: holdings add up to totalUsd | 5864.59 vs 5864.59 |
| Pass | buyer: holdings have symbol, chain, usd, sharePct |  |
| Pass | holder: has every required field |  |
| Pass | holder: address marked demo_simulation |  |
| Pass | holder: activity fields |  |
| Pass | holder: concentration fields |  |
| Pass | holder: holdings add up to totalUsd | 5983.62 vs 5983.62 |
| Pass | holder: holdings have symbol, chain, usd, sharePct |  |
| Pass | trouble: has every required field |  |
| Pass | trouble: address marked demo_simulation |  |
| Pass | trouble: activity fields |  |
| Pass | trouble: concentration fields |  |
| Pass | trouble: holdings add up to totalUsd | 1634.48 vs 1634.48 |
| Pass | trouble: holdings have symbol, chain, usd, sharePct |  |
| Pass | btc_hodler: has every required field |  |
| Pass | btc_hodler: address marked demo_simulation |  |
| Pass | btc_hodler: activity fields |  |
| Pass | btc_hodler: concentration fields |  |
| Pass | btc_hodler: holdings add up to totalUsd | 85000.00 vs 85000 |
| Pass | btc_hodler: holdings have symbol, chain, usd, sharePct |  |
| Pass | eth_maxi: has every required field |  |
| Pass | eth_maxi: address marked demo_simulation |  |
| Pass | eth_maxi: activity fields |  |
| Pass | eth_maxi: concentration fields |  |
| Pass | eth_maxi: holdings add up to totalUsd | 46000.00 vs 46000 |
| Pass | eth_maxi: holdings have symbol, chain, usd, sharePct |  |
| Pass | sol_meme_sniper: has every required field |  |
| Pass | sol_meme_sniper: address marked demo_simulation |  |
| Pass | sol_meme_sniper: activity fields |  |
| Pass | sol_meme_sniper: concentration fields |  |
| Pass | sol_meme_sniper: holdings add up to totalUsd | 4200.00 vs 4200 |
| Pass | sol_meme_sniper: holdings have symbol, chain, usd, sharePct |  |
| Pass | dry_powder_whale: has every required field |  |
| Pass | dry_powder_whale: address marked demo_simulation |  |
| Pass | dry_powder_whale: activity fields |  |
| Pass | dry_powder_whale: concentration fields |  |
| Pass | dry_powder_whale: holdings add up to totalUsd | 620000.00 vs 620000 |
| Pass | dry_powder_whale: holdings have symbol, chain, usd, sharePct |  |
| Pass | base_social: has every required field |  |
| Pass | base_social: address marked demo_simulation |  |
| Pass | base_social: activity fields |  |
| Pass | base_social: concentration fields |  |
| Pass | base_social: holdings add up to totalUsd | 6800.00 vs 6800 |
| Pass | base_social: holdings have symbol, chain, usd, sharePct |  |
| Pass | bnb_retail: has every required field |  |
| Pass | bnb_retail: address marked demo_simulation |  |
| Pass | bnb_retail: activity fields |  |
| Pass | bnb_retail: concentration fields |  |
| Pass | bnb_retail: holdings add up to totalUsd | 680.00 vs 680 |
| Pass | bnb_retail: holdings have symbol, chain, usd, sharePct |  |
| Pass | hyperevm_perps: has every required field |  |
| Pass | hyperevm_perps: address marked demo_simulation |  |
| Pass | hyperevm_perps: activity fields |  |
| Pass | hyperevm_perps: concentration fields |  |
| Pass | hyperevm_perps: holdings add up to totalUsd | 18500.00 vs 18500 |
| Pass | hyperevm_perps: holdings have symbol, chain, usd, sharePct |  |
| Pass | rwa_allocator: has every required field |  |
| Pass | rwa_allocator: address marked demo_simulation |  |
| Pass | rwa_allocator: activity fields |  |
| Pass | rwa_allocator: concentration fields |  |
| Pass | rwa_allocator: holdings add up to totalUsd | 12600.00 vs 12600 |
| Pass | rwa_allocator: holdings have symbol, chain, usd, sharePct |  |
| Pass | cycle_whale: has every required field |  |
| Pass | cycle_whale: address marked demo_simulation |  |
| Pass | cycle_whale: activity fields |  |
| Pass | cycle_whale: concentration fields |  |
| Pass | cycle_whale: holdings add up to totalUsd | 1850000.00 vs 1850000 |
| Pass | cycle_whale: holdings have symbol, chain, usd, sharePct |  |
| Pass | ai_gaming: has every required field |  |
| Pass | ai_gaming: address marked demo_simulation |  |
| Pass | ai_gaming: activity fields |  |
| Pass | ai_gaming: concentration fields |  |
| Pass | ai_gaming: holdings add up to totalUsd | 7200.00 vs 7200 |
| Pass | ai_gaming: holdings have symbol, chain, usd, sharePct |  |
| Pass | micro_degen: has every required field |  |
| Pass | micro_degen: address marked demo_simulation |  |
| Pass | micro_degen: activity fields |  |
| Pass | micro_degen: concentration fields |  |
| Pass | micro_degen: holdings add up to totalUsd | 145.00 vs 145 |
| Pass | micro_degen: holdings have symbol, chain, usd, sharePct |  |
| Pass | Has a micro wallet near $145 |  |
| Pass | Has a small wallet near $680 |  |
| Pass | Has mid wallets between $4,200 and $18,500 |  |
| Pass | Has an affluent wallet near $85,000 |  |
| Pass | Has whale wallets near $480K+ and $1.85M |  |
| Pass | Chain mix covered: none |  |
| Pass | Chain mix covered: single_solana |  |
| Pass | Chain mix covered: single_ethereum |  |
| Pass | Chain mix covered: single_base |  |
| Pass | Chain mix covered: single_bnb |  |
| Pass | Chain mix covered: single_hyperevm |  |
| Pass | Chain mix covered: multi_chain |  |
| Pass | new: runs with no error |  |
| Pass | new: under 5 ms (median of 20 runs) | 0.154 ms |
| Pass | returning: runs with no error |  |
| Pass | returning: under 5 ms (median of 20 runs) | 0.190 ms |
| Pass | buyer: runs with no error |  |
| Pass | buyer: under 5 ms (median of 20 runs) | 0.263 ms |
| Pass | holder: runs with no error |  |
| Pass | holder: under 5 ms (median of 20 runs) | 0.213 ms |
| Pass | trouble: runs with no error |  |
| Pass | trouble: under 5 ms (median of 20 runs) | 0.150 ms |
| Pass | btc_hodler: runs with no error |  |
| Pass | btc_hodler: under 5 ms (median of 20 runs) | 0.121 ms |
| Pass | eth_maxi: runs with no error |  |
| Pass | eth_maxi: under 5 ms (median of 20 runs) | 0.117 ms |
| Pass | sol_meme_sniper: runs with no error |  |
| Pass | sol_meme_sniper: under 5 ms (median of 20 runs) | 0.170 ms |
| Pass | dry_powder_whale: runs with no error |  |
| Pass | dry_powder_whale: under 5 ms (median of 20 runs) | 0.138 ms |
| Pass | base_social: runs with no error |  |
| Pass | base_social: under 5 ms (median of 20 runs) | 0.136 ms |
| Pass | bnb_retail: runs with no error |  |
| Pass | bnb_retail: under 5 ms (median of 20 runs) | 0.122 ms |
| Pass | hyperevm_perps: runs with no error |  |
| Pass | hyperevm_perps: under 5 ms (median of 20 runs) | 0.122 ms |
| Pass | rwa_allocator: runs with no error |  |
| Pass | rwa_allocator: under 5 ms (median of 20 runs) | 0.110 ms |
| Pass | cycle_whale: runs with no error |  |
| Pass | cycle_whale: under 5 ms (median of 20 runs) | 0.136 ms |
| Pass | ai_gaming: runs with no error |  |
| Pass | ai_gaming: under 5 ms (median of 20 runs) | 0.136 ms |
| Pass | micro_degen: runs with no error |  |
| Pass | micro_degen: under 5 ms (median of 20 runs) | 0.109 ms |
| Pass | new: profile sizeBand = empty | got empty |
| Pass | new: profile chainProfile = none | got none |
| Pass | new: profile traderStyle = newcomer | got newcomer |
| Pass | new: shelf 1 is Market |  |
| Pass | new: shelf 2 is the Popular / Most swapped shelf |  |
| Pass | new: Perp Tokens never above shelf 3 |  |
| Pass | new: no duplicate shelves |  |
| Pass | new: 8 to 12 recommendations | 10 |
| Pass | new: no held coin in recommendations |  |
| Pass | new: no duplicate recommendations |  |
| Pass | new: every recommendation has a plain-English reason |  |
| Pass | new: every recommended coin is on the shelves |  |
| Pass | new: no stablecoin or Perp Token in recommendations |  |
| Pass | new: 3 packs | 3 |
| Pass | new: pack Starter 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | new: pack Starter 3-Pack uses coins not in the wallet | SOL+JUP+RAY |
| Pass | new: pack Blue-Chip 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | new: pack Blue-Chip 3-Pack uses coins not in the wallet | BTC+SOL+HYPE |
| Pass | new: pack Meme Mix 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | new: pack Meme Mix 3-Pack uses coins not in the wallet | PENGU+USELESS+TRUMP |
| Pass | new: packs are different from each other |  |
| Pass | new: 3 quick-add amounts, rising |  |
| Pass | new: timeframe is 1h, 24h, 7d or 30d |  |
| Pass | new: display is tiles or table |  |
| Pass | new: no payment token before connecting |  |
| Pass | new: zero AI credits |  |
| Pass | returning: profile sizeBand = active | got active |
| Pass | returning: profile chainProfile = multi_chain | got multi_chain |
| Pass | returning: profile concentrationRisk = dry_powder | got dry_powder |
| Pass | returning: profile traderStyle = newcomer | got newcomer |
| Pass | returning: shelf 1 is Market |  |
| Pass | returning: shelf 2 is the Popular / Most swapped shelf |  |
| Pass | returning: Perp Tokens never above shelf 3 |  |
| Pass | returning: no duplicate shelves |  |
| Pass | returning: Keep shopping sits right under shelf 2 | market,popular_not_owned,keep_shopping,packs,starter_picks,blue_chips,perp_tokens,meme_board,faster_week |
| Pass | returning: 8 to 12 recommendations | 10 |
| Pass | returning: no held coin in recommendations |  |
| Pass | returning: no duplicate recommendations |  |
| Pass | returning: every recommendation has a plain-English reason |  |
| Pass | returning: every recommended coin is on the shelves |  |
| Pass | returning: no stablecoin or Perp Token in recommendations |  |
| Pass | returning: 3 packs | 3 |
| Pass | returning: pack Solana Momentum 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | returning: pack Solana Momentum 3-Pack uses coins not in the wallet | PUMP+JUP+RAY |
| Pass | returning: pack Big Names 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | returning: pack Big Names 3-Pack uses coins not in the wallet | BTC+HYPE+LINK |
| Pass | returning: pack Solana Meme 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | returning: pack Solana Meme 3-Pack uses coins not in the wallet | WIF+PENGU+USELESS |
| Pass | returning: packs are different from each other |  |
| Pass | returning: 3 quick-add amounts, rising |  |
| Pass | returning: timeframe is 1h, 24h, 7d or 30d |  |
| Pass | returning: display is tiles or table |  |
| Pass | returning: Perp Token keeps the opt-in sheet |  |
| Pass | returning: Perp Token not one the wallet already holds |  |
| Pass | returning: payment token chosen from the wallet |  |
| Pass | returning: zero AI credits |  |
| Pass | buyer: profile sizeBand = active | got active |
| Pass | buyer: profile chainProfile = multi_chain | got multi_chain |
| Pass | buyer: profile concentrationRisk = dry_powder | got dry_powder |
| Pass | buyer: profile traderStyle = dry_powder_hunter | got dry_powder_hunter |
| Pass | buyer: shelf 1 is Market |  |
| Pass | buyer: shelf 2 is the Popular / Most swapped shelf |  |
| Pass | buyer: Perp Tokens never above shelf 3 |  |
| Pass | buyer: no duplicate shelves |  |
| Pass | buyer: Keep shopping sits right under shelf 2 | market,popular_not_owned,keep_shopping,top_volume,packs,starter_picks,perp_tokens,blue_chips,meme_board,faster_week |
| Pass | buyer: 8 to 12 recommendations | 10 |
| Pass | buyer: no held coin in recommendations |  |
| Pass | buyer: no duplicate recommendations |  |
| Pass | buyer: every recommendation has a plain-English reason |  |
| Pass | buyer: every recommended coin is on the shelves |  |
| Pass | buyer: no stablecoin or Perp Token in recommendations |  |
| Pass | buyer: 3 packs | 3 |
| Pass | buyer: pack Starter 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | buyer: pack Starter 3-Pack uses coins not in the wallet | HYPE+JUP+RAY |
| Pass | buyer: pack Put Idle USDC to Work 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | buyer: pack Put Idle USDC to Work 3-Pack uses coins not in the wallet | BTC+LINK+HYPE |
| Pass | buyer: pack Solana Momentum 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | buyer: pack Solana Momentum 3-Pack uses coins not in the wallet | PUMP+JUP+RAY |
| Pass | buyer: packs are different from each other |  |
| Pass | buyer: 3 quick-add amounts, rising |  |
| Pass | buyer: timeframe is 1h, 24h, 7d or 30d |  |
| Pass | buyer: display is tiles or table |  |
| Pass | buyer: Perp Token keeps the opt-in sheet |  |
| Pass | buyer: Perp Token not one the wallet already holds |  |
| Pass | buyer: payment token chosen from the wallet |  |
| Pass | buyer: zero AI credits |  |
| Pass | holder: profile sizeBand = active | got active |
| Pass | holder: profile chainProfile = multi_chain | got multi_chain |
| Pass | holder: profile traderStyle = active_swing | got active_swing |
| Pass | holder: shelf 1 is Market |  |
| Pass | holder: shelf 2 is the Popular / Most swapped shelf |  |
| Pass | holder: Perp Tokens never above shelf 3 |  |
| Pass | holder: no duplicate shelves |  |
| Pass | holder: Keep shopping sits right under shelf 2 | market,popular_not_owned,keep_shopping,lol_rewards,packs,perp_tokens,faster_week,meme_board,blue_chips,whales |
| Pass | holder: 8 to 12 recommendations | 10 |
| Pass | holder: no held coin in recommendations |  |
| Pass | holder: no duplicate recommendations |  |
| Pass | holder: every recommendation has a plain-English reason |  |
| Pass | holder: every recommended coin is on the shelves |  |
| Pass | holder: no stablecoin or Perp Token in recommendations |  |
| Pass | holder: 3 packs | 3 |
| Pass | holder: pack Multi-Chain 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | holder: pack Multi-Chain 3-Pack uses coins not in the wallet | VVV+ASTER+ENA |
| Pass | holder: pack Meme Mix 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | holder: pack Meme Mix 3-Pack uses coins not in the wallet | PENGU+USELESS+TRUMP |
| Pass | holder: pack Solana DeFi 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | holder: pack Solana DeFi 3-Pack uses coins not in the wallet | KMNO+RAY+PUMP |
| Pass | holder: packs are different from each other |  |
| Pass | holder: 3 quick-add amounts, rising |  |
| Pass | holder: timeframe is 1h, 24h, 7d or 30d |  |
| Pass | holder: display is tiles or table |  |
| Pass | holder: Perp Token keeps the opt-in sheet |  |
| Pass | holder: Perp Token not one the wallet already holds |  |
| Pass | holder: payment token chosen from the wallet |  |
| Pass | holder: zero AI credits |  |
| Pass | trouble: profile sizeBand = retail | got retail |
| Pass | trouble: profile traderStyle = dry_powder_hunter | got dry_powder_hunter |
| Pass | trouble: shelf 1 is Market |  |
| Pass | trouble: shelf 2 is the Popular / Most swapped shelf |  |
| Pass | trouble: Perp Tokens never above shelf 3 |  |
| Pass | trouble: no duplicate shelves |  |
| Pass | trouble: 8 to 12 recommendations | 10 |
| Pass | trouble: no held coin in recommendations |  |
| Pass | trouble: no duplicate recommendations |  |
| Pass | trouble: every recommendation has a plain-English reason |  |
| Pass | trouble: every recommended coin is on the shelves |  |
| Pass | trouble: no stablecoin or Perp Token in recommendations |  |
| Pass | trouble: 3 packs | 3 |
| Pass | trouble: pack Starter 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | trouble: pack Starter 3-Pack uses coins not in the wallet | SOL+JUP+RAY |
| Pass | trouble: pack Meme Mix 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | trouble: pack Meme Mix 3-Pack uses coins not in the wallet | PENGU+USELESS+TRUMP |
| Pass | trouble: pack Blue-Chip 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | trouble: pack Blue-Chip 3-Pack uses coins not in the wallet | BTC+SOL+HYPE |
| Pass | trouble: packs are different from each other |  |
| Pass | trouble: 3 quick-add amounts, rising |  |
| Pass | trouble: timeframe is 1h, 24h, 7d or 30d |  |
| Pass | trouble: display is tiles or table |  |
| Pass | trouble: Perp Token keeps the opt-in sheet |  |
| Pass | trouble: Perp Token not one the wallet already holds |  |
| Pass | trouble: payment token chosen from the wallet |  |
| Pass | trouble: low gas gets a gas note |  |
| Pass | trouble: zero AI credits |  |
| Pass | btc_hodler: profile sizeBand = affluent | got affluent |
| Pass | btc_hodler: profile chainProfile = single_ethereum | got single_ethereum |
| Pass | btc_hodler: profile concentrationRisk = extreme | got extreme |
| Pass | btc_hodler: profile traderStyle = bluechip_hodler | got bluechip_hodler |
| Pass | btc_hodler: shelf 1 is Market |  |
| Pass | btc_hodler: shelf 2 is the Popular / Most swapped shelf |  |
| Pass | btc_hodler: Perp Tokens never above shelf 3 |  |
| Pass | btc_hodler: no duplicate shelves |  |
| Pass | btc_hodler: 8 to 12 recommendations | 10 |
| Pass | btc_hodler: no held coin in recommendations |  |
| Pass | btc_hodler: no duplicate recommendations |  |
| Pass | btc_hodler: every recommendation has a plain-English reason |  |
| Pass | btc_hodler: every recommended coin is on the shelves |  |
| Pass | btc_hodler: no stablecoin or Perp Token in recommendations |  |
| Pass | btc_hodler: 3 packs | 3 |
| Pass | btc_hodler: pack Majors 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | btc_hodler: pack Majors 3-Pack uses coins not in the wallet | HYPE+SOL+LINK |
| Pass | btc_hodler: pack Gold + Blue-Chip 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | btc_hodler: pack Gold + Blue-Chip 3-Pack uses coins not in the wallet | PAXG+SOL+LINK |
| Pass | btc_hodler: pack DeFi Builders 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | btc_hodler: pack DeFi Builders 3-Pack uses coins not in the wallet | ENA+AAVE+UNI |
| Pass | btc_hodler: packs are different from each other |  |
| Pass | btc_hodler: 3 quick-add amounts, rising |  |
| Pass | btc_hodler: $1,000+ quick add carries the slice badge |  |
| Pass | btc_hodler: timeframe is 1h, 24h, 7d or 30d |  |
| Pass | btc_hodler: display is tiles or table |  |
| Pass | btc_hodler: VOL hedge only when BTC held >= $120 |  |
| Pass | btc_hodler: BTC holder gets the VOL hedge | VOL |
| Pass | btc_hodler: VOL never offered as a hedge without BTC |  |
| Pass | btc_hodler: Perp Token keeps the opt-in sheet |  |
| Pass | btc_hodler: Perp Token not one the wallet already holds |  |
| Pass | btc_hodler: payment token chosen from the wallet |  |
| Pass | btc_hodler: big wallet gets the Turtle/Fox slice suggestion |  |
| Pass | btc_hodler: zero AI credits |  |
| Pass | eth_maxi: profile sizeBand = active | got active |
| Pass | eth_maxi: profile chainProfile = single_ethereum | got single_ethereum |
| Pass | eth_maxi: profile concentrationRisk = extreme | got extreme |
| Pass | eth_maxi: profile traderStyle = defi_builder | got defi_builder |
| Pass | eth_maxi: shelf 1 is Market |  |
| Pass | eth_maxi: shelf 2 is the Popular / Most swapped shelf |  |
| Pass | eth_maxi: Perp Tokens never above shelf 3 |  |
| Pass | eth_maxi: no duplicate shelves |  |
| Pass | eth_maxi: 8 to 12 recommendations | 10 |
| Pass | eth_maxi: no held coin in recommendations |  |
| Pass | eth_maxi: no duplicate recommendations |  |
| Pass | eth_maxi: every recommendation has a plain-English reason |  |
| Pass | eth_maxi: every recommended coin is on the shelves |  |
| Pass | eth_maxi: no stablecoin or Perp Token in recommendations |  |
| Pass | eth_maxi: 3 packs | 3 |
| Pass | eth_maxi: pack DeFi Builders 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | eth_maxi: pack DeFi Builders 3-Pack uses coins not in the wallet | ENA+SKY+MORPHO |
| Pass | eth_maxi: pack Solana DeFi 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | eth_maxi: pack Solana DeFi 3-Pack uses coins not in the wallet | JUP+RAY+PUMP |
| Pass | eth_maxi: pack Blue-Chip 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | eth_maxi: pack Blue-Chip 3-Pack uses coins not in the wallet | BTC+SOL+HYPE |
| Pass | eth_maxi: packs are different from each other |  |
| Pass | eth_maxi: 3 quick-add amounts, rising |  |
| Pass | eth_maxi: timeframe is 1h, 24h, 7d or 30d |  |
| Pass | eth_maxi: display is tiles or table |  |
| Pass | eth_maxi: Perp Token keeps the opt-in sheet |  |
| Pass | eth_maxi: Perp Token not one the wallet already holds |  |
| Pass | eth_maxi: payment token chosen from the wallet |  |
| Pass | eth_maxi: zero AI credits |  |
| Pass | sol_meme_sniper: profile sizeBand = retail | got retail |
| Pass | sol_meme_sniper: profile chainProfile = single_solana | got single_solana |
| Pass | sol_meme_sniper: profile traderStyle = meme_sniper | got meme_sniper |
| Pass | sol_meme_sniper: shelf 1 is Market |  |
| Pass | sol_meme_sniper: shelf 2 is the Popular / Most swapped shelf |  |
| Pass | sol_meme_sniper: Perp Tokens never above shelf 3 |  |
| Pass | sol_meme_sniper: no duplicate shelves |  |
| Pass | sol_meme_sniper: 8 to 12 recommendations | 10 |
| Pass | sol_meme_sniper: no held coin in recommendations |  |
| Pass | sol_meme_sniper: no duplicate recommendations |  |
| Pass | sol_meme_sniper: every recommendation has a plain-English reason |  |
| Pass | sol_meme_sniper: every recommended coin is on the shelves |  |
| Pass | sol_meme_sniper: no stablecoin or Perp Token in recommendations |  |
| Pass | sol_meme_sniper: 3 packs | 3 |
| Pass | sol_meme_sniper: pack Solana Momentum 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | sol_meme_sniper: pack Solana Momentum 3-Pack uses coins not in the wallet | PENGU+JUP+RAY |
| Pass | sol_meme_sniper: pack Meme Mix 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | sol_meme_sniper: pack Meme Mix 3-Pack uses coins not in the wallet | PENGU+BRETT+BOME |
| Pass | sol_meme_sniper: pack Blue-Chip 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | sol_meme_sniper: pack Blue-Chip 3-Pack uses coins not in the wallet | BTC+ETH+HYPE |
| Pass | sol_meme_sniper: packs are different from each other |  |
| Pass | sol_meme_sniper: 3 quick-add amounts, rising |  |
| Pass | sol_meme_sniper: timeframe is 1h, 24h, 7d or 30d |  |
| Pass | sol_meme_sniper: display is tiles or table |  |
| Pass | sol_meme_sniper: Perp Token keeps the opt-in sheet |  |
| Pass | sol_meme_sniper: Perp Token not one the wallet already holds |  |
| Pass | sol_meme_sniper: payment token chosen from the wallet |  |
| Pass | sol_meme_sniper: zero AI credits |  |
| Pass | dry_powder_whale: profile sizeBand = whale | got whale |
| Pass | dry_powder_whale: profile chainProfile = multi_chain | got multi_chain |
| Pass | dry_powder_whale: profile concentrationRisk = dry_powder | got dry_powder |
| Pass | dry_powder_whale: profile traderStyle = dry_powder_hunter | got dry_powder_hunter |
| Pass | dry_powder_whale: shelf 1 is Market |  |
| Pass | dry_powder_whale: shelf 2 is the Popular / Most swapped shelf |  |
| Pass | dry_powder_whale: Perp Tokens never above shelf 3 |  |
| Pass | dry_powder_whale: no duplicate shelves |  |
| Pass | dry_powder_whale: 8 to 12 recommendations | 10 |
| Pass | dry_powder_whale: no held coin in recommendations |  |
| Pass | dry_powder_whale: no duplicate recommendations |  |
| Pass | dry_powder_whale: every recommendation has a plain-English reason |  |
| Pass | dry_powder_whale: every recommended coin is on the shelves |  |
| Pass | dry_powder_whale: no stablecoin or Perp Token in recommendations |  |
| Pass | dry_powder_whale: 3 packs | 3 |
| Pass | dry_powder_whale: pack Put Idle USDC to Work 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | dry_powder_whale: pack Put Idle USDC to Work 3-Pack uses coins not in the wallet | BTC+LINK+HYPE |
| Pass | dry_powder_whale: pack DeFi Builders 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | dry_powder_whale: pack DeFi Builders 3-Pack uses coins not in the wallet | ENA+AAVE+UNI |
| Pass | dry_powder_whale: pack Meme Mix 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | dry_powder_whale: pack Meme Mix 3-Pack uses coins not in the wallet | PENGU+USELESS+TRUMP |
| Pass | dry_powder_whale: packs are different from each other |  |
| Pass | dry_powder_whale: 3 quick-add amounts, rising |  |
| Pass | dry_powder_whale: $1,000+ quick add carries the slice badge |  |
| Pass | dry_powder_whale: timeframe is 1h, 24h, 7d or 30d |  |
| Pass | dry_powder_whale: display is tiles or table |  |
| Pass | dry_powder_whale: Perp Token keeps the opt-in sheet |  |
| Pass | dry_powder_whale: Perp Token not one the wallet already holds |  |
| Pass | dry_powder_whale: payment token chosen from the wallet |  |
| Pass | dry_powder_whale: big wallet gets the Turtle/Fox slice suggestion |  |
| Pass | dry_powder_whale: zero AI credits |  |
| Pass | base_social: profile sizeBand = active | got active |
| Pass | base_social: profile chainProfile = single_base | got single_base |
| Pass | base_social: profile traderStyle = meme_sniper | got meme_sniper |
| Pass | base_social: shelf 1 is Market |  |
| Pass | base_social: shelf 2 is the Popular / Most swapped shelf |  |
| Pass | base_social: Perp Tokens never above shelf 3 |  |
| Pass | base_social: no duplicate shelves |  |
| Pass | base_social: 8 to 12 recommendations | 10 |
| Pass | base_social: no held coin in recommendations |  |
| Pass | base_social: no duplicate recommendations |  |
| Pass | base_social: every recommendation has a plain-English reason |  |
| Pass | base_social: every recommended coin is on the shelves |  |
| Pass | base_social: no stablecoin or Perp Token in recommendations |  |
| Pass | base_social: 3 packs | 3 |
| Pass | base_social: pack Base Movers 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | base_social: pack Base Movers 3-Pack uses coins not in the wallet | MORPHO+VIRTUAL+VVV |
| Pass | base_social: pack Meme Mix 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | base_social: pack Meme Mix 3-Pack uses coins not in the wallet | PENGU+USELESS+TRUMP |
| Pass | base_social: pack Blue-Chip 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | base_social: pack Blue-Chip 3-Pack uses coins not in the wallet | BTC+SOL+HYPE |
| Pass | base_social: packs are different from each other |  |
| Pass | base_social: 3 quick-add amounts, rising |  |
| Pass | base_social: timeframe is 1h, 24h, 7d or 30d |  |
| Pass | base_social: display is tiles or table |  |
| Pass | base_social: Perp Token keeps the opt-in sheet |  |
| Pass | base_social: Perp Token not one the wallet already holds |  |
| Pass | base_social: payment token chosen from the wallet |  |
| Pass | base_social: zero AI credits |  |
| Pass | bnb_retail: profile sizeBand = retail | got retail |
| Pass | bnb_retail: profile chainProfile = single_bnb | got single_bnb |
| Pass | bnb_retail: profile traderStyle = active_swing | got active_swing |
| Pass | bnb_retail: shelf 1 is Market |  |
| Pass | bnb_retail: shelf 2 is the Popular / Most swapped shelf |  |
| Pass | bnb_retail: Perp Tokens never above shelf 3 |  |
| Pass | bnb_retail: no duplicate shelves |  |
| Pass | bnb_retail: 8 to 12 recommendations | 10 |
| Pass | bnb_retail: no held coin in recommendations |  |
| Pass | bnb_retail: no duplicate recommendations |  |
| Pass | bnb_retail: every recommendation has a plain-English reason |  |
| Pass | bnb_retail: every recommended coin is on the shelves |  |
| Pass | bnb_retail: no stablecoin or Perp Token in recommendations |  |
| Pass | bnb_retail: 3 packs | 3 |
| Pass | bnb_retail: pack BNB Chain 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | bnb_retail: pack BNB Chain 3-Pack uses coins not in the wallet | CHEEMS+ASTER+TWT |
| Pass | bnb_retail: pack Blue-Chip 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | bnb_retail: pack Blue-Chip 3-Pack uses coins not in the wallet | BTC+SOL+HYPE |
| Pass | bnb_retail: pack Meme Mix 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | bnb_retail: pack Meme Mix 3-Pack uses coins not in the wallet | PENGU+USELESS+TRUMP |
| Pass | bnb_retail: packs are different from each other |  |
| Pass | bnb_retail: 3 quick-add amounts, rising |  |
| Pass | bnb_retail: timeframe is 1h, 24h, 7d or 30d |  |
| Pass | bnb_retail: display is tiles or table |  |
| Pass | bnb_retail: Perp Token keeps the opt-in sheet |  |
| Pass | bnb_retail: Perp Token not one the wallet already holds |  |
| Pass | bnb_retail: payment token chosen from the wallet |  |
| Pass | bnb_retail: zero AI credits |  |
| Pass | hyperevm_perps: profile sizeBand = active | got active |
| Pass | hyperevm_perps: profile chainProfile = single_hyperevm | got single_hyperevm |
| Pass | hyperevm_perps: profile traderStyle = perps_degen | got perps_degen |
| Pass | hyperevm_perps: shelf 1 is Market |  |
| Pass | hyperevm_perps: shelf 2 is the Popular / Most swapped shelf |  |
| Pass | hyperevm_perps: Perp Tokens never above shelf 3 |  |
| Pass | hyperevm_perps: no duplicate shelves |  |
| Pass | hyperevm_perps: 8 to 12 recommendations | 10 |
| Pass | hyperevm_perps: no held coin in recommendations |  |
| Pass | hyperevm_perps: no duplicate recommendations |  |
| Pass | hyperevm_perps: every recommendation has a plain-English reason |  |
| Pass | hyperevm_perps: every recommended coin is on the shelves |  |
| Pass | hyperevm_perps: no stablecoin or Perp Token in recommendations |  |
| Pass | hyperevm_perps: 3 packs | 3 |
| Pass | hyperevm_perps: pack Perps-Scene 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | hyperevm_perps: pack Perps-Scene 3-Pack uses coins not in the wallet | ENA+ASTER+JUP |
| Pass | hyperevm_perps: pack Blue-Chip 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | hyperevm_perps: pack Blue-Chip 3-Pack uses coins not in the wallet | BTC+SOL+ETH |
| Pass | hyperevm_perps: pack Solana Momentum 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | hyperevm_perps: pack Solana Momentum 3-Pack uses coins not in the wallet | SOL+JUP+RAY |
| Pass | hyperevm_perps: packs are different from each other |  |
| Pass | hyperevm_perps: 3 quick-add amounts, rising |  |
| Pass | hyperevm_perps: timeframe is 1h, 24h, 7d or 30d |  |
| Pass | hyperevm_perps: display is tiles or table |  |
| Pass | hyperevm_perps: Perp Token keeps the opt-in sheet |  |
| Pass | hyperevm_perps: Perp Token not one the wallet already holds |  |
| Pass | hyperevm_perps: payment token chosen from the wallet |  |
| Pass | hyperevm_perps: zero AI credits |  |
| Pass | rwa_allocator: profile sizeBand = active | got active |
| Pass | rwa_allocator: profile chainProfile = multi_chain | got multi_chain |
| Pass | rwa_allocator: profile traderStyle = active_swing | got active_swing |
| Pass | rwa_allocator: shelf 1 is Market |  |
| Pass | rwa_allocator: shelf 2 is the Popular / Most swapped shelf |  |
| Pass | rwa_allocator: Perp Tokens never above shelf 3 |  |
| Pass | rwa_allocator: no duplicate shelves |  |
| Pass | rwa_allocator: 8 to 12 recommendations | 10 |
| Pass | rwa_allocator: no held coin in recommendations |  |
| Pass | rwa_allocator: no duplicate recommendations |  |
| Pass | rwa_allocator: every recommendation has a plain-English reason |  |
| Pass | rwa_allocator: every recommended coin is on the shelves |  |
| Pass | rwa_allocator: no stablecoin or Perp Token in recommendations |  |
| Pass | rwa_allocator: 3 packs | 3 |
| Pass | rwa_allocator: pack Gold + Blue-Chip 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | rwa_allocator: pack Gold + Blue-Chip 3-Pack uses coins not in the wallet | PAXG+ETH+BTC |
| Pass | rwa_allocator: pack DeFi Builders 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | rwa_allocator: pack DeFi Builders 3-Pack uses coins not in the wallet | SKY+AAVE+UNI |
| Pass | rwa_allocator: pack Blue-Chip 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | rwa_allocator: pack Blue-Chip 3-Pack uses coins not in the wallet | BTC+ETH+HYPE |
| Pass | rwa_allocator: packs are different from each other |  |
| Pass | rwa_allocator: 3 quick-add amounts, rising |  |
| Pass | rwa_allocator: timeframe is 1h, 24h, 7d or 30d |  |
| Pass | rwa_allocator: display is tiles or table |  |
| Pass | rwa_allocator: Perp Token keeps the opt-in sheet |  |
| Pass | rwa_allocator: Perp Token not one the wallet already holds |  |
| Pass | rwa_allocator: payment token chosen from the wallet |  |
| Pass | rwa_allocator: zero AI credits |  |
| Pass | cycle_whale: profile sizeBand = whale | got whale |
| Pass | cycle_whale: profile chainProfile = multi_chain | got multi_chain |
| Pass | cycle_whale: profile traderStyle = bluechip_hodler | got bluechip_hodler |
| Pass | cycle_whale: shelf 1 is Market |  |
| Pass | cycle_whale: shelf 2 is the Popular / Most swapped shelf |  |
| Pass | cycle_whale: Perp Tokens never above shelf 3 |  |
| Pass | cycle_whale: no duplicate shelves |  |
| Pass | cycle_whale: 8 to 12 recommendations | 10 |
| Pass | cycle_whale: no held coin in recommendations |  |
| Pass | cycle_whale: no duplicate recommendations |  |
| Pass | cycle_whale: every recommendation has a plain-English reason |  |
| Pass | cycle_whale: every recommended coin is on the shelves |  |
| Pass | cycle_whale: no stablecoin or Perp Token in recommendations |  |
| Pass | cycle_whale: 3 packs | 3 |
| Pass | cycle_whale: pack Majors 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | cycle_whale: pack Majors 3-Pack uses coins not in the wallet | HYPE+ENA+UNI |
| Pass | cycle_whale: pack Gold + Blue-Chip 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | cycle_whale: pack Gold + Blue-Chip 3-Pack uses coins not in the wallet | PAXG+HYPE+ENA |
| Pass | cycle_whale: pack DeFi Builders 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | cycle_whale: pack DeFi Builders 3-Pack uses coins not in the wallet | ENA+AAVE+UNI |
| Pass | cycle_whale: packs are different from each other |  |
| Pass | cycle_whale: 3 quick-add amounts, rising |  |
| Pass | cycle_whale: $1,000+ quick add carries the slice badge |  |
| Pass | cycle_whale: timeframe is 1h, 24h, 7d or 30d |  |
| Pass | cycle_whale: display is tiles or table |  |
| Pass | cycle_whale: VOL hedge only when BTC held >= $120 |  |
| Pass | cycle_whale: BTC holder gets the VOL hedge | VOL |
| Pass | cycle_whale: VOL never offered as a hedge without BTC |  |
| Pass | cycle_whale: Perp Token keeps the opt-in sheet |  |
| Pass | cycle_whale: Perp Token not one the wallet already holds |  |
| Pass | cycle_whale: payment token chosen from the wallet |  |
| Pass | cycle_whale: big wallet gets the Turtle/Fox slice suggestion |  |
| Pass | cycle_whale: zero AI credits |  |
| Pass | ai_gaming: profile sizeBand = active | got active |
| Pass | ai_gaming: profile chainProfile = multi_chain | got multi_chain |
| Pass | ai_gaming: profile traderStyle = active_swing | got active_swing |
| Pass | ai_gaming: shelf 1 is Market |  |
| Pass | ai_gaming: shelf 2 is the Popular / Most swapped shelf |  |
| Pass | ai_gaming: Perp Tokens never above shelf 3 |  |
| Pass | ai_gaming: no duplicate shelves |  |
| Pass | ai_gaming: 8 to 12 recommendations | 10 |
| Pass | ai_gaming: no held coin in recommendations |  |
| Pass | ai_gaming: no duplicate recommendations |  |
| Pass | ai_gaming: every recommendation has a plain-English reason |  |
| Pass | ai_gaming: every recommended coin is on the shelves |  |
| Pass | ai_gaming: no stablecoin or Perp Token in recommendations |  |
| Pass | ai_gaming: 3 packs | 3 |
| Pass | ai_gaming: pack AI 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | ai_gaming: pack AI 3-Pack uses coins not in the wallet | VVV+GRIFFAIN+GEN |
| Pass | ai_gaming: pack Base 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | ai_gaming: pack Base 3-Pack uses coins not in the wallet | AERO+MORPHO+VVV |
| Pass | ai_gaming: pack Blue-Chip 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | ai_gaming: pack Blue-Chip 3-Pack uses coins not in the wallet | BTC+SOL+HYPE |
| Pass | ai_gaming: packs are different from each other |  |
| Pass | ai_gaming: 3 quick-add amounts, rising |  |
| Pass | ai_gaming: timeframe is 1h, 24h, 7d or 30d |  |
| Pass | ai_gaming: display is tiles or table |  |
| Pass | ai_gaming: Perp Token keeps the opt-in sheet |  |
| Pass | ai_gaming: Perp Token not one the wallet already holds |  |
| Pass | ai_gaming: payment token chosen from the wallet |  |
| Pass | ai_gaming: zero AI credits |  |
| Pass | micro_degen: profile sizeBand = micro | got micro |
| Pass | micro_degen: profile chainProfile = single_solana | got single_solana |
| Pass | micro_degen: profile traderStyle = meme_sniper | got meme_sniper |
| Pass | micro_degen: shelf 1 is Market |  |
| Pass | micro_degen: shelf 2 is the Popular / Most swapped shelf |  |
| Pass | micro_degen: Perp Tokens never above shelf 3 |  |
| Pass | micro_degen: no duplicate shelves |  |
| Pass | micro_degen: 8 to 12 recommendations | 10 |
| Pass | micro_degen: no held coin in recommendations |  |
| Pass | micro_degen: no duplicate recommendations |  |
| Pass | micro_degen: every recommendation has a plain-English reason |  |
| Pass | micro_degen: every recommended coin is on the shelves |  |
| Pass | micro_degen: no stablecoin or Perp Token in recommendations |  |
| Pass | micro_degen: 3 packs | 3 |
| Pass | micro_degen: pack Small Meme 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | micro_degen: pack Small Meme 3-Pack uses coins not in the wallet | PENGU+USELESS+FARTCOIN |
| Pass | micro_degen: pack Solana Momentum 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | micro_degen: pack Solana Momentum 3-Pack uses coins not in the wallet | PUMP+JUP+RAY |
| Pass | micro_degen: pack Meme Mix 3-Pack has 3 spot coins, 50/25/25 |  |
| Pass | micro_degen: pack Meme Mix 3-Pack uses coins not in the wallet | PENGU+USELESS+TRUMP |
| Pass | micro_degen: packs are different from each other |  |
| Pass | micro_degen: 3 quick-add amounts, rising |  |
| Pass | micro_degen: timeframe is 1h, 24h, 7d or 30d |  |
| Pass | micro_degen: display is tiles or table |  |
| Pass | micro_degen: Perp Token keeps the opt-in sheet |  |
| Pass | micro_degen: Perp Token not one the wallet already holds |  |
| Pass | micro_degen: payment token chosen from the wallet |  |
| Pass | micro_degen: zero AI credits |  |
| Pass | Every persona gets its own shelf order | 0 repeats |
| Pass | Every persona gets its own overall storefront |  |
| Pass | Every persona gets its own set of packs | 0 repeats |
| Pass | Every persona gets its own recommendation list | 0 repeats |
| Pass | new: restricted region hides Perp Tokens |  |
| Pass | returning: restricted region hides Perp Tokens |  |
| Pass | buyer: restricted region hides Perp Tokens |  |
| Pass | holder: restricted region hides Perp Tokens |  |
| Pass | trouble: restricted region hides Perp Tokens |  |
| Pass | btc_hodler: restricted region hides Perp Tokens |  |
| Pass | eth_maxi: restricted region hides Perp Tokens |  |
| Pass | sol_meme_sniper: restricted region hides Perp Tokens |  |
| Pass | dry_powder_whale: restricted region hides Perp Tokens |  |
| Pass | base_social: restricted region hides Perp Tokens |  |
| Pass | bnb_retail: restricted region hides Perp Tokens |  |
| Pass | hyperevm_perps: restricted region hides Perp Tokens |  |
| Pass | rwa_allocator: restricted region hides Perp Tokens |  |
| Pass | cycle_whale: restricted region hides Perp Tokens |  |
| Pass | ai_gaming: restricted region hides Perp Tokens |  |
| Pass | micro_degen: restricted region hides Perp Tokens |  |
| Pass | No profit, APY, yield, return, guarantee or breakout wording in any output copy |  |
| Pass | The word vault is never used in personalization copy |  |
| Pass | Engine source never says vault |  |
| Pass | Engine makes no network or AI calls |  |
| Pass | new: same wallet gives the same plan every time |  |
| Pass | returning: same wallet gives the same plan every time |  |
| Pass | buyer: same wallet gives the same plan every time |  |
| Pass | holder: same wallet gives the same plan every time |  |
| Pass | trouble: same wallet gives the same plan every time |  |
| Pass | btc_hodler: same wallet gives the same plan every time |  |
| Pass | eth_maxi: same wallet gives the same plan every time |  |
| Pass | sol_meme_sniper: same wallet gives the same plan every time |  |
| Pass | dry_powder_whale: same wallet gives the same plan every time |  |
| Pass | base_social: same wallet gives the same plan every time |  |
| Pass | bnb_retail: same wallet gives the same plan every time |  |
| Pass | hyperevm_perps: same wallet gives the same plan every time |  |
| Pass | rwa_allocator: same wallet gives the same plan every time |  |
| Pass | cycle_whale: same wallet gives the same plan every time |  |
| Pass | ai_gaming: same wallet gives the same plan every time |  |
| Pass | micro_degen: same wallet gives the same plan every time |  |
