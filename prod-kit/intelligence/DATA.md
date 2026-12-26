# Data lineage and review notes

## Files and decisions

| File | Origin and treatment |
| --- | --- |
| inputs/store.json | Dec 23 store rows from Pass 15 prod-kit/source/gen/coins.json, decoded with the store column list. Only sale rows are retained. Addresses and order room use prod-kit/store/data/addr.js and rooms.js. The project top500-coins-compact.csv identifies the chain that was actually measured. |
| inputs/network.json | Pass 15 prod-kit/source/gen/market-facts.json, network cost assumptions in dollars for the offline estimate. |
| Store contract and liquidity enrichment | The Dec 23 redesign kit 05-sample-data/tokens.json and tokens-more-large-caps.json supply off-route contract IDs. The pools directory supplies the largest non-flagged pool per destination chain. A token-wide sum cannot qualify a shallow destination. |
| inputs/explorer.json | Public data by chain and contract with URL, observation date, index age and rounding. Each tuple is rank, address, balance in units, percentage of supply and optional public label. Quantities from abbreviated tables are approximate. |
| inputs/labels.json | Additional public labels keyed by network and address. Source links accompany each. Labels supplied in the main pack and table captions are retained separately. |
| inputs/token-intel-pack.json | Reduced projection of Jason’s seven-token Dec 25 capture. It retains Ethplorer holder rows, dated transfers for held assets, qualified X text, source dates and URLs. It removes the three simulated profiles, unchecked badges and old drafts. |
| inputs/stories.txt | Human-readable editorial copy keyed by catalog ID. Uses the supplied stories, Pass 15 guides, store metadata and project references. See story.reference for the project or asset page. These text briefs have not been approved for publication. |
| prod-kit/token-intel/assets | Local Pass 15 logos, wordmarks, Figtree and Bricolage Grotesque with their font licenses. The unlisted Ethereum ApeX holding uses a 32-pixel monogram. The similarly named AP3X on Base is a different instrument. |
| data/token-intel-top50.json | Pack v2. The v1 token and wallet arrays are retained. Token ID is canonical. Additional keys record source scope, timestamps, evidence links, map connections and X summary method. Story events use keyDates. |
| data/fallback-433.json | Full row views indexed by catalog ID, including the Top 50. Use adapter.storePulses for an in-process Home snapshot. |
| data/additional.json | iVOL and native HYPE. The latter is a partial sample of accounts from HyperEVMScan, which has a separate denominator from WHYPE. |
| data/source-register.csv | Flat inventory for QA with address, chain, count source, concentration source, link to the explorer sample where available and section counts. |

## What the screen can establish

- The 13 supplements are WHYPE, PONS, NIL, PNUT, KNTQ, MOW, CASHCAT, BREV, AI, XTEN, PURR, OUSD and feUSD. Approximate values carry an approximation sign. Retrieval dates are separate from the date a page was indexed. These are snapshots. They cannot establish current wallet ownership.
- Seven sale rows had a raw share above 100. The generator uses valid counts and rejects those shares. The original numbers are recorded in coverage.json.
- Count and share can have different vintages. A complete address ranking supplies its own top-ten sum. The store figure stays in source details. Gaps over ten percentage points get an inline discrepancy note. DAI, WLFI and QNT need a fresh provider reconciliation before editorial use. A bridge, treasury or burn balance can dominate the raw grade.
- The grade follows Pass 15 holder.js. Below 30% is spread out, 30% to below 50% is somewhat concentrated, and 50% or more is concentrated. Known contracts, exchanges, pools, burns and labeled entities are excluded from movement totals and the leaderboard. The map toggle removes them visually while preserving the raw denominator. Unclassified addresses can still include services.
- Lines come from the supplied transfer records or connected provider relationships. A small dot denotes a counterparty outside the ranking. Click it for a source transaction. Repeated transfers are grouped by directed pair. The provider can report clusters without direct edges. Position and color alone never establish common control.
- Ethereum address comparison ignores hex case. Solana comparison preserves case. A Solana token account can differ from its owner. The wallet service does not consolidate ownership without evidence. The native sample excludes the system account, wrapper, known exchanges and one additional address flagged by the source pack. It never computes a native top-ten figure from a noncontiguous sample.
- The store’s safety snapshot used Arbitrum or Polygon for eight assets. Those readings stay attached to the original chain. Only the six requested networks enter the leaderboard. BTC, ETH, SOL and HYPE store readings refer to their wrappers.
- The supplied 12-position wallet lists a filtered Ethereum sample. The sum of shown positions is not a net worth estimate. Profiles built from ranked addresses contain only observed assets. A single observation does not imply the wallet has no other holdings.
- X headlines date the capture in Mountain time. Individual links date the original posts. Excerpts omit tracking links and can end in an ellipsis. Topic summaries come from fixed phrases. No model credits are needed. Missing stories, posts, addresses and historical badges are hidden.

## Audit decisions

The newer Lane 3 brief overrides the old missing-data panels and the original Pass 15 restriction against promoting a lower-ranked eligible asset. The pack keeps the ten-times room check and adds the requested $100,000 destination-pool floor. The preview additionally respects the store exclusion reason. This drops CAP and SENT for depth and ONDO for its contract flag. The token stays first in the wallet display. The selected trio is independent of navigation order.

The data provider schema references are [Bubblemaps token maps](https://docs.bubblemaps.io/data/api/tokens/map) and [X recent search](https://docs.x.com/x-api/posts/search-posts-recent). The release did not request paid maps. The bundled graphs are generated from the evidence listed above.
