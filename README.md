# world.lol · Round 4 · Pass 18 candidate

Extract the entire folder. Open [Phone](pages/home/phone.html) or [Desktop](pages/home/desktop.html) with the assets alongside them. For the HTTP demo run `node start-demo.mjs` from the package root using Node 24.12+ and follow the local address printed in the terminal. Keep the default Demo feed. No credentials are needed. No real funds move.

## Five paths to try

1. Tap **Demo**, select a wallet, and read the picks above Market. Swipe Popular sideways. Change wallets and check the first three cards. Perp Tokens is third and packs fourth when these products are allowed.
2. Open [ONDO](pages/home/phone.html#/coin/ondo-finance). On the phone expand **Top-Holder Pulse**, then **Holder map**. Select a rank to open its balance, use Back and select a transfer arrow for the explorer record. The written lists below the graph offer the same targets. An explorer link needs an internet connection.
3. Start on [HYPE](pages/home/desktop.html#/coin/hyperliquid). WHYPE on HyperEVM and native HYPE have separate observations. The [six-chain board](pages/home/desktop.html#/wallet/leaderboard/all) sorts sampled shares and links to their sources. Every number describes a particular snapshot.
4. Open [Perps](pages/home/phone.html#/perps) → **BTC trading desk** → **Leaderboard**. Select a trader with a position. Copying fills in a ticket. Only the separate practice order action executes it. The ticket, positions, history, trader ranking and six Ensemble instruments share the desk session. [Perp Tokens](pages/home/phone.html#/perp-tokens/VOL/) offers a direct Demo purchase and a separate store cart action.
5. For a store order pick the funded buyer and search `sol 100, eth, wif 25`. Add the list, review the route, then simulate the signatures. The practice order estimates 56.25 LOL. The store wallet pays for the cart. No desk cash is transferred.

## What the balances mean

The BTC desk keeps an independent practice account for positions, funding, liquidation and fills. The store wallet is the selected shopper’s spot and multi-chain checkout balance. Switching demo personas keeps the desk account. The legacy Markets simulator has its own quotes and reset controls. Combining the amounts would count practice collateral twice. Do not fund any of these surfaces. Buying and actual wallet connection remain closed.

## Review and engineering

- [Test report](Pass18-TEST-REPORT.md) · [Open items](Pass18-OPEN-ITEMS.md) · [Changes](CHANGES.md)
- [Pass 18 browser captures](evidence/18/shots/) · [Served Home byte and control measurements](evidence/lane6/)
- [Cross Communicator kit](prod-kit/README.md) · [Lane handoff](engineering/18-LANE-INTEGRATION-AND-DELTA-SPEC.md)
- The inherited screenshots, design dictionaries, older suites and their evidence support historical review. Pass 18 release evidence lives in `evidence/18`, `evidence/lane6`, `evidence/checks/initial-bytes.json` and `evidence/checks/timing`. Older reports do not certify this build.
- Verify shipment integrity before installing packages. Run `sha256sum --check --quiet SHA256SUMS.txt`, `python3 check.py` and `python3 evidence/verify-delivery.py` in the extracted root. The structural verdict covers the local design package. Publication and live trading require separate approval.
