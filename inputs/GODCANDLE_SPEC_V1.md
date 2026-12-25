> **Amendment — Saturday, Nov 14, 2026, 1:03 PM America/Denver.** Jason decided the operating entity is a legal offshore company that houses the positions and the Hyperliquid hedge account, owned indirectly by Rebel Dividends. This replaces the earlier “no entity at first / owned by Rebel Dividends” answers (Q84, Q85). See `docs/decisions/operating-entity.md`. The rest of this document is SPEC v1 as written.

> **Amendment — Sunday, Nov 15, 2026, America/Denver.** Decision Nov 15, 2026: paper start and refill are $10,000 play money (per Jason, via GodCandle Build). See `docs/decisions/paper-balance.md`.

**GodCandle SPEC v1 is written and saved to the project as `GODCANDLE_SPEC_V1.md`; the full text is below.** Every override is treated as final and designed around. Five things to know before the seats start:

- **Live date:** the 14-day plan ends at "live-ready". The live date then depends on the GOD audit and contest finishing and on Jason signing the go-live manifest.
- **One conflict between locked answers:** "house capital is the operator's own money" and "owned by Rebel Dividends" need one written line saying whose capital it is (open item 6).
- **Defaults I chose where no answer existed:** these include the 1% liquidation fee, the 300 ms fill delay, a per-player max of 5% of the OI cap, the prize pool and its 25% cap, and the on-chain mint limits. They are flagged in the open items or sit in config.
- **Fee tiers without staking:** because GOD now mints straight to wallets, tiers use the lowest balance held over 7 days instead of a staking contract. That is a change from the earlier token design.
- **Account rotation:** I did not specify the mechanics for rotating Max accounts. The runner is seat-agnostic so the build does not depend on it, and the risk is in section 7, row 10.

To open the spec PR (task 0.5), I need the GodCandle repo connected to this project.

---

# GodCandle SPEC v1

Date: 14 Nov 2026. Source of truth for the coding seats. Supersedes the four earlier design notes wherever they differ.

**Rules that hold no matter what**
1. No private keys or secrets in any repo.
2. Real funds move only after Jason explicitly enables live mode. Until then: paper mode and Hyperliquid testnet.
3. No guaranteed-return or profit claims in any copy.

**How seats use this document.** Build exactly what is written. If a money-path rule is unclear, open an issue tagged `spec-question` and stop; do not guess. Values in section 3 are config, not constants in code.

---

## 1. Product summary and player flow

GodCandle is a simplified leveraged BTC trading interface with game-style UX. A player has one balance and three buttons: UP (long), DOWN (short), FLAT (cash). One click commits the whole balance at the chosen leverage (1x to 20x) and profit or loss ticks live. Every player trades against one shared book that we operate: positions live on our ledger, and our single Hyperliquid account holds the net of all players so the house earns fees, not player losses. Players earn GOD, an ERC-20 on HyperEVM, on the fees they pay.

**Player flow**

| Step | What the player does | What happens |
|---|---|---|
| 1. Land | Opens godcandle.xyz | Paper mode starts instantly with $10,000 of paper money. Refill is $10,000. No wallet, no sign-up. |
| 2. Paper play | Clicks UP, DOWN, FLAT | Same engine, prices, fees, hold fee and liquidation as live, on a separate paper book. No hedge, no GOD. |
| 3. Connect | Taps "Play for real", connects a wallet, signs one message | 30-day session on that device. Geo and wallet sanctions check. Terms accepted once. |
| 4. Deposit | Picks any supported asset in the LI.FI flow | USDC lands in the treasury on Arbitrum. Shown as pending, credited on arrival. Minimum $10, no maximum, no fee. |
| 5. Trade | Picks leverage (5x preselected), clicks UP or DOWN | 100% of balance is committed. Fill at the next Hyperliquid mid tick. Fee shown on the click. |
| 6. Watch | Sees P/L tick, liquidation price, hold-fee countdown | Casino effects on wins. Fees-paid total and GOD earned always visible. |
| 7. Exit | Clicks FLAT, or flips to the other side | FLAT closes. A flip reverses in one ledger entry. |
| 8. Withdraw | One tap | Free cash goes as USDC on Arbitrum to the wallet that deposited. Instant, no fee, no per-player limit. |

Until live mode is enabled, steps 3 to 8 run on testnet for testers only and the public sees "coming soon".

---

## 2. System architecture

### 2.1 Components and where they run

