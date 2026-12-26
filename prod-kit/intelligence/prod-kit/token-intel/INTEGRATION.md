# Cross Communicator handoff

## Module boundary

Keep the project root layout for the standalone service. The public exports in index.ts have no startup side effects. The CLI in server.ts runs in preview mode. It binds to 127.0.0.1 on port 4173 by default. HOST and PORT can change the binding. The service only serves allowlisted browser modules and assets, plus JSON endpoints.

Use the following functions directly when embedding under the existing token page.

| Export | Use |
| --- | --- |
| catalog() | Load the bundled snapshot into a Catalog. Replace the snapshot when integrating a newer store build. |
| storePulses(input, extras, asOf) | Decode compact store columns or hydrated Home rows and return a Map by coin ID. Pass the explorer readings only for the same verified asset identity. A missing result means omit the section. |
| tokenView(data, token, 7 or 30) | Recompute summary, flow statuses, exclusions and grade. |
| profile(data, chain, address, context) | Merge known holdings with indexed observations and place the originating token ID first. |
| leaderboard(data, chain) | Return ranked address-token observations with network, supply share, balance and source. Omit chain for all six networks. |
| homeEligible(coin, chain, policy, amount, pack) | Shared eligibility check for the wallet and Home. Call this same function from the store pack resolver. Supply a server-authoritative permits check as policy.allows. |
| buildPack(profile, coins, budget, policy) | Filter before taking three, weight by displayed USD balance, allocate whole dollars, then recheck capacity. |
| offer(data, profile, budget, policy, quote, only) | Produce a fresh pack quote or one quick-add line for the specified asset ID. |

The standalone frontend mounts through web/start.js. Import web/intel.js and web/intel.css to mount into an existing route. The mount owns its root and hash routes and returns a teardown callback. Serve assets under /assets and the browser modules under /web. Where the master shell already owns navigation, use the named view functions in web/views.js and mapPanel in web/map.js. The shell in web/intel.js demonstrates delegated event handling, state and quote revalidation.

## HTTP contract

| Method and route | Returns |
| --- | --- |
| GET /api/catalog | Search and route index, chain filters and host mode |
| GET /api/token/ondo-finance?days=7 | ONDO view with supply, badges, named holders, graph, story and selected X excerpts |
| GET /api/whales?chain=solana | Ranked Solana observations |
| GET /api/wallet/{chain}/{address}?context=ondo-finance&budget=50 | Context-first portfolio and a quoted pack when eligible |
| GET /api/wallet/{chain}/{address}?context=ondo-finance&only=lighter | Revalidated single line at the shopper’s quick-add amount |
| POST /api/event/{id}/{kind} | Authorized scheduler signal. Send a server-only bearer matching TRAFFIC_TOKEN. Kinds are view, add, swap and breaking. |

The client uses the service again at tap time. If the line selection, amount, signatures or total changes, the next preview requires another tap. It never broadcasts. Returning a quote has no cart side effects. The preview uses local storage. The maximum preview cart size is 20.

## Host checkout

Construct service with a Settings.host function scoped to each request. The Host and Quote types are exported from index.ts.

1. Resolve the authenticated shopper in the existing server. Supply a fresh coins registry with verified addresses, actual network depth and room in whole USD. Supply the shopper’s quickUsd and current sell-test, availability, policy and wallet ownership checks. Reject expired data in policy.allows. This service does not create a successful sell test from catalog flags.
2. Use Host.portfolio to supply the current labeled, dated Wallet record from the existing index. The server omits bundled portfolio fixtures in host mode. A missing portfolio falls back to observed top-holder balances only. Token account ownership on Solana must be resolved upstream for a complete owner portfolio. Keep network and contract as the identity, including exact case on Solana.
3. Provide the host Quoter. It receives lines with ID, symbol, chain and whole USD allocation. Return integer totalCents, feesCents, networkCents and signatures, an expires time in epoch milliseconds, mode and the checkout quoteId. Include bridge costs in networkCents. The service checks the total against the requested budget. Use a quote from the shopper’s actual route. The standalone estimator is for review only.
4. Use the host shell with mountIntel(root, options). options.cart.read returns current lines synchronously. options.cart.commit receives the revalidated offer with all lines. options.cart.open opens the shared cart. The host commit must verify the checkout quote and eligibility again, atomically enforce cart capacity and duplicates, and bind any idempotency key to the shopper and offer. A declined merge must leave all original lines intact. The host client must prevent stale sessions from writing. The standalone start.js intentionally has no host adapter.
5. On a partial overlap, the UI identifies the present leg and disables the bundle. Individual eligible legs remain available. Protect quick-add independently of pack sizing.

## Refresh operations

The default CLI runs without paid calls. ENABLE_INGEST=1 opts into provider traffic using X_BEARER_TOKEN, BUBBLEMAPS_KEY or both. Keep credentials in the server environment. X_TRUSTED_HANDLES can narrow the comma-separated author list. The Bubblemaps adapter converts fractional shares to percentage points. The optional BUBBLE_SHARE_SCALE setting must be 100 for that API. It never sends x402 payments. See [map schema and credit options](https://docs.bubblemaps.io/data/api/tokens/map) and [X recent search](https://docs.x.com/x-api/posts/search-posts-recent).

Use one writer per CACHE_DIR, which defaults to .cache. Writes go through a temporary file and rename. The service reads saved state on restart. Coordinate a single worker externally when deploying replicas. The indexer accepts alternative map and voices functions, so a shared lake or queue can supply the same typed snapshots.

- The bundled top 50 are due every 300 seconds. A breaking event moves any token to 60 seconds for 15 minutes. Other assets run on demand with a 60-second minimum interval. Scheduled execution is subject to worker capacity and upstream availability.
- View, add and swap weights are 1, 4 and 10, decaying with a one-hour half-life. The score prioritizes tied deadlines. Breaking work goes first. Four concurrent jobs share one in-process scheduler. A full failure backs off from five seconds to five minutes. A provider failure keeps that provider’s last good result. A successful empty X response clears its feed.
- Full cadence can generate 14,400 scheduled calls per provider per day before events and retries. Set provider billing limits and edge rate limits before enabling network traffic. The worker requests map nodes, relationships and clusters, without forced cache refresh. Provider timestamps determine how old observations are. A scheduler interval is not a guarantee of fresh data.
- History keeps up to 31 days with samples at least 30 minutes apart. A flow requires an observation at or just before the target boundary within an hour. Missing prior rankings are not zero balances. A cold worker must accumulate history or receive historical data from the host.
- Untrusted text never enters the topic summary directly. D55 checks run at ingestion and generation. The release gate also walks the TypeScript summary return path. The UI escapes data and limits external links to HTTPS.

## Release status

| Priority | Remaining host work |
| --- | --- |
| P0 | Exercise authenticated feeds against approved accounts with spending caps. Validate units and label completeness, especially known service addresses. Validate the live registry, portfolio service, sell tests, funding source, fee calculation, re-quote and atomic cart API on staging. |
| P0 | Obtain product and legal review of wallet copying, rankings, third-party post display and data licenses, fee tiers, tokenized-security references and any claims a reader could infer from concentration grades. |
| P1 | Reconcile large differences in the DAI, WLFI and QNT source snapshots. Monitor failed updates and age by provider. Refresh the 13 supplemental readings from a licensed source. |
| P2 | Check touch targets and wallet navigation on physical iOS and Android devices. The included runs use Chromium emulation. |

The data came from the supplied pack, the Pass 15 candidate and public explorer captures. The tests exercise the real local service and cart with recorded data and offline provider responses. Host staging credentials, production billing and real signatures were outside the run.
