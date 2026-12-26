# world.lol • World Manager samples v3 • Lane 47

Extract the six files together. Open `perps.html` directly. Its opening view is the recorded market grid. Select BTC for the chart or open `perps.html#/perps/BTC`. The file works offline. No sign-in, balances from a service or trading connections are used.

| Sample | How to review |
|---|---|
| `PerpsDesk.tsx` | Default React export with typed `PerpsDeskProps`. Next.js 16.5.3, React 19.3.1, strict TypeScript 5.9.3, lucide-react 1.96.0. Example props are in `script#demo-snapshot` in the HTML. Supply the decoded value as `snapshot` and the page path as `initialPath`. Optional `onNavigate` receives paths only. |
| `perps.html` | The complete main element precedes all scripts. The grid and the first chart are in the initial markup. Hydration adds view switching, search, sorting, study controls and candle replay. |
| `perps-390.png` and `perps-1440.png` | Full-page Chromium captures with JavaScript off and device scale 1. The 390 × 844 viewport yields 390 × 1244. Desktop is 1440 × 900. |
| `field-map.json` | Match each `data-field` or chart `data-series` to `fields[]`. Each entry has a source, formula, worked example and selector. `coverage` holds the two opening views. `coverage_by_view` adds the chart, stop, fees, pack and other states. |

## Review path

- `/perps` starts with eight tiles. `/perps/BTC` opens the advanced view. Choose a symbol from the volume-sorted dropdown. Market selection only changes the preview. The leverage control starts at 5×, uses each recorded market ceiling and defaults to isolated margin.
- BTC shows a partly filled example. **Your stop is not active yet** opens more detail through **Details**. The filled portion has no active protection.
- **Home** shows the six Perp Token card backgrounds. Open any card and compare buy and sell. The 0.25% shop fee earns 2× LOL. Ensemble’s 0.10% deposit and 0.30% withdrawal fees are separate.
- **Shop** fills the last Solana slot with the highest eligible daily volume spike. The preview and cart share the same $100.25 total. The displayed $4,140.00 balance is a single read-only demo prop.
- `geoBlockEnabled` defaults to false. No region is screened. To inspect either hidden design state in a component test, set both `geoBlockEnabled` and `notOffered` to true on `/perps` or `/perp-tokens`. Spot remains available.

Local tests covered 34 UI states and four viewport sizes in both themes. World Manager’s own `design-check.mjs --part` certification remains pending because the script was unavailable.
