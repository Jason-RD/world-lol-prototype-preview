# Pass 23

Merged the interactive Pass 22 shop with the Lane 38, 41, 43, 44, 45 and 46 design changes. Added the annotated screen directory and preserved the six-file partial submission under samples/. See DECISIONS.md and TEST-REPORT.md for scope and verification.

# Lane 42 to Lane 48

The package root now holds the review files directly. It contains a design library and representative HTML. The previous application runtime, execution services, simulated ledger and provider connections are excluded.

| Page | Canonical review route | Delivery |
|---|---|---|
| all-coins | `/all` | Adapted Lane 42 initial markup with local presentation controls |
| bear | `/perp-tokens/BEAR` | Adapted Lane 42 initial markup with local presentation controls |
| cart | `/cart` | Adapted Lane 42 initial markup with local presentation controls |
| category | `/c/blue-chips` | Adapted Lane 42 initial markup with local presentation controls |
| checkout | `/checkout` | Adapted Lane 42 initial markup with local presentation controls |
| coin | `/coin/ethereum` | Adapted Lane 42 initial markup with local presentation controls |
| explore | `/perps/explore` | Adapted Lane 42 initial markup with local presentation controls |
| help | `/how` | Adapted Lane 42 initial markup with local presentation controls |
| home | `/` | Adapted Lane 42 initial markup with local presentation controls |
| ivol | `/perp-tokens/iVOL` | Adapted Lane 42 initial markup with local presentation controls |
| limit | `/perps/BTC?type=limit` | Typed React and rendered HTML |
| lol | `/lol` | Adapted Lane 42 initial markup with local presentation controls |
| markets | `/perps/markets` | Typed React and rendered HTML |
| order-and-receipt | `/orders` | Adapted Lane 42 initial markup with local presentation controls |
| perp-tokens | `/perp-tokens` | Adapted Lane 42 initial markup with local presentation controls |
| perps | `/perps/BTC` | Typed React and rendered HTML |
| positions | `/perps/BTC?tab=orders` | Typed React and rendered HTML |
| search | `/search?q=eth` | Adapted Lane 42 initial markup with local presentation controls |
| solana | `/coin/solana` | Adapted Lane 42 initial markup with local presentation controls |
| swing | `/perps/BTC?mode=swing` | Typed React and rendered HTML |
| vol | `/perp-tokens/VOL` | Adapted Lane 42 initial markup with local presentation controls |
| wallet-pack | `/wallet/solana/demo-sol-demo-whale` | Adapted Lane 42 initial markup with local presentation controls |
| your-coins | `/portfolio` | Typed React and rendered HTML |
| market-grid | `/perps` | Typed React and rendered HTML |
| partial-stop | `/perps/BTC?state=partly-filled` | Typed React and rendered HTML |
| perps-eth | `/perps/ETH` | Typed React and rendered HTML |
| perps-hype | `/perps/HYPE` | Typed React and rendered HTML |
| perps-sol | `/perps/SOL` | Typed React and rendered HTML |
| perps-xrp | `/perps/XRP` | Typed React and rendered HTML |
| perps-doge | `/perps/DOGE` | Typed React and rendered HTML |
| perps-link | `/perps/LINK` | Typed React and rendered HTML |
| perps-sui | `/perps/SUI` | Typed React and rendered HTML |
| pack-cart | `/cart?example=pack` | Typed React and rendered HTML |
| pack-checkout | `/checkout?example=pack` | Typed React and rendered HTML |
| fees | `/perp-tokens/fees` | Typed React and rendered HTML |
| not-offered-perps | `/perps?state=not-offered` | Hidden specimen only |
| not-offered-tokens | `/perp-tokens?state=not-offered` | Hidden specimen only |

The Home shelf now uses solid backgrounds under the gradient. The Portfolio view and BTC sidebar use the opening balances seen in the mixed cart. The market grid replaces the previous default desk entry point. Unconfirmed stops use a dedicated warning. The separate samples folder preserves the recorded Lane 47 example and has its own field map.