| Component | Runs on | Job |
|---|---|---|
| Web app (Next.js, from the Hyper Tokens copy) | Cloudflare Pages | Paper and live UI, charts, effects |
| Edge | Cloudflare WAF, geo rules, rate limits | Blocks live features in US-sanctioned countries (paper and read-only stay open) |
| Engine (Node 22 / TypeScript, one process, single writer) | One always-on VM or container behind Cloudflare | Prices, fills, ledger, risk, hold fee, hedge control, deposits, withdrawals, GOD mint outbox, API and websocket |
| Postgres 16 | Managed, point-in-time recovery | Append-only double-entry ledger and all other state |
| Hedge account | Hyperliquid (testnet, then mainnet) | One BTC perp position equal to the players' net; house margin only |
| Treasury Safe (multisig) | Arbitrum | Player USDC and house reserve; allowance module pays withdrawals |
| GOD contracts | HyperEVM | Token, minter, buyback vault, ledger checkpoints |
| GOD/USDC pool | A HyperEVM DEX | Launch liquidity, LP burned; price source for the mint cap |
| Buyback bot | Separate process on the engine host | Weekly even buys, sends GOD to the vault |
| Monitor bot | Separate process, Telegram | Alerts; may pause new opens |
| Research | Offline Python | Backtests published as JSON for the strategy pages |

Secrets live in a secrets manager and are injected at run time. Bots and seats never see production secrets.

### 2.2 Data flow

**A click**
1. Browser or API sends `POST /v1/orders` (UP, DOWN or FLAT).
2. Engine checks session, pause flags, caps, rate limit, daily loss limit.
3. Engine waits for the first Hyperliquid mid tick at least 300 ms after receipt.
4. One Postgres transaction writes the journal: fee, margin, position. The position change is pushed on the websocket.
5. Hedge controller sees the net change and sends an immediate-or-cancel order on Hyperliquid within 1 to 2 seconds.
6. Reconciliation confirms Hyperliquid position = ledger net.
7. Thirty seconds later, if the position is still open, the GOD mint for the opening fee is queued and sent on HyperEVM.

**A deposit**
1. Web starts a LI.FI route with the treasury as fixed destination, and registers the route with the engine.
2. Watcher sees USDC arrive at the treasury (12 Arbitrum confirmations).
3. Engine matches it to the player by the connected wallet or the registered route, screens the sender, and credits the ledger.
4. Transfers that match nobody go to an `unmatched` queue and alert.

**A withdrawal**
1. Player requests an amount up to free cash.
2. Engine replays that account's ledger, checks the global solvency rule and the sanctions cache.
3. Ledger debit, then USDC is sent from the Safe through the allowance module to the deposit wallet.
4. On send failure the ledger entry is reversed automatically.

**Hourly**: hold-fee job; Merkle root of all player balances posted to HyperEVM.
**Weekly**: revenue settlement, buyback budget, leaderboard prizes.

### 2.3 Environments and the live-mode gate

| Environment | Prices | Hedge | Money | GOD |
|---|---|---|---|---|
| paper | Hyperliquid mainnet feed | none | fake | none |
| testnet | Hyperliquid testnet | testnet account | test USDC | testnet contracts |
| live | Hyperliquid mainnet | mainnet account | real USDC | mainnet contracts |

Live mode needs both of these, and the engine refuses to start live without them:
- `LIVE_MODE=true` in the production secrets store, editable only by Jason.
- A go-live manifest (commit hash, treasury Safe, hedge account, contract addresses) signed by Jason's hardware wallet and verified by the engine at start-up.

No agent can produce that signature, so full agent autonomy cannot turn on live funds.

### 2.4 Repo layout and lane ownership

```
apps/web/            Web lane
apps/engine/src/
  ledger/ fills/ risk/ holdfee/ god/     Engine lane (money path)
  price/ hedge/                          Hedge lane (money path)
  money/ (deposits, withdrawals)         Money lane (money path)
  api/                                   Engine lane
contracts/           Token lane (money path)
packages/shared/     shared types; change only through a spec PR
research/            backtests
infra/               Ops lane
tests/e2e/           QA lane
docs/specs/ docs/decisions/ docs/runbooks/
```

---

## 3. Money and risk rules

