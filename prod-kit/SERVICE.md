# Pass 18 session ownership

**Store** owns the Demo shopper's wallet, cross-chain bill, LOL preview, order history and cart. **BTC trading desk** owns isolated paper collateral, orders, positions, funding, simulated fills and paper rewards. The desk's copy drawer edits a pending ticket and requires a distinct confirmation. The six token pages can route an item into the store cart. This passes item and amount, never a credit to spend twice. **Markets** retains the earlier local practice experiences described below. A reset in one does not reset the other.

Keep /perps/ and the socket endpoint on the same trusted Demo origin. The HTTP start script is a local reference host. Use perps/contracts and perps/backend for service integration. Session isolation, trusted quote freshness, jurisdiction flags, signed transaction validation, balance reconciliation and operator approval must precede public routing. No credentials, signing keys or enabled custodial settlement ship here.

# Trading and checkout service boundaries

## Decisions

The supplied GodCandle V1 rules for a house book differ from the existing Hyperliquid front end. Keep the two books isolated. The standard ticket retains venue fees, funding, staged approvals and existing risk controls. The new **Quick BTC** tab is a separate simulation of the all-in BTC book. The Nov 15 amendment sets the starting and refill balance to $10,000. Paper crossings have no cash transfers or reward issuance. All recorded market data is offline. No replacement for a live broker, custody system or contest operator is implied.

| Surface | Supported here | Live dependency |
|---|---|---|
| #/perps/BTC | Long, short, limit, TP/SL, partial close, flip, leverage, fee estimate and stale replay guard | Signed builder terms and fresh Hyperliquid venue adapter |
| #/perps?tab=quick | Isolated UP, DOWN, FLAT with the V1 fee and capacity basis. First accepted observation at least 300 ms later. Same-direction duplicates are blocked. | Independent mid and mark, heartbeat, signed capacity snapshots, persistent journal and risk operator |
| #/perps?tab=leaders | Weekly distribution preview computed from three simulated eligible records. Separate session fills re-rank by volume, unprized. Profiles open wallet routes. Whale panels use snapshot dollars. | Seven days of reconciled marked equity, public identity permission and an approved contest |
| #/lol | Locked Solana SPL rebate mechanics. Displays only simulations. | Verified fee events and program authority. No GOD contract, GOD discount tiers, token-price-based mint or real prize action is wired. |

The prototype uses D25 and D49 as the authority for LOL. The legacy GOD supply, ERC-20 mint, treasury model and pool-price cap are incompatible with the Solana product. V1 section 4.2 disallows minting for paper trades. The instant pop shows a **hypothetical** opening or closing fee rebate. No journal entry credits LOL on this book, including after 30 seconds. L17 must approve an eligibility and supply policy before any live implementation. V1's audit, sign-off and risk gates stay open.

## Working backend entry point

Node 22+ or a host implementing the standard Request and Response objects. Instantiate one createPaperAPI per authenticated, isolated paper session in your server. Never share an account singleton across customers. Only the trusted feed may call tick, with increasing UTC epoch milliseconds and a separately observed mark. The browser demo uses the same paperAccount functions locally. The following sample uses deterministic replay time.

~~~js
import {createPaperAPI} from './paper-api.js'
let clock = 1000
const api = createPaperAPI({clock:()=>clock})
const stop = api.subscribe((channel, value)=>console.log(channel, value))
const sample = () => api.tick({at:clock, mid:46000, mark:46000, funding:0.00002})
sample()
const request = new Request('https://demo.invalid/v1/orders',{
  method:'POST',
  body:JSON.stringify({clientOrderId:'paper_001',book:'paper',action:'UP',leverage:5})
})
const queued = await api.handle(request)
clock += 300
sample()
const account = await api.handle(new Request('https://demo.invalid/v1/account'))
stop()
~~~

| Contract | Result or rule |
|---|---|
| GET /v1/status, /v1/market, /v1/config | Live disabled, freshness, latest observation, validated paper constraints |
| POST /v1/orders | One pending intent. Idempotent clientOrderId. 202 or 400. Rate limit 429 inside one second. No signing field is accepted for execution. |
| GET /v1/orders/{id}, /v1/account, /v1/account/history | Status and immutable copies of current paper balance, orders and events. |
| PUT /v1/account/settings | {"dailyLimit":100}. Zero disables the limit. Stops use a positive trigger supplied on the opening command. |
| GET /v1/leaderboard | Inject weekly data with an async weekly function. 503 without data. The browser examples use sample records only. |
| subscribe | Returns an unsubscribe callback. Host forwards market and account events through its authenticated socket. No public socket server runs here. |
| Other paths | 403 LIVE_DISABLED. Sign-in, key creation, transfers, custody, strategies, rewards, hedging, solvency publication and live order entry require separate infrastructure. |

