# world.lol · Lane 3

Token intelligence, holder maps, the six-network Whale Leaderboard and wallet shopping. Prepared for Cross Communicator on December 25, 2026. This is a stand-alone implementation for integration. No change was made to the deployed store.

## Open the build

Use Node 24.12 or newer. From the extracted ZIP root, run the following command.

```sh
npm start
```

Open [the ONDO page](http://127.0.0.1:4173/#/token/ondo-finance). The application has no runtime npm dependencies. The preview uses the included files and a local cart. It does not contact a wallet or execute a swap.

- Open [the multi-token wallet](http://127.0.0.1:4173/#/wallet/ethereum/0xb829e684df8e31b402a4d4aedf3bbc18a52e7589?context=ondo-finance) or select ONDO holder 8. The source asset leads the list. Expand the grid to see all 12 known positions.
- Try $25, $50 and $100. The preview gives a total with fees and estimated signatures before the tap. At $50 the supplied snapshot produces LIT $26, ZRO $12 and ENA $12, with $0.13 in fees and $0.21 in network costs. Four signatures assume three separate Ethereum swaps plus one permit. The quote changes with actual funding and batching.
- Open [all tokens](http://127.0.0.1:4173/#/tokens) for the Top 50, mapped assets or full inventory. The search field accepts symbols, asset names, contract addresses and indexed holder addresses.
- Open [the leaderboard](http://127.0.0.1:4173/#/whales). Each entry ranks one observed position by supply share. Multiple rows can represent one address. A wallet page merges known positions within a chain. The data does not identify natural persons.

## Coverage at handoff

| Measure | Included |
| --- | --- |
| Top 50 | 50 written profiles and 50 populated pulses, ranked by Dec 23 all-market 24-hour volume within the 433 sale rows |
| Store population | 420 have a usable count or share in the store. Public explorer readings fill the 13 gaps |
| Address maps | 19 of the Top 50, plus WIF, PONS, OpenUSD and a separate native HYPE sample |
| Wallet coverage | 249 address observations, 227 distinct chain and address routes, six supplied Ethereum portfolios |
| Transfer evidence | 40 observed transfers on ONDO and ENA. Other maps display ranked addresses without inferred links |
| Leaderboard | 173 address-token positions after known exclusions across six chains |
| X | 13 selected posts or excerpts from the 33 supplied captures. Five Top 50 feeds plus WIF and iVOL |
| Extras | WIF is already among the 433. iVOL and native HYPE are separate views. The Hyperliquid store entry measures wrapped HYPE |

The store has 732 catalog records. The requested 433 match the sale flag. The narrower 281-entry merchandising filter would have removed ONDO. No missing holder list has been synthesized from an aggregate. The grade describes raw top-ten share. It does not certify safety. Explorer tables are captures from pages of different ages. Sources and discrepancies are recorded in [the source register](data/source-register.csv), [coverage report](data/coverage.json) and [data notes](DATA.md).

## Rebuild and test

```sh
npm ci
npx playwright install chromium
npm test
```

The suite generates the datasets, type-checks the service, scans copy and the summarizer syntax tree, runs Node tests, then launches Playwright against a temporary local port. Set CHROMIUM_PATH to use an installed browser. Screenshots are written to evidence on a new run. Evidence from the release run is in [the test log](evidence/test-run.txt) and [browser assertions](evidence/acceptance.json).

To replay with the original seven-token file, supply its path as the argument to `node prod-kit/token-intel/generate.ts`. Without an argument the generator uses a reduced, replayable projection. The full input includes simulated accounts and legacy claims. They are omitted from this distribution.

Verify the release immediately after extracting, before running tests that replace evidence.

```sh
shasum -a 256 -c SHA256SUMS.txt
```

See [the integration guide](prod-kit/token-intel/INTEGRATION.md) for the host cart, live sources, scheduler, source limitations and release gates.