| # | Rule | Value | Detail |
|---|---|---|---|
| 1 | Trade fee | 0.1% of position size on every open and close | A flip pays both legs. GOD tiers discount it 10 to 40%. Shown on every click, with a running total. |
| 2 | Fee split | 90% house revenue, 10% insurance fund | Applied at the moment the fee is charged. |
| 3 | Position size | min(leverage x margin, player max) | Margin = balance - fee. Uncapped: N = L x B / (1 + 0.001 x L). |
| 4 | Leverage | 1x, 2x, 5x, 10x, 20x; 5x preselected | Remembered per player. Applies at the next open. Effective leverage is shown when the cap bites. |
| 5 | Fill price | Hyperliquid mid at the first tick >= 300 ms after the request | Same rule for UI, API, stops and liquidations. |
| 6 | P/L | UP: q x (mid - entry). DOWN: q x (entry - mid) | q is the BTC size, fixed at the open. |
| 7 | Hold fee | 0.002% of position value per hour, charged on the hour | The side paying funding on Hyperliquid pays the actual hourly rate if higher. Never paid to players. Earns no GOD. UI shows dollars only. |
| 8 | Liquidation trigger | Equity <= 2.5% of position value | Checked on every tick. UP: P_liq = (entry - m/q) / 0.975. DOWN: P_liq = (entry + m/q) / 1.025. |
| 9 | Liquidation settlement | 1% of position value to the insurance fund; the rest back to the player | Replaces the trade fee. A balance never goes below zero. |
| 10 | Stop-loss | Optional, off by default | Closes at the next tick with the normal fee. |
| 11 | Daily loss limit | Optional, set by the player | Blocks new opens until 00:00 UTC. Closing always works. |
| 12 | Per-player max position | 5% of the OI cap x tier multiplier (1.0 to 2.0) | $3,750 at launch capital. There is no deposit cap; bigger balances get lower effective leverage. |
| 13 | Open-interest cap | 3 x house capital | House capital = assets - player equity (includes the insurance fund). $75,000 at $25,000. Recalculated every minute. |
| 14 | Net cap | 60% of the OI cap | $45,000 at launch. |
| 15 | At a cap | Block new opens on the heavy side only | Closes and the other side always work. UI shows a capacity meter. |
| 16 | Hedge | 100% of net; band $25; loop every 1 s; immediate-or-cancel | Hedge account at most 3x. Alert Jason at 3x; pause net-increasing opens at 4x. Jason tops up. |
| 17 | Hedge-lag pause | Off by more than 5 x band for 5 s, or an order rejected | Pauses opens that increase net. Clears itself. |
| 18 | Price pause | Mid vs mark differ by more than 0.5%, or no tick for 3 s | Pauses fills, stops and liquidations. Clears itself. |
| 19 | Manual pause | Jason or the monitor bot can pause new opens | Only Jason can unpause. Closing always works. |
| 20 | Insurance fund | Target 5% of the OI cap ($3,750) | Seeded from house capital. Fed by liquidation fees and 10% of trade fees. |
| 21 | Loss waterfall | Player stake, insurance fund, house capital, then a pro-rata cut to that event's winners | The last step is in the terms and is a manual, logged action. |
| 22 | Player funds | Deposits stay in the treasury Safe | Only house money is posted as Hyperliquid margin. |
| 23 | Solvency rule | Assets >= player equity, and house capital >= open interest / 3 | A breach pauses opens and alerts. Shown live on the solvency page. |
| 24 | Deposits | $10 minimum in the UI, no maximum, no fee | Credited after 12 confirmations. Bridged routes show pending. |
| 25 | Withdrawals | Free cash, instant, no per-player limit, no fee, deposit wallet only | Pre-send ledger replay; aggregate Safe allowance (section 7, risk 3). |
| 26 | Revenue split | Net revenue: 80% buybacks, 20% operations, settled weekly | Net = trade fees + hold-fee income - insurance share - Hyperliquid costs - losses. Insurance fund and starting house capital are refilled first. |

**Golden examples (tests must reproduce these)**
- Open: balance $1,000.00 at 5x gives position $4,975.12, fee $4.98, margin $995.02.
- Open: balance $1,000.00 at 20x gives position $19,607.84, fee $19.61, margin $980.39.
- Liquidation price at 20x: UP 2.56% below entry, DOWN 2.44% above entry. At 5x: UP 17.95% below entry.
- Hold fee: a $20,000 position pays $0.40 per hour at the floor, $2.50 when Hyperliquid's hourly rate is 0.0125% and the player is on the paying side.

**Units.** USD amounts are integers in micro-dollars. BTC size is an integer in satoshis. Rounding always goes against the player by at most one micro-dollar and the residue goes to `house:rounding`.

---

## 4. GOD token spec

### 4.1 Supply and emission

| Item | Value |
|---|---|
| Chain and standard | HyperEVM, ERC-20, 18 decimals |
| Hard cap | 21,000,000 GOD, fixed in the token contract |
| Liquidity mint | 420,000 GOD (2%), once, into the launch pool |
| Fee-mined | Up to 20,580,000 GOD (98%), to players for fees actually paid |
| Team, treasury, staker emissions | None |

Eras are set by cumulative trade fees paid. Each era is the same width in fees and half the rate of the one before.

| Era | Cumulative fees | GOD per $1 of fee | Era budget |
|---|---|---|---|
| 1 | $0 to $1,029,000 | 10 | 10,290,000 |
| 2 | to $2,058,000 | 5 | 5,145,000 |
| 3 | to $3,087,000 | 2.5 | 2,572,500 |
| n | +$1,029,000 each | 10 / 2^(n-1) | half the previous |

### 4.2 Instant per-trade mint

- **What earns:** trade fees on live accounts, after any tier discount. Hold fees, liquidation fees and paper trades earn nothing.
- **Hold time:** 30 seconds. The opening fee earns once the position has stayed open 30 seconds. The closing fee earns if the position was at least 30 seconds old when it closed.
- **Amount:** `total = min(rate x fee x (1 + ref), 0.5 x fee / P)` where `ref` is 0.1 if the player has a referrer, else 0. Player receives `total / (1 + ref)`; the referrer receives the rest.
- **P:** the higher of the pool's 1-hour and 24-hour average price, sampled every minute.
- **Cap effect:** GOD not minted because of the cap is never minted.
- **Delivery:** minted on-chain to the player's wallet address on HyperEVM within seconds of qualifying, in batches every 2 seconds. Contract-wallet players set a payout address first.
- **Finality:** every mint is final. All filtering happens before minting.
- **Example:** a $4.98 fee in era 1 mints 49.75 GOD when P is $0.05 or lower, and 24.88 GOD when P is $0.10.

