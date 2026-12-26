# Decisions, provenance and release gates

The following records the original Lane 2 choices. Lane 6 integrates these modules into the Pass 16 storefront. The Demo runs locally. No live deployment, financial transactions or payouts occurred.

## Product rules and conflicts

| Source and screen | Implementation choice | Where to inspect |
|---|---|---|
| GodCandle v1 sections 1–3, amended practice balance | BTC only, $10,000 start and refill, one position, 5× default, direction change closes and opens atomically. An unpriced market order waits for the first valid midpoint at least 300 ms after receipt. | `backend/engine.ts`, `backend/risk.ts`, ticket and account tabs |
| GodCandle whole-balance action versus Lane 2 margin selector and Pass 15 controls | The ticket starts at $250 isolated, adds cross and 5%, 10%, 25%, Max controls. Omit amount in the API to use all remaining cash. Stop and target are optional. Copy preloads a one-time draft. | `frontend/app.js`, `contracts/schema.ts` |
| GodCandle 10 bps, Pass 15 venue simulation, Lane 2 economics | Apply 25 bps on both BTC trade legs and Perp Token buys, including both sides of flips. 100 bps is reserved for the store meme category. Original 10 bps examples remain test fixtures only. No venue surcharge is implied. | `backend/risk.ts`, `tests/unit.test.ts` |
| GodCandle delayed GOD issuance, Pass 15 spot rebates | Follow the brief's immediate Demo LOL allocation on trading fees. Six decimal units, Solana SPL semantics, 100 LOL per fee dollar in the first 100 million LOL era, halving thereafter. A bound referrer gets an additional 10% of the friend's rebate indefinitely, counted toward the era budget. | Pass 15 `prod-kit/lol.js` and Lane 2 `backend/rewards.ts`, LOL drawer |
| Fee reserves | Allocate 80% to the paper buyback account. BTC trades put 10% in insurance and the residue in operations. Perp Token buys put the remaining 20% in operations. The insurance split on BTC is a Demo assumption taken from GodCandle. Funding and liquidation charges have no rebate. | `backend/engine.ts`, `backend/ledger.ts` |
| GodCandle weekly standings versus Pass 15 volume list | Use time-weighted performance internally, with rank and movement visible. Real visitors' positions are private. Ten named opponents use deterministic sample statistics. Displayed prize tiers precede qualification and individual caps. | `backend/rewards.ts`, `backend/engine.ts`, leaderboard |
| Prize configuration | Illustrative 1,000 daily, 5,000 weekly and 20,000 season LOL pools. Four-week seasons aligned to Monday 00:00 UTC. Top three get 30%, 20%, 12%. Ranks 4–10 divide 38%. Each award is capped at 25% of fees using 100 Demo LOL per fee dollar. Carry unallocated units forward. No approved funding or real payouts. | `budgets`, `settlement` and `roll` |
| GodCandle risk defaults | Maintenance 2.5%, liquidation charge up to 1% instead of the closing fee. Floor 20 ppm per UTC hour, higher positive funding for longs or higher magnitude negative funding for shorts. Sizing caps start at $75,000 gross, $45,000 net, $3,750 per player. Insolvency beyond the reserve records a manual shortfall and pauses opens. | `backend/risk.ts`, `backend/engine.ts` |
| Pass 15 `source/src/lazy/shop.js` plus Lane 2 cap | The suggestion starts at $120 of BTC. Estimate a short-term half hedge with the archived 6× VOL target, in $5 increments. Round the 10% ceiling down in $10 increments and deduct orders and host cart room. In hosted mode the live observation is required and cannot increase the snapshot ceiling. | `backend/vaults.ts`, `backend/risk.ts`, `frontend/app.js` |
| Pass 15 `source/src/lazy/ptok.js` and `source/src/shared/perp.js` | Restrict this module to the six named Ensemble ERC-4626 shares. Omit social feeds, sentiment lines and percentage performance claims. The ticket models an immediate paper purchase at the captured NAV after the store fee. No chain execution, bridge, gas or redemption is implied. | Perp Tokens and account drawer |
| Pass 15 `source/css/tokens.css` and `store/brand` | Original wordmark, LOL coin, design tokens and fonts. Locally drawn market symbols distinguish the six products. | `public/` and `frontend/style.css` |

## Data lineage

Input digests are SHA-256. The supplied spec is referenced by section to keep internal operating notes out of the distributable app.

| Input | Digest |
|---|---|
| `GODCANDLE_SPEC_V1(1).md` | `79bbfd5be38feb45481dd145d95a8da39a881b7c30a0645b4e1f0ab0bf354d5e` |
| `world-lol-R4-Pass15-candidate.zip` | `ad5bd9d64be0d8374fec2ede0beca195f81ef27846183c86070226f8d21bc452` |
| Pass 15 `prod-kit/source/gen/ptok-nav.json` | `ab649b00439e54d84e0047c5d43bab7c0769c97aa30f5a0f303c25e25083ddfd` |

The Ensemble source was captured at 2026-12-25 14:56:54 UTC. Each current reading has its own timestamp and source URL in `public/ensemble.json`. The renderer preserves missing hours and appends the corresponding separately observed current NAV at its actual timestamp. The 1D, 7D and 30D views contain observed data only.

| Symbol | Captured vault size | Observed hourly closes in file |
|---|---:|---:|
| VOL | $76,437.24 | 1,961 |
| iVOL | $28,878.90 | 1,944 |
| BULL | $38,777.20 | 1,974 |
| iBULL | $53,094.56 | 1,951 |
| BEAR | $22,129.59 | 1,956 |
| iBEAR | $25,108.69 | 1,926 |

The optional read-only price adapter uses the [Hyperliquid WebSocket documentation](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/websocket) and [subscription definitions](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/websocket/subscriptions). It consumes BTC book, trades and asset context. Fixtures test decoding, stale data and duplicate timestamps. A live provider session was not part of the verification run.

## What remains outside this release

- **P0 before real funds** — Keep all of GodCandle v1's live authorization gates. The code rejects enabling real-money mode. No manifest signing, exchange execution, key custody, money movement, SPL transfer or redemption path exists in this paper build. The hedge planner calculates targets, band deviations and pause signals. No IOC order is sent.
- **P0 before public deployment** — Review eligibility, leveraged products, token distribution, copy trading, referrals, the BTC prompt and contests with counsel. Confirm independent risk and accounting reviews, venue rules, authenticated wallet controls, geography checks and applicable user protections. This is an engineering checklist.
- **P0 infrastructure** — Verify managed Postgres permissions and failover, approval controls, process isolation, operational alarms, missed-hour replay and exact venue reconciliation. Verify the normalized vault feed using production timestamps. The gross cap, insurance and shortfall paths are simulated.
- **P1** — Replace illustrative pool funding and sample opponents with approved, reconciled sources before advertising a contest. Connect the existing spot holdings and separate paper books only after defining a shared balance policy.
- **P1** — Run a sustained concurrency and retention exercise. The single-writer checkpoint architecture is intended for a bounded practice environment. Stress test service recovery, mobile Safari and on-device latency separately.
