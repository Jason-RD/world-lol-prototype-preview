# world.lol · Lane 5

**Read-only demo · 25 December 2026**  
Extract the whole ZIP and open **OPEN-DEMO.html** alongside the public folder. All balances, graphics, fonts and icons load locally. Explorer and source links open externally. The cart stays in the browser. There is no wallet connection, signature request or order endpoint.

## Three useful routes

- Open Bitcoin, select a numbered circle, then choose a transfer in the evidence list. This is WBTC on Ethereum. The detail sheet shows both endpoints and the transaction.
- Search FEUSD or PONS to inspect two of the 13 recovered records. HYPE opens WHYPE on HyperEVM and links to a separate native rich list.
- Open Whale boards → Ethereum → Explore a wallet holding AAVE. AAVE stays at the top even when a larger position is present. Try the three budgets. Open ONDO for a case where the original coin fails the store check and the preview uses other eligible positions.

## What shipped

| Scope | Maps | Missing | Ranked balances | Maps with direct or shared-sender evidence | Only outside transfers | Balance only | Drawn transfers |
|---|---:|---:|---:|---:|---:|---:|---:|
| Lane 3 Top 50 | 50 | 0 | 1,200 | 18 | 32 | 0 | 239 |
| Pass 16 missing list | 13 | 0 | 270 | 6 | 7 | 0 | 65 |
| Whole archive | 65 | 0 | 1,490 | 24 | 40 | 1 | 307 |

The groups overlap at HYPE. The archive includes 50 original markets, 12 further recoveries, WIF, native HYPE and the Ethereum ARB listing. The last three account for the difference between 62 requested identities and 65 maps. There are 63 matching Pass 16 home-market rows. Native HYPE and Arbitrum-network ARB stay separate.

The 307 arrows correspond to 295 distinct transaction hashes or signatures. Some transactions contain multiple transfers. These are sampled historical events. A shared source can be an exchange. Neither labels nor links establish common ownership.

| Chain | Distinct addresses on the combined board |
|---|---:|
| Ethereum | 543 |
| Solana | 44 |
| BNB Chain | 102 |
| Base | 36 |
| HyperEVM | 78 |
| Robinhood Chain | 28 |

There are 831 board entries, 1,260 chain-specific wallet pages including excluded addresses and four eligible demo packs. Only the four sampled Ethereum portfolios clear the checks. A wallet page presents known positions only. See **DATA.md** for the selection and disclosure rules.

## Inspect or export

| File | Contents |
|---|---|
| data/backfill-13.csv | All 13 exact contracts, networks, UTC observations, counts, top-ten shares, methods and sources |
| data/source-register.csv | The same fields for all 65 maps |
| data/ranked-balances.csv | One row per ranked balance, with display label, scope and exclusion reason |
| data/edge-register.csv | One row per arrow with direction, transaction, amount, source, explorer and available time or block |
| data/coverage.json | Machine-readable totals, including overlapping direct and shared-sender categories |
| public/snapshot.json | Compiled read model used by the demo |
| evidence/observations.json | Provider response excerpts and RPC observations used by the indexer |
| evidence/test-run.txt, evidence/browser.json | Test results and viewport coverage |
| evidence/live-refresh.txt, evidence/live-*.json | Three independent refresh checks, separate from the release snapshot |

Import addresses, transaction IDs, raw units and balances as text in spreadsheet tools to preserve precision. The source register records shares in percentage points. Blank cells indicate unavailable fields.

## Run locally

Node 22.15 or newer. Tested on Node 24. The runtime uses Node built-ins. Playwright is only required for browser tests. Verify the shipped files before rebuilding.

```sh
sha256sum -c SHA256SUMS.txt
npm start
```

On macOS the checksum command is `shasum -a 256 -c SHA256SUMS.txt`. The local server listens at [127.0.0.1:4175](http://127.0.0.1:4175). Set PORT to override it. For a clean replay, run the following in a fresh extraction.

```sh
npm run build
npm run unit
npm ci
npx playwright install chromium
npm test
```

The build uses the packaged evidence and rewrites the public snapshot, CSVs, coverage file and offline entry point. The tests check direction and token scope against the evidence, exercise missing data, stale responses and room limits, and open the demo in Chromium at 393×852 and 1440×900. They check explorer link targets without visiting every external site. No paid provider or private credential is needed.

## Integrate into Pass 16

Use the ES modules in src and public. Keep the map stylesheet scoped to the Lane 5 view or embed the view in its own page. The read service exposes these examples.

```text
GET /snapshot.json
GET /api/holders/pons?chain=robinhood&contract=0x39dbed3a2bd333467115de45665cc57f813c4571
GET /api/whales/ethereum?coin=aave
GET /api/wallet/ethereum/0x314cf755573f3c04b000937f216694cbae3d492c?from=aave&budget=50
```

A missing or mismatched holder lookup returns HTTP 404 with JSON null. Hide the entire holder panel for a null lookup. The example below uses the host's decoded coin matrix and address arrays, with network names from the host chain table.

```js
import { attachHolderData } from './src/pass16.mjs'
import { draw } from './public/map.mjs'

export function mountHolderMap({ coins, addr, db, id, chain, contract, container }) {
  const scoped = attachHolderData(coins, addr, db)
  const token = scoped.lookup(id, chain, contract)
  container.hidden = !token
  container.innerHTML = token ? draw(token, {
    mobile: matchMedia('(max-width:620px)').matches,
    selected: 1
  }) : ''
  return scoped.coins
}
```

The example renders the SVG. Use the event handlers in public/app.mjs for selection, zoom, evidence dialogs and navigation. The complete standalone view is available at `/#/coin/pons`. The adapter returns a cloned matrix and leaves unrelated store rows untouched. Use lookup for panel visibility even when the host has a legacy aggregate. Keep Pass 16's homeLeg checks when calling previewForStore and supply an exact chain-and-contract resolver and the current cart. Never submit its preview as an executable order.

## Refresh

```sh
TOKEN_ID=pons npm run refresh
npm run refresh
npm run schedule
```

Choose one command. The first updates one catalog ID. The second walks the catalog once. The third runs immediately and waits 24 hours after each pass. The scheduler is opt-in. Run a single writer on a persistent volume. The worker uses a directory lock, throttling, bounded retries and atomic replacement of runtime/state.json. The server picks up committed changes on the next request. Reload the browser to read them. OPEN-DEMO.html always shows the packaged snapshot.

An individual failure keeps the last valid observation, adds a visible warning and records the error in runtime/state.json. Inspect the failed object even after a partial success. A one-shot run exits with code 2 on provider failures. After a hard shutdown, verify that the PID in runtime/refresh.lock/owner is gone before removing a stale lock. To restore the packaged snapshot, stop both processes, move runtime/state.json aside and restart the server.

Public endpoints can throttle, change or stop serving history. Live refresh checks succeeded for PONS, WHYPE and USDT. The complete scheduled cycle was tested through replay and controlled clocks. It was not run as a multi-day live job. Refresh covers holder observations and sampled transfer evidence. Label overrides, wallet samples, route eligibility, prices and pools remain dated inputs. Refresh those separately before any use beyond this demo.

## Handoff priorities

- **P0** Keep buying disabled. Require current route depth, cart-aware checks and a fresh quote before enabling orders. Revalidate address labels and provider permissions for public use. Have counsel review the copy feature and its presentation as a shopper recommendation.
- **P1** Monitor source age, rejected records, changes in rank coverage and provider quotas. The server is a local read adapter. Integrate it behind the host's existing access controls and monitoring.
- **P2** Extend the transfer window where public history is incomplete. Retain proof links and the option to display balances alone.