### 4.3 Referrals

- A referral code binds once, at first deposit, and cannot change. A wallet cannot refer itself.
- The referrer's bonus equals 10% of what the referred player earns, minted in the same batch, inside the 50% cap.

### 4.4 Fee tiers and size limits

Tier is set by the lowest GOD balance the wallet held over the trailing 7 days, read from on-chain transfers. No staking contract in v1.

| 7-day minimum GOD | Trade-fee discount | Max-position multiplier |
|---|---|---|
| 0 | 0% | 1.00 |
| 1,000 | 10% | 1.25 |
| 10,000 | 20% | 1.50 |
| 50,000 | 30% | 1.75 |
| 250,000 | 40% | 2.00 |

### 4.5 Launch pool

- 420,000 GOD plus $21,000 USDC from the house, in a GOD/USDC pool on a HyperEVM DEX. Starting price $0.05.
- LP tokens are sent to the burn address in the bootstrap transaction. The house can never withdraw either side.

### 4.6 Buybacks

- **Budget:** 80% of the prior week's net revenue (rule 26). Jason's multisig moves that USDC to the buyback wallet once a week.
- **Execution:** rule-based bot, equal slices every 30 minutes across the week, 1% slippage cap, each order at most 0.5% of the pool's USDC side. Unspent budget rolls forward.
- **Bought GOD:** sent to the BuybackVault in the same run and locked 365 days per tranche. Tranches and unlock dates are public on-chain.
- **After unlock:** tokens can only be released to the treasury multisig. Nothing is sold or moved automatically.
- **Public wording:** current policy that may change, with on-chain proof. Rules are published.

### 4.7 Leaderboard GOD prizes

- **Ranking:** 7-day time-weighted % return, live accounts only. Weekly, Monday 00:00 UTC.
- **Eligibility:** at least 20 trades held 30 seconds or longer, and average equity of at least $100 over the week.
- **Prize pool:** GOD bought on the market from the operations share; default 5% of the week's net revenue. No new tokens are minted for prizes.
- **Split:** 30% / 20% / 12% for ranks 1 to 3; ranks 4 to 10 share 38% equally.
- **Cap:** a winner's prize is worth at most 25% of the trade fees that account paid in the week. Anything unawarded rolls over.

### 4.8 Contracts

| Contract | Upgradeable | What it does |
|---|---|---|
| GODToken | No | ERC-20, 21M cap, liquidity mint in constructor, a single minter address set once. No owner, pause or blacklist. |
| GODMinter | Yes: multisig with a 48-hour timelock | `mintBatch(ids, recipients, amounts)` by the engine's signer. Rejects reused ids. On-chain limits: 20,000 GOD per batch, 200,000 GOD per day, 20,580,000 total. Pausable by the multisig and the monitor key; only the multisig unpauses. |
| BuybackVault | No | `deposit(amount)` creates a tranche locked 365 days. `release(id)` after unlock pays the treasury multisig only. |
| LedgerCheckpoint | No | Hourly `post(root, totalLiabilities, totalAssets, time)` by the engine. Append-only. |
| Pool bootstrap script | n/a | Creates the pool, adds liquidity, burns the LP tokens. |

Toolchain: Foundry. Mainnet deployment only after the audit and public contest. Testnet deployment in milestone 3.

---

## 5. Data model (core Postgres tables)

All ledger tables are append-only (enforced by trigger). Every table that holds money carries `book` (`paper`, `testnet`, `live`).

