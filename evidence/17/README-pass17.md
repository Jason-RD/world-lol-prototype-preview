# world.lol · Round 4 · Pass 17 candidate

**Demo only.** Extract the entire archive. Open [phone](pages/home/phone.html) or [desktop](pages/home/desktop.html) in a modern browser. Local files work without a server. Use a 390 px viewport to inspect the phone layout. Use the device theme or the footer theme control.

## New in this build

- Open [Ethereum](pages/home/desktop.html#/coin/ethereum). Expand Top-Holder Pulse and choose a rank to see the address, its share and any other observed tokens. Explore the [six-chain leaderboard](pages/home/phone.html#/wallet/leaderboard/all). Chain and contract scope matter. A wrapped asset observation never represents all native holders.
- Open [Perps](pages/home/phone.html#/perps?tab=leaders) and choose a sample setup. Review it before opening the editable BTC practice ticket. Only the explicit trade action can change the Demo account.
- Open [Memes](pages/home/phone.html#/c/memes). Switch the discovery row clock to 15m. Try the full table and sort, change to mini blocks, or move a row and reset it.
- [Merge gallery](evidence/17/index.html) · [Legacy failures](LEGACY-14.md) · [Source register](DATA-SOURCES.csv)

## Five short walks

1. On Home, swipe the Popular rail to the end. In Demo choose a different wallet. Check the first three tickers against the confirmation above Market, then open **Why?**. The wallet tag and the personalized line change without adding badges to coin cards.
2. Search ONDO. Open **Top-Holder Pulse** and follow Binance. ONDO leads that address page. Back takes you to the originating coin. [Open the multi-token wallet](pages/home/phone.html#/wallet/ethereum/0xb829e684df8e31b402a4d4aedf3bbc18a52e7589) on a fresh guest cart. The copy action should add LIT, ENA and SHIB once. Tap again to verify the total stays put.
3. Type **hedge**. Open VOL and inspect its dated NAV. Switch Home to the BTC holder and the long-term whale. Their example amounts are $6,235 and $7,640. The second uses a conservative ceiling on the recorded size. Historical NAV changes remain on the chart.
4. Open [Perps](pages/home/desktop.html#/perps). Use Markets for the configurable ticket, Quick BTC for the separate paper balance, and Leaderboard for a sample weekly distribution and session activity. Try Long, Short, then Close. The preview shows LOL units with no credit to a wallet.
5. Use the funded wallet, type **sol 100, eth, wif 25**, add the basket, inspect the transaction map and finish the simulated review. The fee estimate is 56.25 LOL. This demo never signs a transaction.

## Handoff

- [Audit decisions](CHANGES.md) · [evidence and counts](Pass17-TEST-REPORT.md) · [release gates](Pass17-OPEN-ITEMS.md)
- [Light and dark gallery](screenshots/index.html) · [all 433 detail routes](evidence/checks/catalog-pages.csv)
- [Cross Communicator kit](prod-kit/README.md) · [integration map](engineering/18-LANE-INTEGRATION-AND-DELTA-SPEC.md) · [paper API](prod-kit/SERVICE.md)
- The root data dictionaries describe the handback. The executable build takes its settings from ai-formula and the application modules. The legacy 119-state inventory records design dispositions. Its inherited descriptions describe the original requested states. Only the evidence logs establish browser coverage.
- inputs/ contains source materials for reproducibility, including superseded copy and the independent critique. Do not publish that directory. Deploy only a reviewed build of the store. Historical reports and scripts in evidence/previous are retained for traceability.

## Verify an extraction

~~~sh
sha256sum --check --quiet SHA256SUMS.txt
python3 check.py
python3 evidence/verify-delivery.py
(cd prod-kit && npm test && node d55.mjs)
~~~

Check the downloaded files before running browser tests. New captures and run logs change packaged hashes. The independent manifest check is a handback format check. It cannot authorize live trading.
