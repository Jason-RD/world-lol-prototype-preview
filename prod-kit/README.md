# Cross Communicator · Pass 19

Use the compiled `store/` and `source/` here together. The root project is the review copy. See `SERVICE.md` for the revised weekly activity contract. The standalone `walletPage` helper expects `quoteMerged(lines)` returning the complete current `{totalCents}`. It withholds the add action without a complete quote. For BTC, ETH and SOL, only a named matching `measured` wrapper can supply a displayed wrapper count. Production imports must preserve observation scope. The integrated frontend already handles both cases.



Start with Node 24.12+ and `node start-demo.mjs` in **this directory**. It serves the compiled Demo storefront and practice desk. No browser keys or real wallet needed. Keep feed mode on Demo. The application, test sources and build inputs are bundled. Install dependencies in a disposable copy.

| Step | Location | Commands |
|---|---|---|
| Store, profiles, D55 | here | `npm ci`, `npm test`, `npm run test:host`, `npm run lint` |
| Rebuild the paper service | perps | `npm ci`, `npm test`. Apply no migration to a real database during a Demo. |
| Check evidence | holder-maps | `npm ci`, `npm test`. The independent viewer has its own filtering defaults. The store enforces stricter eligibility before a basket is shown and again before adding. |
| Rebuild store and guest entry | here | `node refresh-desk.mjs`, `npm run verify:holders`, `npm run build:store`, `npm run build:guest` |
| Exercise served integration | perps | `npm run merged -- --workers=1` against the adjacent start-demo.mjs |
| Rebuild existing intelligence package | intelligence | `npm ci`, `npm run check`, `npm run unit`, `npm run e2e` |

Use a matching Playwright Chromium installation. For a custom binary set CHROMIUM_PATH and CHROME_BIN. The desk bundles must be refreshed after changes to the perps package. Rebuild the guest entry after changes to the storefront. The checked-in guest document corresponds to this package's default empty session. Never cache a personalized HTML response publicly.

The integration guide and the following Pass 17 reference cover the other host adapters. Use the Pass 19 gate above for the newly integrated code. Do not carry an earlier test result into a deployment.

# Cross Communicator · Pass 17

Use Node 24.12 or newer. Packages are separate so a storefront build does not import backend credentials, server dependencies or database clients. Run installation and tests on a copy after verifying hashes. No installed dependencies are bundled.

| Directory | Commands | Result |
|---|---|---|
| This directory | npm ci, npm test, npm run test:host, npm run lint, npm run typecheck, npm run build, npm run smoke | Core modules, provider fixtures, React, Next, D55 and checkout. npm start serves the Next build. |
| perps/ | npm ci, npm test, npm start | TypeScript service, front end and paper exchange. Use contracts/openapi.json and contracts/ws.snapshot.json. SQL migration is separate and never runs in the shopper prototype. |
| intelligence/ | npm ci, npm run check, npm run unit, npm run e2e | Typed worker and local reference application. npm start launches the worker. Preserve the dated fixtures before generating new observations. |

For browser tests install the pinned Playwright Chromium in each package or set CHROME_BIN for the host and CHROMIUM_PATH for the two services. Run node d55.mjs --summary file.txt or --copy or --story to gate newline-separated material. JSON arrays of {kind, text, ref} are also supported. Local share observations and market measurements are separate from editorial copy.

The canonical shopper application is store/index.html. Its source lives in source/src. Rebuild via npm run build:store. The perps and intelligence directories also retain independently deployable reference front ends and test harnesses. Do not deploy them over the master storefront. Use holder-index17.js with inputs/17 for the extended map dataset and link back to the original source. See the engineering delta in the outer package for ownership and release gates.

# Integration kit · ES modules