| Table | Purpose | Key columns |
|---|---|---|
| `users` | One row per wallet | id, wallet, payout_address, referrer_id, terms_version, created_at |
| `paper_sessions` | Anonymous paper players | id, cookie_hash, created_at |
| `sessions` | 30-day logins | id, user_id, device_hash, expires_at |
| `api_keys` | Public API keys | id, user_id, key_hash, scopes, revoked_at |
| `ledger_accounts` | Chart of accounts | id, book, code (`player:{id}:cash`, `player:{id}:margin`, `house:fees`, `house:hold_fees`, `house:insurance`, `house:capital`, `house:pnl`, `house:hedge_pnl`, `house:bad_debt`, `house:rounding`, `asset:treasury_usdc`, `asset:hl_account`, `asset:in_transit`) |
| `journals` | One business event | id, book, type, idempotency_key, created_at |
| `journal_lines` | Double-entry lines; each journal sums to zero | journal_id, account_id, amount_micro |
| `positions` | Current position per player | user_id, book, side, size_sats, entry_price, leverage, margin_micro, liq_price, opened_at, stop_price |
| `fills` | Every open, close, flip leg, liquidation | id, user_id, book, action, price, size_sats, notional_micro, fee_micro, journal_id, tick_id, requested_at, filled_at |
| `orders` | Requests and their outcome | id, user_id, client_order_id, action, status, reject_code |
| `price_ticks` | Recent mids, marks, funding | id, mid, mark, oracle, funding_rate, received_at |
| `hold_fee_runs` | One row per hour | hour, hl_rate, long_rate, short_rate, collected_micro, hedge_paid_micro |
| `hold_fee_charges` | Per-position charge | run_hour, user_id, amount_micro, journal_id |
| `deposits` | Incoming USDC | id, user_id, tx_hash, route_id, amount_micro, status (pending, credited, unmatched), journal_id |
| `withdrawals` | Outgoing USDC | id, user_id, amount_micro, to_address, tx_hash, status, journal_id |
| `hedge_orders` / `hedge_fills` | Our Hyperliquid activity | id, side, size, limit_price, status / price, fee, hl_fill_id |
| `reconciliations` | Position and money checks | id, kind, ledger_value, external_value, diff, ok, checked_at |
| `risk_config` | All section 3 values, versioned | key, value, version, changed_by |
| `system_flags` | Pauses and their cause | flag, on, reason, set_by, set_at |
| `god_mints` | Mint outbox | id, fill_id, user_id, referrer_id, amount, ref_amount, price_used, status (pending_hold, queued, sent, confirmed), tx_hash |
| `god_prices` | Pool price samples and averages | sampled_at, spot, twap_1h, twap_24h |
| `god_tiers` | 7-day minimum balances and tier | user_id, min_balance_7d, tier, refreshed_at |
| `referrals` | Code ownership and binding | code, owner_id, bound_user_id, bound_at |
| `leaderboard_weeks` / `prizes` | Rankings and awards | week, user_id, twr, trades, rank / amount, cap_applied, tx_hash |
| `checkpoints` | Hourly Merkle roots | hour, root, total_liabilities, total_assets, tx_hash |
| `screenings` | Sanctions results | wallet, result, provider, checked_at |
| `revenue_weeks` | Weekly settlement | week, fees, hold_income, insurance, hl_costs, losses, net, buyback_budget, ops_budget |
| `audit_log` | Admin and bot actions | actor, action, detail, at |

---

## 6. API and websocket surface

Base: `https://api.godcandle.xyz/v1`. The public API is this same surface; the web app has no private endpoints. Auth is a session cookie or `Authorization: Bearer <api key>`.

| Method and path | Auth | Purpose |
|---|---|---|
| `GET /status` | none | Mode, pause flags and reasons, capacity (open interest, caps) |
| `GET /market` | none | Mid, mark, hold-fee estimate, next hold-fee time |
| `GET /config` | none | Fee, leverage presets, tiers, limits |
| `GET /solvency` | none | Assets, player equity, insurance fund, house capital, latest checkpoint |
| `GET /solvency/proof?wallet=` | none | Merkle proof for one balance |
| `GET /god` | none | Era, rate, price averages, minted, vault tranches |
| `GET /leaderboard` | none | Current and past weeks |
| `GET /strategies` | none | Strategy stats and live signals |
| `POST /paper/session` | none | Start an anonymous paper session |
| `POST /auth/nonce`, `POST /auth/verify` | none | Sign-in with one wallet signature |
| `POST /auth/logout` | session | End the session |
| `POST /api-keys`, `DELETE /api-keys/:id` | session | Create or revoke a key |
| `GET /account` | yes | Balance, position, tier, fees paid, GOD earned |
| `GET /account/history` | yes | Fills, hold fees, deposits, withdrawals |
| `PUT /account/settings` | yes | Leverage preset, stop-loss, daily loss limit, sound |
| `POST /orders` | yes | `{action: UP|DOWN|FLAT, leverage?, clientOrderId, book}` returns 202 and an order id |
| `GET /orders/:id` | yes | Outcome of one order |
| `POST /deposits/intent` | yes | Register a LI.FI route or transaction |
| `GET /deposits` | yes | Deposit list with status |
| `POST /withdrawals` | yes | `{amount}`; destination is always the deposit wallet |
| `GET /withdrawals` | yes | Withdrawal list with transaction hashes |
| `POST /referral/bind`, `GET /referral` | yes | Bind a code once; see referral earnings |
| `POST /admin/pause`, `POST /admin/unpause` | admin keys | Pause by Jason or the monitor bot; unpause by Jason only |

**Websocket** `wss://api.godcandle.xyz/v1/ws`

| Channel | Auth | Messages |
|---|---|---|
| `market` | none | Mid ticks, mark, hold-fee estimate |
| `status` | none | Pause flags, capacity |
| `account` | yes | Order accepted or rejected, fill, position, P/L tick, liquidation, hold fee, deposit credited, withdrawal sent, GOD minted |

**Limits and errors**
- Orders: 1 per second and 30 per minute per account. Reads: 10 per second per key.
- `clientOrderId` makes an order idempotent for 24 hours.
- Same-side click while already in that position is a no-op.
- Error codes: `LIVE_DISABLED`, `GEO_BLOCKED`, `SANCTIONED`, `PAUSED_PRICE`, `PAUSED_HEDGE`, `PAUSED_MANUAL`, `CAP_OI`, `CAP_NET`, `DAILY_LOSS_LIMIT`, `RATE_LIMIT`, `INSUFFICIENT_CASH`, `WITHDRAWALS_PAUSED`.

