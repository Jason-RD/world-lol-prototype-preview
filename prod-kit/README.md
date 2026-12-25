# Integration kit · ES modules

**Cross Communicator · Pass 16.** Copy this entire folder. Open [store/index.html](store/index.html) immediately for the working phone and desktop demo. Open [paper markets](store/index.html#/perps), [leaderboard](store/index.html#/perps?tab=leaders), [token intelligence](store/index.html#/coin/bitcoin) or [LOL](store/index.html#/lol). No network, keys, deposit or paid service is required.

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

See [paper and routing API](SERVICE.md) for examples. Use the separate weeklyBoard and weeklyPanel for prizes. rankPanel displays session activity only. Never supply prize tiers to the paper list. Run node --test in this directory and rebuild the bundled example with npm install and npm run build from source/. No library is required at browser runtime.
