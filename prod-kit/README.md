# Integration kit · ES modules

Use the files directly with a modern browser or Node 22+. No runtime installation. Run **node --test** here. The browser prototype still owns the large interactive flows and its file-safe module loader. These modules expose the smaller boundaries that can ship separately after the host connects them to its approved data and transaction services.

| Import | What to supply | Where it belongs |
|---|---|---|
| storefront.js | Scoped root, approved asset lookup, add callback, windowed points with maximum permitted time gap | L1 storefront. Copy micro-animations.css. Serve trusted local images under logos/. |
| profile.js | A resolver of chain plus contract to a stable asset group, validated safety facts, region and snapshot clock | Use profilePlan to gate the engine and withhold recommendations when a held contract lacks a verified group. |
| personalization-engine.js | A normalized wallet and a catalog already gated for device, region, sale and ownership | L1 and L11. The same pure module as the supplied engine. Normalize wrapped equivalents before suggesting a pack. |
| formula-engine.js and storefront-formula-v1.1.json | Filtered coin and NAV snapshots, stable IDs, wallet profile and saved order | L2 or L1. The same ranking source used by the candidate and benchmark. |
| position.js | One Ensemble instrument, window marks, amount and exposure basis | L1 calculator. A missing price yields no model. Initial exposure uses the signed target and the BTC share. |
| intel.js | One approved intelligence record or wallet snapshot, a chain and contract resolver, an ownership predicate | L15, L9 and L1. The renderer escapes text and only links to HTTPS or a local hash. Verify sources before passing them in. |
| checkout.js | Authoritative quote candidates and current cart, spendable funds and region state | L2, L3 and L1. Reject expired or inconsistent quotes. Map prompts by ID. No key handling, signing or fee calculation. |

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

## Reuse boundaries

The prototype imports position.js directly and bundles the same engine sources as this folder. Rich demo views remain in source/src. The extracted renderers and checkout adapter use smaller interfaces. They do not embed fixture pricing, the demo wallet switcher, signing logic or the offline router. The production host owns authentication, access policy, validation of signed payloads, disclosure, expiry, preference persistence, error monitoring and settlement. See the lane spec for the required contract work.