---

## 7. Top 10 risks created by the overrides

Each guardrail is the cheapest one that leaves Jason's choice intact. Not legal advice; I'm not a lawyer.

| # | Override | Risk | Guardrail (built in v1 unless noted) |
|---|---|---|---|
| 1 | US-centered launch, no KYC, no entity, owned by Rebel Dividends, legal advice after traction | Regulators can treat this as an unregistered leveraged-derivatives and money-transmission business, and with no entity the exposure reaches Jason and the fund. Hyperliquid's own terms also shut out US residents and companies. | The signed go-live manifest is the single decision point; everything before it is paper and testnet. Sanctions screening by geo and wallet from day one. Complete records. A written tripwire defining "traction" (suggested: $250,000 of deposits, 500 funded players or 30 days live) that triggers the legal review. GodCandle wallets and books kept separate from fund wallets. |
| 2 | Live money day one, open, no deposit caps, $25,000 house capital | Capacity is $75,000 of open positions, so the book fills fast, and any bug meets real money at full scale. | Caps are computed from actual house capital every minute, so adding capital raises capacity with no deploy. Capacity meter in the UI. Go-live checklist starts with a short smoke test using house wallets. |
| 3 | Withdrawals instant, always, no limit | A ledger bug or a stolen withdrawal key can drain the treasury. | The withdrawal key holds no funds; it spends from the Safe through an allowance that Jason sets and that refills daily. Per-account ledger replay before every send. Any failed invariant pauses all withdrawals and alerts. The terms say withdrawals can pause during an incident. |
| 4 | Full agent autonomy; Security bot merges money paths | A wrong or poisoned change reaches production with player funds behind it. | Author bot can never merge its own PR; reviewer is a different model family. CI invariant and replay suites must pass, and changes to those suites or to workflow files need a second independent review. Production secrets are never readable by bots. Once live, money-path deploys run a 30-minute shadow canary and post to Telegram, where Jason can veto with one word. |
| 5 | Instant on-chain mint per trade; all rewards final | A bug or stolen signer key mints GOD that can never be taken back. | On-chain limits in the minter (per batch, per day, total), unique id per mint, pause by the monitor key. Price for the cap is the higher of two averages. Daily reconciliation of minted GOD against fees. |
| 6 | Public API for everyone, fills at mid | Fast bots pick off a stale mid and take money from the house. | One fill rule for everyone: next tick at least 300 ms after the request. Rate limits per account. The 0.1% fee each way is the main buffer. Hedge-lag pause. Alert on accounts that profit almost only on sub-minute holds. |
| 7 | Trust Hyperliquid only for price | A wick or outage on Hyperliquid liquidates players wrongly or freezes exits. | The locked mid-versus-mark and stale-feed pause. Every tick is stored, so any disputed liquidation can be replayed and made whole from the insurance fund by a logged admin action. |
| 8 | All 80% of net revenue to buybacks; bought GOD locked 1 year | House capital never grows, so capacity stays small, and buybacks could pay out cash needed after a loss. Unlocks create a visible overhang. | Buybacks come only from realized, reconciled net revenue after the insurance fund and starting capital are refilled. The 10% insurance share counts as house capital, so capacity still grows with fees. Unlocked GOD can move only to the multisig; nothing sells automatically. |
| 9 | GOD prizes, hype marketing, full casino effects, GOD for US players | Prize farming with throwaway accounts; copy that drifts into promises. | Prize capped at 25% of the winner's weekly fees, with trade-count and equity minimums. A copy check in CI fails any build containing banned claims ("guaranteed", "risk-free", promised returns). Risk line and counterparty disclosure are fixed UI elements. |
| 10 | Seats on the MacBook Pro; rotating Max accounts at seat limits | A laptop sleeps, travels and holds personal logins. Anthropic's published options at a limit are Ultra, usage credits or API credits, and its advertised limits assume ordinary individual use, so extra accounts can be restricted without notice. | Separate non-admin macOS user with no wallets or personal logins; the runner resumes queued jobs after sleep. Every job can run on any seat, so losing one account or one vendor delays work but does not stop it. |

---

## 8. Build plan

### 8.1 Working rules for seats

- **Lanes hot at once:** three. Days 1 to 8: Engine, Hedge, Web. Days 9 to 14: Money, Token, Web.
- **Seats:** Claude Code writes Engine and Token. Codex writes Hedge, Money and Ops. Grok Build writes Web and QA. Gemini reviews visuals against the mockup.
- **Review:** author and reviewer are different model families. Claude Code and Codex review each other.
- **Merge:** non-money PRs merge automatically once CI is green and reviewed. Money-path PRs are merged by the GC Security bot after CI, cross-review and its checklist. Nobody merges their own PR.
- **Size:** one issue, one branch, one PR, under about 400 changed lines.
- **Tests first on money paths:** the acceptance test in the issue is written before the code.

### 8.2 Milestone 0: foundation (days 1 to 2)