Price is paused at observation age 3 s, on invalid funding, or when mid and mark diverge by more than 0.5%. The helper assumes a continuous feed. On lost hours, stop the service and use audited historical marks to reconcile missing charges before resuming. No trade-fee discount applies. Notional equals leverage times balance divided by one plus 0.001 times leverage, capped at 5% of three times house capital. Base fixture capital is $25,000. Entry and ordinary exit each cost 0.1%. Insurance receives 10% of ordinary fees. Hourly holding charges use the higher of 0.002% and paying-side funding. Stops settle on the next eligible tick. The maintenance threshold is 2.5%, and the liquidation charge of 1% replaces the exit fee, capped by remaining equity. Host must reserve gross and net exposure atomically across accounts and persist the entire ordered stream. Floating-point paper arithmetic is unsuitable for settlement. No custody or withdrawals exist here.

## R31 weekly leaderboard

Use ISO weeks starting Monday at 00:00 UTC. Pass start in milliseconds, integer netRevenueCents, observed priceMicros and carryMicros in integer LOL base units. Accounts must contain a unique chain/address id, live classification, feesCents, fills with unique round-trip id, at and heldMs, and contiguous marked equity periods {start,end,open,close}. The sample generator creates fictitious live-eligible inputs solely to exercise this function. Never mix these with authenticated accounts.

Score equals the product of close/open over subperiods minus one. Split at deposits and withdrawals. Integrate the mean of opening and closing equity for each interval weighted by its duration. Production sampling needs marks at each flow and frequent equity samples between flows. Require $100 average equity and 20 distinct trades held at least 30 seconds. Equal scores use the account ID as deterministic tie-break. Budget 5% of week net revenue from operations, with no prize issuance. Split the purchased pool 30/20/12, then 38 divided equally over ranks 4–10. Floor to integer micro-LOL. Cap each at one quarter of weekly trading fees converted on the same basis. Return all unused and rounded units as rollover. Never present these demo numbers as an entitlement.

## R32 route gateway

The kit implements a **proposed** first-party quote gateway client. The provider adapters, authorization and deployment belong to L3. Route requests contain cartVersion, lines and at most the host-approved funding options. Neither credentials nor signatures belong in these inputs. Transport sends requests to POST /v1/route/{relay,li.fi,jupiter,1inch,ensemble,turtle,fox}. Each gateway response is an array of complete candidates. Never add costs from partial candidates, compose signing payloads on the client, or treat a label as authorization. Validate every returned quote again at sign time. See modules.test.js for the complete input shape and rejected examples.

~~~js
import {offers,gateway,schedule,advance} from './index.js'
const request = gateway('https://demo.invalid')
const quoteFor = (ctx,signal)=>offers(ctx,{request,signal})
const order = schedule({id:'box16',mode:'fox',cents:100003,slices:4,
 everyMinutes:15,start:1000,foxCapBps:2000})
const inFlight = advance(order,{key:'box16/0',type:'dispatch',
 now:1000,guardPassed:true,expires:2000})
const cancelled = advance(inFlight,{type:'cancel'})
~~~

Order Box scheduling is deterministic. Require $1,000 and 2, 4 or 8 slices. The adapter rechecks quotes before dispatch. Provider confirmation owns settlement. A cancel releases queued principal only. Reconcile routing legs before releasing or retrying. The Fox cap is a ceiling on settled principal. The live execution service, sell-back decision, price controls and market-integrity approval remain gated. No signer is bundled.

### Weekly HTTP response

Mount only at /v1. The leaderboard provider returns one atomic snapshot including accounts and the week parameters. The handler separates them before calculating eligibility. It rejects partial or malformed rounds with 503. It never takes week totals from a caller.

~~~js
const service = createPaperAPI({
  weekly: async () => ({
    start: Date.UTC(2026, 11, 14),
    netRevenueCents: 200000,
    priceMicros: 100000,
    carryMicros: 0,
    accounts: [] // Replace with the approved, complete host observation.
  })
})
const result = await service.handle(new Request('https://demo.invalid/v1/leaderboard'))
// Sample empty week. 200 with rows [], poolMicros and rolloverMicros both "1000000000".
~~~