**Cross Communicator · Pass 17.** Copy this entire folder. Open [store/index.html](store/index.html) immediately for the working phone and desktop demo. Open [paper markets](store/index.html#/perps), [leaderboard](store/index.html#/perps?tab=leaders), [token intelligence](store/index.html#/coin/bitcoin) or [LOL](store/index.html#/lol). No network, keys, deposit or paid service is required.

**Source**. The source/src directory contains the application’s real event handlers, screens and state machines. It includes code for all demo paths, with the same shared module imports as the candidate, rebased to this kit. Source, CSS, data, presets and offline runtime are included. The main JS entry lives under source/src/core. The terminal uses lazy/perp.js with lazy/paper.js and the hub uses lazy/perps.js. Source and store remain siblings so the bundler can regenerate the app. Keep the supplied data and logo files in store. From this directory run `node --test`. To rebuild the compiled assets, in source use `npm install` and `npm run build`. The build needs esbuild, while runtime ES modules have zero third-party dependencies. Use a real bundler or a static server for individual modules. Use the included classic-script build for folder-open mode.

**Production boundary**. This is application and integration code with a paper broker and offline inputs. The deployment host must supply approved transport, authorization, real signed quotes and receipts, live market and holder evidence and legal gates. No private keys belong in these modules. Never send synthetic fills, snapshots or calculator output to an authoritative order or rewards ledger.

| Import | What to supply | Where it belongs |
|---|---|---|
| storefront.js | Scoped root, approved asset lookup, add callback, windowed points with maximum permitted time gap | L1 storefront. Copy micro-animations.css. Serve trusted local images under logos/. |
| profile.js | A resolver of chain plus contract to a stable asset group, validated safety facts, region and snapshot clock | Use profilePlan to gate the engine and withhold recommendations when a held contract lacks a verified group. |
| personalization-engine.js | A normalized wallet and a catalog already gated for device, region, sale and ownership | L1 and L11. The supplied engine with fixed positions for Popular, Perp Tokens and packs, subject to region controls. Normalize wrapped equivalents before suggesting a pack. |
| formula-engine.js and storefront-formula-v1.1.json | Filtered coin and NAV snapshots, stable IDs, wallet profile and saved order | L2 or L1. The same ranking source used by the candidate and benchmark. |
| position.js | One Ensemble instrument, window marks, amount and exposure basis | L1 calculator. A missing price yields no model. Initial exposure uses the signed target and the BTC share. |
| intel.js | One approved intelligence record or wallet snapshot, a chain and contract resolver, an ownership predicate | L15, L9 and L1. The renderer escapes text and only links to HTTPS or a local hash. Verify sources before passing them in. |
| checkout.js | Authoritative quote candidates and current cart, spendable funds and region state | L2, L3 and L1. Reject expired or inconsistent quotes. Map prompts by ID. No key handling, signing or fee calculation. |
| holder.js | Fresh top-10 percentage, verified portfolio weights, chain-specific available order room, depth and in-cart dollars | L9 and L15 display. Rerun walletPack at commit and route review. |
| godcandle.js | Array of paper trader profiles with eligible fill values and an explicit award schedule, pressure by long and short USD | L13. The local peers and tiers are sample inputs. Never publish them as real people or entitlements. |
| terminal.js | Current quote with clock, validity, margin/fees, paper cash and simulated fill sink | L13 paper ticket. For advanced orders and the time-series replay see source/src/lazy/perp.js and paper.js. |
| lol.js | USD volume strings, era index, DOM root | L17. Returns immutable-unit arithmetic using BigInt. Serialize micro amounts as decimal strings. |

## Mounting discovery

~~~js
import {buildRows, mount} from './prod-kit/index.js'
import rules from './prod-kit/storefront-formula-v1.1.json' with {type:'json'}

export function start(root, catalog, order, onAdd) {
  const index = new Map(catalog.map(c => [c.id, c]))
  const view = mount(root, {getToken: id => index.get(id), onAdd})
  const repaint = (profile, window) => {
    const rows = buildRows(catalog, rules, {profile, window, order})
    view.render(rows, window)
  }
  return {repaint, dispose: view.dispose}
}
~~~

Load the JSON through the build system or a same-origin endpoint. In a folder-open prototype use the compiled discovery module. Mapping a coin requires id, sym, identity, home, cats, chains, px, pool, dex, d1, d7, d30, h1, usd_h1, v7, v30 and optional signals in formula-engine.js. Presentation adds a logo filename and windows[window] with points, maxGapMs, change and volume. Units are USD, milliseconds and percent points. Supply safety.state = passed and an unexpired validUntilMs only following an authoritative, scope-matched check. Fail closed on missing evidence.

## Using checkout

~~~js
import {bestQuote, transactionMap} from './prod-kit/index.js'

export function review(root, snapshot, override) {
  const context = {...snapshot.context, now: Date.now()}
  const selected = bestQuote(snapshot.candidates, context, override)
  if (!selected) {
    root.textContent = 'Check your balances or request a fresh quote.'
    return null
  }
  root.innerHTML = transactionMap(selected, context)
  return selected.quoteId
}
~~~

For the dated example set now to the supplied fixture time in tests. Only L3 supplies eligible routes and quoted debit amounts. Check balances net of reserves and reject changed destination, asset, version, fee total, delivery minimum or prompt set. Re-verify with L3 before each signature. A client-side check cannot authorize spending.

For a wallet page bind quick actions to the same cart handler. For a pack, resolve the IDs again against current ownership and eligibility, preview the lines, then submit one version-checked cart mutation. Never copy an address or an amount from untrusted markup. The module exposes no write method.

## Standalone paper ticket, rankings and referral calculator

Use scoped empty elements with the IDs ticket, board and earn. Bring source/css/zzzzz15.css and the host theme variables for the small stand-alone components. The full app already wires these controls, including hash navigation, auth simulation and replay. The small paper adapter below shows how to connect a host-provided display clock to a separate frontend.

~~~js
import {mountPaperTicket, rankPanel, flywheel, bindFlywheel, example15} from './index.js'

export function demo(root) {
  const ticket = root.querySelector('#ticket')
  const board = root.querySelector('#board')
  const earn = root.querySelector('#earn')
  const fills = []
  let cash = 10000
  const observedAt = Date.now()
  const market = {symbol:'BTC', mark:46000, observedAt, validUntil:observedAt+60000,
    allowed:true, cap:40, maintenance:0.0125, venueRate:0.00045, builderRate:0.001}
  const paint = () => { board.innerHTML = rankPanel(fills) }
  paint()
  const control = mountPaperTicket(ticket, {
    readMarket: () => market, readCash: () => cash,
    onPaperFill(fill) { cash -= fill.stake; fills.push(fill.value); paint() }
  })
  const model = {...example15}
  earn.innerHTML = flywheel(model)
  const release = bindFlywheel(earn, () => model)
  return {refresh:control.refresh, dispose() { control.destroy(); release() }}
}
~~~

The example price is a fixture. Reject stale, revoked and out-of-order ticks. Update the market object from a validated feed, then call refresh. Reset paper sessions explicitly. Do not count button presses as fills. The component limits builder fees to 0.1% and shows the Era 1 ceiling. Production rates, volume tiers, referral eligibility, claims and any prizes require server authority.

## Wallet safety and publishing

Use homeLeg to match Home’s gate and walletPack for copy packs. The first three eligible holdings receive $50, $25 and $25. Include inCart, room and depth for the receiving chain in whole dollars. Resolve ownership, aliases, contracts, region, fresh sell status and stock restrictions before building candidates. A second click never doubles the amount. The sizePack utility alone only apportions a pre-qualified trio. Never call it directly for a shopper offer.

~~~js
import {walletPack, indexIntel} from './index.js'
const example = ['LIT','ENA','SHIB'].map((sym,i)=>({
 id:['lighter','ethena','shiba-inu'][i],sym,chain:'ethereum',
 coin:{sale:true,on:true,pool:[1938000,3141100,2661700][i],line:15},
 room:[10477,24888,22398][i],depth:[1047700,2488800,2239800][i],inCart:0,weight:1
}))
const offer = walletPack(example)
~~~

Use source/tools/index16.mjs only to reproduce this dated packet. In production call indexIntel on approved structured items. The policy rejects prohibited language and strips Perp Token feeds. Run node d55.mjs for the compiled feed. For a new file, node d55.mjs copy.json accepts a JSON array of objects with kind, ref and text, and exits nonzero on any finding. Kinds are copy, summary, story and bill. A clean lexical check never replaces editorial approval.

## Paper service and routing

See [paper and routing API](SERVICE.md) for examples. Use weeklyBoard and weeklyPanel for completed trade counts. rankPanel displays session activity only. Never supply prize tiers to the paper list. Run node --test in this directory and rebuild the bundled example with npm install and npm run build from source/. No library is required at browser runtime.