| ID | Task | Owner, reviewer | Acceptance test |
|---|---|---|---|
| 0.1 | Repo from the Hyper Tokens copy, layout in 2.4, AGENTS.md, CODEOWNERS, branch protection | Codex, Claude Code | Direct push to `main` is rejected. A PR touching `apps/engine/src/ledger` requests GC Security. |
| 0.2 | CI: lint, types, unit, invariant suite, secret scan, copy check, preview deploy | Codex, Claude Code | A PR with a fake private key fails. A PR adding "guaranteed profit" to web copy fails. |
| 0.3 | Job runner and worktrees on the MacBook | Codex, Claude Code | Start, status, log and cancel work. A second job in a busy worktree is refused. "STOP" cancels every job. |
| 0.4 | Postgres, migrations, three environments, live-mode gate | Claude Code, Codex | Engine exits at start-up in live mode without a valid signed manifest. |
| 0.5 | This spec and the decisions file committed under `docs/` | Claude project | PR merged; issues for milestone 1 created from it. |

### 8.3 Milestone 1: paper mode live on godcandle.xyz (days 1 to 5)

| ID | Task | Owner, reviewer | Acceptance test |
|---|---|---|---|
| 1.1 | Ledger core: accounts, journals, lines, idempotency | Claude Code, Codex | 10,000 random journals each sum to zero. UPDATE and DELETE on ledger tables are rejected. Replaying journals rebuilds every balance. |
| 1.2 | Price service: Hyperliquid mid, mark, funding; stale and mid-mark guards | Codex, Claude Code | A 3-second feed gap sets `PAUSED_PRICE`. A 0.6% mid-mark gap sets it. Recovery clears it. |
| 1.3 | Fill engine: UP, DOWN, FLAT, flip, fee, 300 ms next-tick rule | Claude Code, Codex | Reproduces the golden examples to the cent. A flip is one journal with both legs. Fill price equals the first tick at least 300 ms after receipt. |
| 1.4 | Liquidation, stop-loss, daily loss limit | Claude Code, Codex | 20x UP liquidates 2.56% below entry. 1% goes to insurance, the rest to the player. A 10% gap test never leaves a negative balance. |
| 1.5 | Hold-fee hourly job | Codex, Claude Code | The four cases in the golden examples. A position opened and closed inside the hour pays nothing. Running the job twice charges once. |
| 1.6 | API and websocket for paper | Codex, Claude Code | Contract tests pass against the published schema. The second order within one second returns `RATE_LIMIT`. |
| 1.7 | Web shell, chart, three buttons, position card, light theme | Grok Build, Gemini and Codex | Browser test on phone and desktop sizes: land, UP, P/L ticks, FLAT, balance updates, no wallet prompt. |
| 1.8 | Indicators: MA, EMA, RSI, MACD, Bollinger, volume, funding, depth | Grok Build, Gemini | Each matches a reference fixture. Toggles persist. |
| 1.9 | Effects, fee on every click, fees-paid total, mute | Grok Build, Gemini | Displayed total equals the ledger. Mute persists. Copy check passes. |
| 1.10 | Deploy paper mode: Cloudflare Pages, API origin, geo rules, uptime alert | Codex, Claude Code | Live endpoints return `LIVE_DISABLED`. A sanctioned-country test IP gets paper and read-only. |
| 1.11 | End-to-end sweep and bug bash | Grok Build | Suite green on preview and production. |

Exit: anyone can paper trade on godcandle.xyz. If the mockup has not arrived by day 3, ship the plain white-and-blue theme and restyle later.

### 8.4 Milestone 2: risk engine and hedge on testnet (days 6 to 8)

| ID | Task | Owner, reviewer | Acceptance test |
|---|---|---|---|
| 2.1 | Caps: player max, OI cap from house capital, net cap | Claude Code, Codex | At the net cap, UP returns `CAP_NET` while DOWN and FLAT succeed. Changing house capital changes the caps within a minute. |
| 2.2 | Hedge controller on Hyperliquid testnet with a trade-only agent key | Codex, Claude Code | After 1,000 random trades, Hyperliquid position equals ledger net within the band in at least 99.9% of one-second samples. Killing the connection sets `PAUSED_HEDGE` within 5 seconds. |
| 2.3 | Reconciliation, solvency calculation, Telegram alerts | Codex, Claude Code | An injected 0.001 BTC mismatch alerts within 5 seconds. Money rule recomputed every minute. |
| 2.4 | Pause system | Claude Code, Codex | Monitor key can pause; its unpause returns 403. Closes work during every pause that has a price. |
| 2.5 | Insurance fund and loss waterfall | Claude Code, Codex | One scenario test per layer; totals conserve. |
| 2.6 | Crash replay harness | Codex, Claude Code | Three historical crash days replay with zero invariant breaks. |
| 2.7 | Web: capacity meter, pause banners, liquidation price, hold-fee countdown, settings | Grok Build, Gemini | Browser tests for each state. |
| 2.8 | API keys and public API docs | Codex, Claude Code | Key created from a signed session. Same limits as the UI. Docs page builds from the schema. |

