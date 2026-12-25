# world.lol Token Intelligence & Key-Player Wallet Pages: Product + Engineering Spec

Built Friday, Dec 25, 2026, about 9:45 AM MT. For ChatGPT Astra (prototype build) and Cross Communicator (18-lane data pipeline).
Companion data: \`token-intel-pack.json\` in this folder. Raw pulls (X API results, Ethplorer holders and histories, Bubblemaps docs and OpenAPI) are in \`raw/\`.

Plain-English summary: every token page gets four new sections under the chart and Buy Box. They show who the big holders are and whether they are adding, holding or trimming; let you tap a holder to open that wallet's own page; tell the token's story, including drama; and show what top voices on X are saying, with a short summary. Storefront cards stay exactly as they are. Software does the number crunching, and AI only writes short summaries when something important changes, so AI credits stay small. Popular tokens get updated most often.

---

## 0. What is real in the pack, and what is not

| Data | Status | Source |
|---|---|---|
| X posts (33 across 7 token feeds) | **Real**, pulled from the X API on Dec 25, 2026 | X API (\`search_posts_all\`, \`get_users_posts\`, \`get_posts_by_ids\`) |
| ENA and ONDO top-20 holders, balances, shares | **Real** | Ethplorer public API (not Bubblemaps) |
| ENA and ONDO holder 7D/30D flows | **Real but partial**: 5 of 14 scored ENA wallets and 4 of 16 scored ONDO wallets had enough history | Ethplorer address history (latest 50 transfers) |
| 6 wallet profiles | **Real on-chain** (Ethereum) | Ethplorer |
| 3 wallet profiles (SOL, WIF, PUMP) | **Demo simulation**, labeled \`demo_simulation\` | none |
| SOL, WIF, PUMP, BTC, iVOL holder lists | **Not read** | Public Solana RPC refused; Bubblemaps needs a key or payment; BTC not supported by Bubblemaps |
| Bubblemaps clusters and scores | **Not read**: every data endpoint returned HTTP 402 Payment Required | api.bubblemaps.io |
| iVOL NAV, vault size, 1D/7D/30D change | **Real** | Ensemble public API, captured 7:56 AM MT Dec 25 |
| Token stories | **Real**, each point has a source link | Web sources listed in the pack |
| X narrative summaries | **Draft** written from the captured posts, labeled as such | n/a |

Rule for the prototype: show a small source tag on demo blocks (\`Demo data\`) and show \`Not checked\` wherever a value is \`notRead\`. Never fill a gap with a guess.

---

## 1. Token page layout

Order on the token page, below the chart and Buy Box. Nothing here appears on storefront cards, rows or shelves.

1. Price chart and Buy Box (unchanged)
2. **Insider & Top-Holder Pulse**
3. **The Story & Drama**
4. **Live X Top-Voices Feed + summary**
5. Existing sections (pools, safety, and so on)

On phone, sections 2 to 4 are collapsed cards with a one-line summary, and open on tap. On desktop they sit in one column under the chart, with the Buy Box staying on the right.

### 1.1 Insider & Top-Holder Pulse (Bubblemaps-powered)

Header line, plain English:
\`Top holders: 2 adding · 1 holding · 1 trimming · 12 not checked (7 days)\`
Use the real counts from the pack. If fewer than half of the top 20 were checked, add: \`Partial check\`.

Parts:
- **Concentration score.** One number from 0 to 100 plus a word: \`Spread out\`, \`Somewhat concentrated\`, \`Concentrated\`. Built from Bubblemaps \`metrics.scores\` (bubblemaps_score, nakamoto_coefficient, herfindahl_hirschman_index) and \`supply_stats.top_10_adjusted\`. Until Bubblemaps data arrives, show top-10 share from the holder list, for example ENA top 10 = 58.45%, ONDO top 10 = 68.90% (includes the 51.79% issuer contract, which must be named).
- **Cluster preview.** Bubblemaps iFrame or screenshot, tap to open full map. If not available: grey box \`Holder map not checked yet\`.
- **Top holders list (up to 20).** Each row:
  - Rank, short address (\`0xb591…4b8\`), label if known (\`Binance cold wallet\`, \`Ondo Finance contract\`).
  - Share of supply and USD value.
  - Action badge: \`Adding\` (green), \`Holding\` (grey), \`Trimming\` (amber), \`Not checked\` (outline). Never color an unchecked wallet as Holding.
  - \`Other tokens\` chips: up to 3 largest other holdings, each tappable.
  - \`New this week\` chip if the wallet opened a new position in the last 7 days.
  - Tap the row to open the wallet page.
- **Who is excluded.** Exchanges, pools, bridges, issuer, treasury, vesting and burn addresses are shown with their label but never counted in the adding/holding/trimming totals and never called insiders. In the pack, ONDO rank 1 (51.79%) is an Ondo Finance contract, and ENA rank 2 (7.74%) is an Ethena contract.

Badge math (software, no AI):
- \`net7d = balance_now − balance_7d_ago\` for that token.
- \`Adding\` if net7d > +1% of balance_7d_ago. \`Trimming\` if net7d < −1%. Otherwise \`Holding\`.
- \`Not checked\` if either snapshot is missing or the history window does not cover 7 days.
- Same for 30D. A toggle switches 7D / 30D.
- Ignore transfers under 1 token and zero-value transfers. Address-poisoning spam was seen on several real holders (for example 17 fake incoming transfers on ENA holder 0xb805…).

### 1.2 Key-Player Wallet Page (\`#/wallet/<chain>/<address>\`)

Reached from any holder row, from "other tokens" chips, and from search by pasting an address.

Layout (phone):
1. **Header:** label or archetype, short address with copy button, chain, \`Real on-chain data\` or \`Demo data\` tag, \`Data as of\` time.
2. **Pulse line:** \`7 days: Adding\` · \`30 days: Holding\`, with the net token amounts.
3. **Portfolio breakdown:** horizontal bar list (pie on desktop) with token, chain, USD value, % share, 7D change. Hide spam and airdrop tokens and anything under $1,000. Show \`7D change not read\` when missing.
4. **New positions this week:** shelf of tokens first received in the last 7 days where the balance before was zero. If "before" is unknown, say \`Received this week\` instead of \`New\`.
5. **30-day moves timeline:** newest first, each with date, \`Bought / Received\` or \`Sold / Sent\`, token, amount, USD at the time, and explorer link.
6. **Other tokens they hold:** clickable cards, each with a \`+\` quick-add that uses the shopper's default amount (never leaks into later adds; same rule as Pass 11).
7. **\`Copy their top 3 as a pack\`** button: adds the wallet's top 3 holdings by USD value as one pack, weighted by their share of those 3. If the wallet holds fewer than 3 tokens worth showing, hide the button and say why. Each leg must be listed on world.lol; otherwise show it greyed with \`Not on world.lol yet\`.

Archetype labels are descriptive, never claims about identity: \`Long-dormant large holder\`, \`Steady accumulator\`, \`Multi-token fund-style wallet\`, \`Issuer / treasury contract (not a person)\`. Never name a person unless a public label says so.

Real profiles in the pack:
| Wallet | Archetype | 7D | 30D | Note |
|---|---|---|---|---|
| ENA 0xfa847c23…a078 | Long-dormant large holder (8.21%) | Holding | Holding | No moves since July 9, 2026 |
| ENA 0xb805ef84…0936 | Large holder, mostly holding (7.30%) | Holding | Holding | −4.49M ENA in 30D, about −0.4% |
| ONDO 0xb591a27e…dcf4b8 | Steady accumulator | Adding (+8.26M ONDO) | Adding (+13.82M ONDO) | |
| ONDO 0xb829e684…e7589 | Multi-token fund-style wallet | Trimming ONDO (−8.5M) | Not checked | Holds CAP, SENT, LIT, ONDO, ZRO, ENA and more; only profile with a real top-3 pack |
| ONDO 0x460ae5a6…6537 | Very active large holder (7.63%) | Not checked | Not checked | Latest 50 transfers span only 3.7 days |
| ONDO 0x677fd4ed…a1a1 | Issuer / treasury contract (51.79%) | Not scored | Not scored | Arkham label: Ondo Finance |

### 1.3 The Story & Drama

One card, plain English, three parts:
- **What it does** (2 sentences)
- **Where it came from** (2 to 3 sentences, with dates)
- **The drama & catalysts** (dated list, newest first, each with a source link)

Footer: \`Updated <date>\` and \`Sources\`. Stories are written once by L10 from sourced facts and refreshed only when a material event happens (see section 2). No price promises, no advice, and no banned words from L10's list.

Examples from the pack: ONDO's founder died in May 2026 and a Delaware court ruled on Dec 18 that his mother validly made herself CEO, after which ONDO fell nearly 14%. iVOL is up 64.5% in 7 days but down 89.35% in 30 days, which the story must say plainly because leveraged tokens can lose most of their value.

### 1.4 Live X Top-Voices Feed + AI Narrative Summary

- **Feed:** 3 to 5 real posts from credible accounts. Each shows avatar, display name, @handle, follower count, post text, likes and reposts, time (MT), and a link to the post on X.
- **Who counts as a top voice:** official project account, on-chain trackers (Lookonchain), news desks (The Block, Wu Blockchain, SolanaFloor, Bitcoin Magazine), and analysts with large followings. Drop giveaways, "send wallet address" posts, and copycat tickers.
- **Ticker traps:** \`WIF\` also means "with", and \`iVOL\` is also an options term. Match on cashtag plus project name, and require the author or text to be crypto-related.
- **Low coverage:** WIF and iVOL had few high-signal posts. Show \`Few posts from major accounts this week\` rather than padding.
- **Summary (3 bullets):** \`What X is saying right now\`, \`Bull case\`, \`Bear case\`, plus one line \`Narrative shift\`. Always show \`Summary as of <time>\`. It describes posts; it does not recommend buying or selling.

---

## 2. Software-first, cost-controlled architecture

### 2.1 Pipeline

\`\`\`
Sources                Software crunch (no AI)                    AI (only on trigger)         Serve
-------                -----------------------                    --------------------         -----
Bubblemaps holders  -> holder snapshots now / -7d / -30d
Bubblemaps map      -> clusters, concentration, labels      ->  compact diff JSON  ->  LLM summary  -> token-intel JSON
Bubblemaps transfers-> wallet moves, new positions
Wallet indexer      -> wallet portfolios, other holdings
X API               -> posts, authors, followers, velocity
world.lol events    -> views, adds, swaps per token         ->  popularity tier
L10 sources         -> story facts
Ensemble API        -> iVOL and other vault NAV
\`\`\`

Software computes, for each token:
1. Top-20 list with labels and classes; exchanges and contracts flagged.
2. 7D and 30D balance change per holder, and the Adding / Holding / Trimming badge.
3. Top-20 net flow shift: change in the combined top-20 balance, in percent.
4. New whale entry: an address entering the top 20 that was not there 7 days ago.
5. Cluster changes: cluster share now vs 7 days ago.
6. Co-holding matrix: which other tokens the top holders hold, ranked by number of holders and USD.
7. New positions: token balance went from 0 to above a dust threshold within 7 days.
8. X velocity: posts per hour from top voices vs the token's own 7-day baseline.

Output is one compact JSON per token (target under 6 KB) that the page renders directly.

### 2.2 When AI runs

The LLM gets only the compact diff, never raw holder lists or full post dumps. It runs only when one of these fires:
- Top-20 net flow shift over 5% (7D).
- A new top-20 whale entry or exit.
- A cluster's share changes by more than 3 points.
- Volume spike over 3× the token's 7-day average.
- X velocity over 3× baseline from top voices.
- A story event: hack, lawsuit, unlock, listing, governance fight.
- The tier's scheduled refresh time arrives and something changed since the last summary.

Otherwise the previous summary stays, with its original \`as of\` time.

Cost guardrails:
- Hard daily AI budget per tier; when hit, summaries pause and the page shows the last summary with its time.
- Cache summaries by diff hash, so the same change is never summarized twice.
- Cap input at about 1,500 tokens and output at about 200 tokens per summary.
- Stories are refreshed at most once a day per token.

Bubblemaps cost guide (from its docs): holders 1 credit, map 25, metrics 25, address transfers 1, history \`timestamp\` +50, \`return_metadata\` +25. Pay-per-call price is credits × $0.0034. A 7D/30D holder delta using history mode costs about 51 credits per snapshot. Tiering below keeps long-tail tokens cheap.

### 2.3 Popularity-weighted refresh tiers

Popularity score, recomputed every 15 minutes from world.lol's own events:
\`popularity = 0.4 × token page views (24h) + 0.4 × completed swaps (24h) + 0.2 × volume spike ratio\`
Breaking boost: a token younger than 7 days, or on Bubblemaps \`/v0/tokens/feed?sort=trending\`, or with X velocity over 3× baseline, goes straight to Tier 0 for 48 hours.

| Tier | Who | Software crunch | AI summary |
|---|---|---|---|
| Tier 0 | Breaking, new, or top 20 on world.lol | Every 5 min | Every 30 to 60 min, or on a material trigger |
| Tier 1 | Ranks 21 to 100 | Every 30 min | Every 4 to 6 hours |
| Tier 2 | Ranks 101 to 500+ | Every 6 to 24 hours | On demand when opened, or on a spike |

A token page opened while its data is older than its tier allows shows the old data with \`Updated <time>\` and queues a refresh.

### 2.4 Data contracts to add (proposed)

- \`intel.token\` v1: \`GET /intel/v1/tokens/{chain}/{address}\` returns \`{pulse, clusters, topHolders[], story, xFeed[], xSummary, tier, asOf}\`, each in the shared fact-state shape (\`read\`, \`stale\`, \`notRead\`, with \`readAt\` and \`source\`).
- \`intel.wallet\` v1: \`GET /intel/v1/wallets/{chain}/{address}\` returns \`{label, archetype, flow7d, flow30d, portfolio[], newPositions7d[], moves30d[], top3Pack}\`.
- Shares in basis points, USD as decimal strings, times UTC ISO 8601, same as \`wallets.coin\` v1.

---

## 3. Ready-to-send Cross Communicator request (18-lane data pipeline)

Not sent. Draft for Jason to approve before it goes to the rev2 Cross Communicator thread.

\`\`\`
Cross Communicator: data request for Token Intelligence and Key-Player Wallet Pages (world.lol token pages).

Jason wants every token page to show: (1) top holders and clusters from Bubblemaps, with whether each is adding, holding or trimming over 7D/30D, what else they hold, and new positions this week; (2) a wallet page for each key holder with portfolio, moves and "copy their top 3 as a pack"; (3) a sourced token story with drama and catalysts; (4) a feed of top X voices plus a short AI summary; (5) refresh speed based on how popular the token is on world.lol.

Please tell us what already exists and what small additions are needed:

1. Bubblemaps: Is the Bubblemaps key proven now? You noted Dec 24 "addresses fixed, key not yet proven." Which endpoints can the lake store: /v0/tokens/holders, /v0/tokens/map (clusters, scores), /v0/addresses/transfers, /v0/tokens/feed? Can it store history snapshots (timestamp = now-7d and now-30d) so we can compute holder changes? Which chains are covered? Bubblemaps lists hyperevm and robinhood, but not Bitcoin.
2. L9 Wallet Intel: wallets.coin v1 gives top wallets and 24h moves. Can L9 add 7D/30D holder deltas, wallet class labels (exchange, pool, issuer, treasury, vesting), and a wallet profile route (portfolio, other holdings, new positions)? Wallet profiles were listed as out of scope in the L9 blueprint.
3. L15 Deep Token Pages: tokens.pack already plans alsoHold and newBuys. Can it own the pulse, co-holding and new-position crunch, and serve intel.token?
4. L5 Market Data / lake: Can the lake hold Bubblemaps snapshots and X posts so L9 and L15 never call vendors directly? What are the credit limits?
5. X feed: Is there any X data source today? L15 listed "X accounts to follow" as later work needing an X data source inside L5's budget. What would it take to ingest posts from a top-voices list per token?
6. L10 Texts: Can L10 own the sourced story and drama card, and the wording rules for AI summaries?
7. L6 Signals: Can the hot score feed the popularity tiers (top 20 / 21-100 / long tail), together with world.lol views and swaps?
8. Ensemble: iVOL holder data is not on the Ensemble API (holders route returns 404). Is there a holder source for HyperEVM vault tokens?
9. Please reply with: existing endpoints, gaps, owner lane for each gap, and rough effort. Sample pack attached: token-intel-pack.json.
\`\`\`

Lane map for the ask:

| Need | Likely owner | Known today |
|---|---|---|
| Bubblemaps snapshots in lake | L5 | L9 reads lake \`GET /v1/tokens/{coinId}/bubblemap\`; key not proven |
| Top holders, clusters, moves | L9 | \`wallets.coin\` v1, 24h moves; wallet profiles out of scope |
| Also-hold, new buys, pulse crunch | L15 | Planned in \`tokens.pack\` v1 |
| Story and drama | L10 | \`knowledge.coin\`, sourced claims |
| Popularity tiers | L6 + events | Hot score every 15 minutes |
| X feed | L5 + L10 | No X source confirmed |
| API and page | L2, L11, L1 | Serve and render |

---

## 4. Acceptance checks for Astra

1. Storefront cards, rows and shelves are unchanged.
2. Token page shows the four sections below the chart and Buy Box, collapsed on phone.
3. Every holder row opens \`#/wallet/<chain>/<address>\`, and Back returns to the same spot on the token page.
4. Exchanges and issuer/treasury contracts never count in "adding / holding / trimming".
5. \`Not checked\` appears wherever data is \`notRead\`; demo blocks carry a \`Demo data\` tag.
6. Wallet page \`+\` quick-add uses the default amount and does not change later adds.
7. \`Copy their top 3 as a pack\` hides when fewer than 3 holdings qualify.
8. X feed shows real posts only, with working links; low-coverage tokens show the "few posts" line.
9. Spam and address-poisoning tokens never appear in portfolios.
10. Page weight stays within the 170 KB first-load gzip limit; intel sections load after the chart.
