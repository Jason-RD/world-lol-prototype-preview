# Holder evidence and boundaries

## Asset identity

The Top 50 follows the supplied Lane 3 volume list in data/token-intel-top50.json. It is a fixed cohort. The input ZIP hash and relevant file hashes are in data/lane3.json. data/catalog.json records the measured instrument, chain, contract or mint, original rank and two independent scope flags.

For the Pass 16 integration we used the chain offsets from prod-kit/source/gen/coins.json paired with prod-kit/store/data/addr.js. data/pass16.json contains a minimal projection of those files and their source digests. The adapter requires a single match on identity, network and address. EVM addresses compare in lowercase. Solana addresses retain case. The address takes priority over a familiar ticker. For example, PNUT in this store is on Robinhood Chain, KNTQ is on Base and OUSD is OpenUSD at the Ethereum contract in the register.

BTC, ETH, SOL and HYPE in the Top 50 measure WBTC, WETH, WSOL and WHYPE respectively. These distributions apply only to the measured contracts. Native HYPE has its own HypurrScan balance list without transfer lines. Lane 3's ARB snapshot measures Arbitrum while Pass 16 uses Ethereum. Only the latter is joined to the store. Arbitrum remains browsable as a map outside the six store boards.

## How to read a balance

- Ranked lists were retrieved from 21:19:39 to 21:46:11 UTC on 25 December 2026. The registers include separate retrieval times for secondary sources. These times describe API responses. Providers can cache observations and use different block heights. Total holder counts are provider counts, never extrapolations from a sample.
- The screen shows the top 10 or 30 published balances. Each row represents an address. Custodial wallets, pools, contracts and burn balances can appear. A token account or address does not identify a unique shopper. Solana owner rows retain the provider's token account references when present.
- Top-ten share uses the first ten balances divided by the supplied total, multiplied by 100. The indexer uses integer arithmetic for decimal strings. For 35 markets without a directly comparable denominator, the sum of provider-rounded shares is marked approximate. United Stables is limited to ten visible ranks because rounded shares over the wider sample summed above 100. The WSOL provider returned no usable supply, so we withhold concentration and keep the mint-specific rank. All 13 recovered records have a supply denominator.
- Public holder metadata comes from [GoPlus](https://api.gopluslabs.io), [Ethplorer](https://ethplorer.io/), [Binplorer](https://binplorer.com/) and [HypurrScan](https://trace.hypurrscan.io/docs/). The exact GET URLs are in the registers and the HypurrScan POST bodies are in public/snapshot.json under sources. GoPlus supplies balances and counts on several chains or just counts for ranked lists from other providers. Ethplorer and Binplorer provide ranked balances and token history, with getTokenInfo used for NIL, BREV, OUSD and XTEN. HypurrScan supplies the HyperEVM lists.
- The release contains selected response fields for replay. Some provider packets retain hashes from the original captures before projection. SHA256SUMS.txt is the integrity record for the delivered files. Public RPC endpoints and request construction are in src/providers.mjs. The freekey value is the public development identifier. Preserve the Ethplorer attribution. No paid endpoint is required.

## How to audit a line

Find the asset in data/edge-register.csv. Match the network, contract, from, to and transaction to the explorer. Check the indexed transfer log or parsed instruction rather than the transaction initiator. A blank log index or time means the source supplied a different locator. Ethereum and BNB history observations may use a timestamp without a block. A Solana block value is a slot. The 11 inherited Lane 3 transfer amounts are marked approximate. Their direction and transaction references are retained in data/lane3.json.

The renderer displays one representative transfer per directed pair, choosing the largest observed amount within the sample. It includes up to four off-list counterparties per map, prioritizing senders with multiple ranked recipients. It removes self-transfers, zero and dead endpoints, reverted Solana transactions, removed logs and observations without a transaction identifier. The indexer checks the EVM contract, topic and addresses or the Solana program, mint and token account owners. Supply, wallet size, matching positions, similar timestamps and screen proximity never create lines.

| Classification | Rule | Whole archive |
|---|---|---:|
| direct | Both endpoints are in the ranked list | 33 |
| shared | An outside sender transferred the asset to at least two different ranked recipients. Each arrow runs from the observed sender to an actual recipient | 44 |
| external | Other observed transfers involving a single ranked endpoint | 230 |

Within the Top 50, 14 maps contain direct transfers and eight have a shared sender. WBTC, WETH, USD1 and PYUSD are in both groups, leaving 18 distinct maps. The remaining 32 have outside transfers only. No map claims coordinated activity or common control. Later refreshes can show fewer links as the sampled history changes.

## Whale boards and preview packs

The combined board keeps the largest observable supply share per address on each chain. The coin filter uses that asset's ranking. Publicly labelled addresses, detected contracts, system and burn accounts, locked balances and identified program accounts are excluded where detected. Examples and explorer links are in data/labels.json, including [Bybit Wallet 92](https://etherscan.io/address/0xb829e684df8e31b402a4d4aedf3bbc18a52e7589), which is excluded from copying. Absence of a label cannot establish private ownership. Rank descriptions such as “AAVE holder #4” are display names, not verified identities.

Wallet pages open on the selected coin. We merge the sampled portfolio and ranked positions by chain and contract, keeping historical weights separate from newer displayed balances. The AAVE example uses an Ethplorer portfolio excerpt and a separate balance check for AAVE, LINK and ENA. CRV comes from the portfolio excerpt. Three other Ethereum wallets were checked against nine token contracts at block 26,710,105. The evidence/portfolio files contain the RPC extracts. These checks cover selected assets and do not establish complete portfolios.

**Demo defaults.** For each unexcluded sampled portfolio, order by observed dollar value. Skip positions below $1,000, spam or airdrop flags, blocked routes, excluded store categories, duplicates and unmatched contracts. Require a single identified destination pool with at least $100,000 of depth and at least ten times the proposed allocation in available room. If a leg fails, consider the next eligible holding. Hide the pack unless three pass. Budgets are $25, $50 and $100, with a $5 minimum per leg. The allocation follows sampled weights in whole dollars. The selected coin never receives a forced allocation.

The preview uses these weights instead of the fixed split in Pass 16. The host adapter can add its own homeLeg and cart checks. Lane 3 pool values and store filters are dated 23 December. The three block-based samples use store prices from that date. The fourth uses timestamped Ethplorer rates. All values are illustrative historical inputs. The client cannot quote, sign or buy.