### 8.5 Milestone 3: money rails and GOD on testnet (days 9 to 11)

| ID | Task | Owner, reviewer | Acceptance test |
|---|---|---|---|
| 3.1 | Wallet sign-in, 30-day session, terms, sanctions hook | Codex, Claude Code | A replayed signature is rejected. A sanctioned test address gets `SANCTIONED`. |
| 3.2 | Deposits: LI.FI to treasury, watcher, matching, unmatched queue | Codex, Claude Code | A transfer credits exactly once after 12 confirmations. An unknown sender lands in `unmatched`. |
| 3.3 | Withdrawals through the Safe allowance | Codex, Claude Code | A double submit pays once. A failed send reverses the ledger. Destination is always the deposit wallet. A ledger-replay mismatch sets `WITHDRAWALS_PAUSED`. |
| 3.4 | Contracts: GODToken, GODMinter, BuybackVault, LedgerCheckpoint | Claude Code, Codex and Gemini | Cap enforced. Reused mint id reverts. Daily limit enforced. Early vault release reverts. Fuzz and invariant tests pass. |
| 3.5 | Mint pipeline with the 30-second hold, cap and referrals | Claude Code, Codex | Closed at 29 seconds: no mint. At 30: mint. Value never exceeds 50% of the fee including the referrer. A replay never double-mints. A HyperEVM outage queues and later drains. |
| 3.6 | Tier indexer, fee discounts, size multipliers | Codex, Claude Code | GOD bought today changes no tier for 7 days. Selling drops the tier at the next refresh. |
| 3.7 | Pool bootstrap, price sampler, buyback bot, vault deposits | Codex, Claude Code | LP tokens end at the burn address. No order exceeds the slippage cap. Bought GOD is in the vault in the same run. |
| 3.8 | Hourly checkpoints and the solvency page | Codex, Grok Build | Root posted each hour. A balance verifies with the proof tool. |
| 3.9 | Web: connect, deposit, withdraw, GOD panel, referral link, leaderboard | Grok Build, Gemini | Browser tests for each flow on testnet. |
| 3.10 | Leaderboard and weekly prize calculation | Codex, Claude Code | Return is unaffected by deposits and withdrawals in fixtures. No prize exceeds 25% of the winner's weekly fees. |

### 8.6 Milestone 4: hardening and live-readiness (days 12 to 14)

| ID | Task | Owner, reviewer | Acceptance test |
|---|---|---|---|
| 4.1 | Security review of every money path by the non-author family | Claude Code and Codex, GC Security | Checklist complete; no open high or critical finding. |
| 4.2 | Audit package and public contest set up for the GOD contracts | Claude Code, Codex | Auditor has the frozen commit. Contest scope published. |
| 4.3 | 48-hour testnet soak with synthetic players and API bots; chaos tests | Codex, Grok Build | Zero invariant breaks through Hyperliquid disconnects, a database failover and a restart mid-fill. |
| 4.4 | Shadow-canary deploy and Telegram veto window | Codex, Claude Code | A build that breaks an invariant in shadow never reaches production. |
| 4.5 | Runbooks: go-live, pause, top-up, incident, withdrawal pause | Codex, Claude project | Each runbook dry-run on testnet. |
| 4.6 | Terms, risk line, counterparty and hedge-policy copy in the app | Grok Build, Claude project | Copy check passes. Disclosure visible before the first deposit. |
| 4.7 | Go-live manifest tool | Claude Code, Codex | Engine starts live only with Jason's hardware-wallet signature over the exact manifest. |
| 4.8 | Strategy pages: 3 to 5 strategies, full stats, free signals (stretch) | Codex, Grok Build | Stats match the Python output file. |

Exit: live-ready. Two things outside these 14 days decide the live date: the GOD audit and contest finishing, and Jason signing the go-live manifest.

### 8.7 After v1

Native phone app; auto-trading (phase 2); copy trading with leaders paid a share of followers' fees (phase 3); fiat on-ramp widget; backstop staking after counsel; more markets with per-market caps.

---

## Open items (defaults chosen; change by config or a decision note)

1. Hosting for the engine and Postgres provider. Default: one container host plus managed Postgres.
2. Which HyperEVM DEX holds the pool. It must allow the LP position to be burned.
3. Liquidation fee. Default 1% of position value.
4. Leaderboard prize pool. Default 5% of weekly net revenue from the operations share.
5. What happens to GOD when vault tranches unlock. Default: nothing moves.
6. House capital source. "Operator's own money only" and "owned by Rebel Dividends" need one written line saying whose capital it is.
7. Sanctioned-country list. Taken from the current OFAC list at launch and kept in config.
8. The mockup. Web lane restyles when it arrives.

---

Sources:
- [Datawallet: Is Hyperliquid available in the USA?](https://www.datawallet.com/crypto/is-hyperliquid-available-in-the-usa)
- [Use Claude Code with your Pro, Max, or Ultra plan](https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-or-max-plan)
- [Claude Code: Legal and compliance](https://code.claude.com/docs/en/legal-and-compliance)
