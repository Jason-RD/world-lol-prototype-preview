# Perps integration guide

## Run from source

Use Node 22.18+ with TypeScript stripping enabled. Tested on Node 24.24.0. Start in this folder.

```sh
npm ci
npx playwright install chromium
npm test
npm start
```

The build type-checks TypeScript, bundles the JavaScript client and portable server, compiles a React test mount and exports both protocol schemas. Individual suites use `npm run unit`, `npm run integration` and `npm run acceptance`. Use `CHROMIUM_PATH` for an existing Chromium executable. The browser suite starts its own server on port 4357. `npm start` uses port 4312.

## Already merged into Pass 16

From the parent kit, run `node start-demo.mjs` to serve the merged Demo on port 4312. The root launcher in the full archive does the same with the master store. Running `npm start` here starts the isolated component preview instead.

The host uses `source/src/lazy/desk.js` and `source/src/lazy/vol-policy.mjs`. The router uses `/perps/`, `/perps/leaderboard/` and `/perp-tokens/` and handles the corresponding Pass 16 hash links. One origin serves the compiled store, REST and WebSocket. Proxy WebSocket upgrades on `/v1/ws` and preserve the original host. The embedded UI leaves the header, mobile navigation, theme, region toggle and shopping cart to Pass 16. Copy creates a one-time draft for review.

`GET /v1/vol-capacity` exposes the current observation and the session's paper purchases for the storefront. The host deducts any pending cart amount as well. The paper API rechecks its own capacity on a buy. Store purchases and simulated trade balances remain separate. The contracts cover 13 REST operations plus WebSocket snapshots.

## Embed in another application

Expose `public/` at `/lane2/` and include `/lane2/fonts.css` once in the document if the host does not provide the locked fonts. The shadow root uses the shared design tokens. The built JS has no React runtime dependency.

```html
<link rel="stylesheet" href="/lane2/fonts.css">
<div id="perps"></div>
<script type="module">
  import {mountPerps} from '/lane2/perps.js'
  const app = mountPerps(document.querySelector('#perps'), {
    embedded: true, theme: 'light', route: '/perps/'
  })
  window.addEventListener('pagehide', () => app.destroy(), {once:true})
</script>
```

The handle supports `navigate(path)`, `theme('dark')` and `destroy()`. With no routing callback the client owns history. For a host router, pass `navigate(path)` and feed subsequent route changes back to the handle. Use `holdings()` to provide the latest `{btcUsd, volInCart}` in dollars. Keep the data on the same origin.

```tsx
import {Perps, PerpTokens} from './frontend/Perps'

export function TradeScreen() {
  return <Perps embedded route="/perps/" />
}
export function TokenScreen() {
  return <PerpTokens embedded symbol="iBEAR" />
}
```

The React wrapper mounts the same interactive renderer, exercising the same order API, validation and reconnect logic. Configure the host bundler to accept direct TypeScript imports. Install the dependencies in the lockfile and use a single React runtime.

## Server and data

| Setting | Behavior |
|---|---|
| `HOST`, `PORT` | Default loopback and port 4312. |
| `NODE_ENV=production` | Hosted Demo only. Requires a database and an HTTPS origin. VOL size checks fail closed. |
| `DATABASE_URL` | Postgres direct or session-pool connection. Omit only for local, ephemeral practice. |
| `PUBLIC_ORIGIN` | Exact public HTTPS origin, without trailing slash, for cookie and origin checks. |
| `FEED=hyperliquid` | Optional public BTC data from Hyperliquid. No credentials, signing or order submission. On a missing or divergent feed, fills pause. Default is simulated data. |
| `VOL_METRICS_URL` | Trusted HTTPS endpoint serving a normalized VOL observation. Polled every 15 seconds, with a four-second timeout. Missing or stale data stops new VOL buys when enabled. |
| `LIVE_MODE` | Unset or `false`. Real-money mode is rejected on startup. |

The VOL endpoint must return exactly `{"symbol":"VOL","sizeUsd":76437.24,"observedAtMs":1798210588000}` with its own **current observation timestamp**. This example is the archived reading and will expire. Use the provider's observation time. A fetch timestamp alone cannot establish freshness. The service caps size at the smaller of the checked size and the archived size. All charts and Demo NAVs stay anchored to the December 25 snapshot.

Run `npm run migrate` once with an administrative connection to an isolated Postgres 16 database or private Supabase schema. Review `sql/001_perps.sql` and `002_service.sql` first. The second migration creates the NOLOGIN group `wl_perps_writer`. Grant membership to the dedicated runtime role and switch the service to that role. Keep the schema outside the public Data API. Use a verified TLS connection and inject credentials through the deployment platform. A transaction pool will break session locks.

The Dockerfile packages the generated Node service with its static assets only. Rebuild before creating the image. Set the hosted variables at runtime and route to port 4312. Migrations run from source as a separate administrative step.

```sh
docker build -t world-lol-perps-demo .
docker run --rm --env-file "$DEMO_ENV_FILE" -p 127.0.0.1:4312:4312 world-lol-perps-demo
```

## Protocol

Start with `POST /v1/paper/session` using JSON `{}`, or send an existing Demo referrer's code in the optional `referrer` field. All writes require `X-WL-Demo: 1`. Keep the HttpOnly, SameSite cookie on `/v1`. The server hashes the opaque session identifier before storing it. The client cannot select a user or supply a fill price. The system accepts one pending BTC order per account. Keep a client order ID stable on retry. A payload mismatch gets a conflict. Get the result with `GET /v1/orders/{id}`.

Connect to `/v1/ws` with the same cookie and origin. The server sends complete version 1 snapshots on connection, market updates and state changes. Each snapshot includes order-book levels as [USD, BTC], signed hourly funding in ppm, user position and orders, risk, fee and reward totals, token purchases and rankings. Times use Unix milliseconds except candle timestamps in seconds and funding buckets in integer UTC hours. Sequence values use server milliseconds. Replace the complete snapshot on reconnect. The channel is server-to-client only.

The candle tuple contains UTC bucket start, open, high, low, close, top-eight depth in BTC, rate in ppm and BTC volume. Public-feed candles accumulate after connection. Local candles use seeded mathematical ticks. Data gaps do not cause fabricated NAV points.

## Operations

- **Readiness** — `GET /healthz` returns 200 for a fresh market and usable storage, or 503 while paused. Check the reported book, feed and storage. Backup the database before migrations.
- **One writer** — Use one service instance. The service serializes operations and uses a session lock plus a checkpoint revision check. A transaction writes journals, the tick and the checkpoint before publishing the resulting state. A storage failure closes the channel and rejects further writes. Restore service only after checking checkpoint revision, order IDs and summed journal lines.
- **Incident** — Stop ingress and preserve the database. Compare `SELECT unit, sum(micro) FROM wl_perps.lines GROUP BY unit` with zero for each currency. Review `wl_perps.positions`, `wl_perps.orders` and recorded ticks against the saved checkpoint. Restore from a consistent backup in a separate schema or database before switching traffic. Never edit historical journals.
- **Capacity** — This implementation checkpoints a complete paper book. Benchmark write load, database growth, retention and broadcast cost before scaling. If the writer misses an hourly boundary, reconcile historical rates separately. An observed hour is charged at most once, and absent rates are never inferred.
- **Before a public rollout** — Add ingress abuse controls and an explicit session-retention policy, load test, verify exchange timestamps and vault provenance, and test restoration against the intended managed service. The local tests do not certify these external dependencies.
