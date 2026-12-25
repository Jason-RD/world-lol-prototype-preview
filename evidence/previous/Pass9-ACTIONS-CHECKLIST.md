# Pass 9 browser evidence

The first regression sweep found two tests using the retired Learn more link and the visible LOL label. The updated tests use the chart link and the accessible plus description. Both groups passed 26 assertions on replay. The table uses the latest result for each group. Logs and the group index are in evidence/checks.

| Group and viewport | Test | Behavior | Result |
|---|---|---|---|
| approve-1440 | P1 | One-time approval: the helper key, then the fee limit with the main wallet | Passed |
| approve-1440 | P2 | Both permissions can be taken back | Passed |
| approve-1440 | approve errors | No script error in this part | Passed |
| approve-390 | P1 | One-time approval: the helper key, then the fee limit with the main wallet | Passed |
| approve-390 | P2 | Both permissions can be taken back | Passed |
| approve-390 | approve errors | No script error in this part | Passed |
| cart-1440 | E1 | Allocation bar, Split evenly | Passed |
| cart-1440 | E2 | Edit an amount, typed or with plus and minus | Passed |
| cart-1440 | E3 | Remove, and Undo for six seconds | Passed |
| cart-1440 | E4 | Destination network and address for each coin, Ethereum too | Passed |
| cart-1440 | E5 | $5 minimum for each coin | Passed |
| cart-1440 | E7 | Empty the cart, and Undo | Passed |
| cart-1440 | E6 | 20 coins at most in one order | Passed |
| cart-1440 | cart errors | No script error in this part | Passed |
| cart-390 | E1 | Allocation bar, Split evenly | Passed |
| cart-390 | E2 | Edit an amount, typed or with plus and minus | Passed |
| cart-390 | E3 | Remove, and Undo for six seconds | Passed |
| cart-390 | E4 | Destination network and address for each coin, Ethereum too | Passed |
| cart-390 | E5 | $5 minimum for each coin | Passed |
| cart-390 | E7 | Empty the cart, and Undo | Passed |
| cart-390 | E6 | 20 coins at most in one order | Passed |
| cart-390 | cart errors | No script error in this part | Passed |
| categories-1440 | B-blue-chips | Category blue-chips | Passed |
| categories-1440 | B-layer-1 | Category layer-1 | Passed |
| categories-1440 | B-memes | Category memes | Passed |
| categories-1440 | B-ai | Category ai | Passed |
| categories-1440 | B-defi | Category defi | Passed |
| categories-1440 | B-rwa | Category rwa | Passed |
| categories-1440 | B-stocks | Category stocks | Passed |
| categories-1440 | B-gaming | Category gaming | Passed |
| categories-1440 | B-solana | Category solana | Passed |
| categories-1440 | B-base | Category base | Passed |
| categories-1440 | B-stablecoins | Category stablecoins | Passed |
| categories-1440 | B-infrastructure | Category infrastructure | Passed |
| categories-1440 | B-ethereum | Category ethereum | Passed |
| categories-1440 | B-bnb | Category bnb | Passed |
| categories-1440 | B-hyperevm | Category hyperevm | Passed |
| categories-1440 | B-robinhood | Category robinhood | Passed |
| categories-1440 | categories errors | No script error in this part | Passed |
| categories-390 | B-blue-chips | Category blue-chips | Passed |
| categories-390 | B-layer-1 | Category layer-1 | Passed |
| categories-390 | B-memes | Category memes | Passed |
| categories-390 | B-ai | Category ai | Passed |
| categories-390 | B-defi | Category defi | Passed |
| categories-390 | B-rwa | Category rwa | Passed |
| categories-390 | B-stocks | Category stocks | Passed |
| categories-390 | B-gaming | Category gaming | Passed |
| categories-390 | B-solana | Category solana | Passed |
| categories-390 | B-base | Category base | Passed |
| categories-390 | B-stablecoins | Category stablecoins | Passed |
| categories-390 | B-infrastructure | Category infrastructure | Passed |
| categories-390 | B-ethereum | Category ethereum | Passed |
| categories-390 | B-bnb | Category bnb | Passed |
| categories-390 | B-hyperevm | Category hyperevm | Passed |
| categories-390 | B-robinhood | Category robinhood | Passed |
| categories-390 | categories errors | No script error in this part | Passed |
| checkout-1440 | F1 | Funding choice, one balance or several | Passed |
| checkout-1440 | F2 | Receiving wallets | Passed |
| checkout-1440 | F3 | The quote before signing: route over chains and exchanges, every fee, and the least that arrives | Passed |
| checkout-1440 | F4 | Slippage: the most you accept, and what it does to the least that arrives | Passed |
| checkout-1440 | F5 | Signatures, simulated and labeled Demo | Passed |
| checkout-1440 | F6 | Settlement progress, leg by leg | Passed |
| checkout-1440 | F7 | The receipt adds up: what arrived, the fees and the LOL | Passed |
| checkout-1440 | F8 | Order history | Passed |
| checkout-1440 | checkout errors | No script error in this part | Passed |
| checkout-390 | F1 | Funding choice, one balance or several | Passed |
| checkout-390 | F2 | Receiving wallets | Passed |
| checkout-390 | F3 | The quote before signing: route over chains and exchanges, every fee, and the least that arrives | Passed |
| checkout-390 | F4 | Slippage: the most you accept, and what it does to the least that arrives | Passed |
| checkout-390 | F5 | Signatures, simulated and labeled Demo | Passed |
| checkout-390 | F6 | Settlement progress, leg by leg | Passed |
| checkout-390 | F7 | The receipt adds up: what arrived, the fees and the LOL | Passed |
| checkout-390 | F8 | Order history | Passed |
| checkout-390 | checkout errors | No script error in this part | Passed |
| coin-1440 | D1 | Network choice | Passed |
| coin-1440 | D2 | Amounts, preset and your own | Passed |
| coin-1440 | D2b | The estimate comes from the quote, never from dollars divided by the price | Passed |
| coin-1440 | D3 | Price history 24H, 7D, 30D, 1Y and candles | Passed |
| coin-1440 | D4 | Whales tab: long and short dollars of all whales and of the winners, with source and time | Passed |
| coin-1440 | D5 | Link to the perp | Passed |
| coin-1440 | D6 | Add to cart, and Learn more on a tile | Passed |
| coin-1440 | D7 | No Whales tab where Hyperliquid has no such market | Passed |
| coin-1440 | coin errors | No script error in this part | Passed |
| coin-390 | D1 | Network choice | Passed |
| coin-390 | D2 | Amounts, preset and your own | Passed |
| coin-390 | D2b | The estimate comes from the quote, never from dollars divided by the price | Passed |
| coin-390 | D3 | Price history 24H, 7D, 30D, 1Y and candles | Passed |
| coin-390 | D4 | Whales tab: long and short dollars of all whales and of the winners, with source and time | Passed |
| coin-390 | D5 | Link to the perp | Passed |
| coin-390 | D6 | Add to cart, and Learn more on a tile | Passed |
| coin-390 | D7 | No Whales tab where Hyperliquid has no such market | Passed |
| coin-390 | coin errors | No script error in this part | Passed |
| fund-1440 | O1 | Pay from Ethereum, Arbitrum, Base, Optimism, BNB Chain, Robinhood Chain, HyperEVM or Solana | Passed |
| fund-1440 | O2 | Says whether money lands in the Hyperliquid account or on HyperEVM | Passed |
| fund-1440 | O3 | Any coin to USDC in the Hyperliquid account, with route, cost and time | Passed |
| fund-1440 | O-chain | Recovery: wrong network | Passed |
| fund-1440 | O-gas | Recovery: not enough gas | Passed |
| fund-1440 | O-old | Recovery: the quote ran out | Passed |
| fund-1440 | O-slow | Recovery: the bridge is slow | Passed |
| fund-1440 | O-part | Recovery: only a part arrives | Passed |
| fund-1440 | fund errors | No script error in this part | Passed |
| fund-390 | O1 | Pay from Ethereum, Arbitrum, Base, Optimism, BNB Chain, Robinhood Chain, HyperEVM or Solana | Passed |
| fund-390 | O2 | Says whether money lands in the Hyperliquid account or on HyperEVM | Passed |
| fund-390 | O3 | Any coin to USDC in the Hyperliquid account, with route, cost and time | Passed |
| fund-390 | O-chain | Recovery: wrong network | Passed |
| fund-390 | O-gas | Recovery: not enough gas | Passed |
| fund-390 | O-old | Recovery: the quote ran out | Passed |
| fund-390 | O-slow | Recovery: the bridge is slow | Passed |
| fund-390 | O-part | Recovery: only a part arrives | Passed |
| fund-390 | fund errors | No script error in this part | Passed |
| hands-1440 | Z1 | The chart of a coin | Passed |
| hands-1440 | Z2 | The chart of a perp market | Passed |
| hands-1440 | Z3 | The keys of the trade screen: U, D, 1 to 5, Enter, F, Esc | Passed |
| hands-1440 | Z5 | Drag the Win and the Stop line | Passed |
| hands-1440 | Z7 | The slash key opens the search, arrows and Enter choose, Esc closes | Passed |
| hands-1440 | Z8 | The slider of Sell | Passed |
| hands-1440 | Z9 | The Back button of the browser | Passed |
| hands-1440 | Z10 | Load the page again | Passed |
| hands-1440 | Z11 | The device switches to dark, and back | Passed |
| hands-1440 | Z12 | Close a window without its X | Passed |
| hands-1440 | Z13 | Move a row sideways | Passed |
| hands-1440 | hands errors | No script error in this part | Passed |
| hands-390 | Z1 | The chart of a coin | Passed |
| hands-390 | Z2 | The chart of a perp market | Passed |
| hands-390 | Z4 | Slide to confirm | Passed |
| hands-390 | Z5 | Drag the Win and the Stop line | Passed |
| hands-390 | Z8 | The slider of Sell | Passed |
| hands-390 | Z9 | The Back button of the browser | Passed |
| hands-390 | Z10 | Load the page again | Passed |
| hands-390 | Z11 | The device switches to dark, and back | Passed |
| hands-390 | Z12 | Close a window without its X | Passed |
| hands-390 | Z13 | Move a row sideways | Passed |
| hands-390 | hands errors | No script error in this part | Passed |
| home-1440 | A1 | Row timeframe switches 24H, 7D, 30D, 1Y | Passed |
| home-1440 | A2 | Filters inside a row | Passed |
| home-1440 | A3 | Customize: 25 rows, show and hide | Passed |
| home-1440 | A3b | Each of the 25 rows has something in it | Passed |
| home-1440 | A4 | Drag to reorder the rows | Passed |
| home-1440 | A4b | Reorder without dragging | Passed |
| home-1440 | A5 | Interest lens | Passed |
| home-1440 | A6 | Momentum bubble wall | Passed |
| home-1440 | A7 | Keep shopping | Passed |
| home-1440 | A8 | Try a $100 cart | Passed |
| home-1440 | A9 | Typed list: sol 100, eth, wif 25 | Passed |
| home-1440 | A10 | Quick view on hover | Passed |
| home-1440 | A11 | A tile offers Add to cart and Learn more, Compare is gone | Passed |
| home-1440 | home errors | No script error in this part | Passed |
| home-390 | A1 | Row timeframe switches 24H, 7D, 30D, 1Y | Passed |
| home-390 | A2 | Filters inside a row | Passed |
| home-390 | A3 | Customize: 25 rows, show and hide | Passed |
| home-390 | A3b | Each of the 25 rows has something in it | Passed |
| home-390 | A4 | Drag to reorder the rows | Passed |
| home-390 | A4b | Reorder without dragging | Passed |
| home-390 | A5 | Interest lens | Passed |
| home-390 | A6 | Momentum bubble wall | Passed |
| home-390 | A7 | Keep shopping | Passed |
| home-390 | A8 | Try a $100 cart | Passed |
| home-390 | A9 | Typed list: sol 100, eth, wif 25 | Passed |
| home-390 | A10 | Quick view | Passed |
| home-390 | A11 | A tile offers Add to cart and Learn more, Compare is gone | Passed |
| home-390 | home errors | No script error in this part | Passed |
| lol-1440 | J1 | LOL calculator: 1 LOL for each cent of our fee | Passed |
| lol-1440 | J2 | Collect the LOL | Passed |
| lol-1440 | J3 | The LOL of an order appears in the plus description, the coin page, the cart and the checkout | Passed |
| lol-1440 | lol errors | No script error in this part | Passed |
| lol-390 | J1 | LOL calculator: 1 LOL for each cent of our fee | Passed |
| lol-390 | J2 | Collect the LOL | Passed |
| lol-390 | J3 | The LOL of an order appears in the plus description, the coin page, the cart and the checkout | Passed |
| lol-390 | lol errors | No script error in this part | Passed |
| people-1440 | K1 | New visitor: connect a wallet | Passed |
| people-1440 | K-buyer | Demo wallet: Funded buyer | Passed |
| people-1440 | K-holder | Demo wallet: Active holder | Passed |
| people-1440 | K-trouble | Demo wallet: Recovery lab | Passed |
| people-1440 | K2 | A list of scenes for all four wallets | Passed |
| people-1440 | people errors | No script error in this part | Passed |
| people-390 | K1 | New visitor: connect a wallet | Passed |
| people-390 | K-buyer | Demo wallet: Funded buyer | Passed |
| people-390 | K-holder | Demo wallet: Active holder | Passed |
| people-390 | K-trouble | Demo wallet: Recovery lab | Passed |
| people-390 | K2 | A list of scenes for all four wallets | Passed |
| people-390 | people errors | No script error in this part | Passed |
| perps-1440 | N1 | Start page: sectors, search, order, all markets | Passed |
| perps-1440 | N2 | Practice account with $10,000, on at once | Passed |
| perps-1440 | N3 | 5m, 15m, 1h, 4h and 1D | Passed |
| perps-1440 | N4 | Long with 10x, Win and Stop, one click | Passed |
| perps-1440 | N5 | Close a part, flip, close, each with its result | Passed |
| perps-1440 | N6 | Limit order, and cancel | Passed |
| perps-1440 | N7 | Stale prices: nothing opens | Passed |
| perps-1440 | N8 | HeyZibi panel beside the market, with day traders and swing traders | Passed |
| perps-1440 | N10 | Full-screen chart, from the godcandle demo | Passed |
| perps-1440 | N11 | Draw tools: a price level and a trend line of your own | Passed |
| perps-1440 | N12 | Short market names in the address | Passed |
| perps-1440 | N9 | Boosted LOL for perp traders: levels shown, boost not set | Passed |
| perps-1440 | perps errors | No script error in this part | Passed |
| perps-390 | N1 | Start page: sectors, search, order, all markets | Passed |
| perps-390 | N2 | Practice account with $10,000, on at once | Passed |
| perps-390 | N3 | 5m, 15m, 1h, 4h and 1D | Passed |
| perps-390 | N4 | Long with 10x, Win and Stop, slide to confirm | Passed |
| perps-390 | N5 | Close a part, flip, close, each with its result | Passed |
| perps-390 | N6 | Limit order, and cancel | Passed |
| perps-390 | N7 | Stale prices: nothing opens | Passed |
| perps-390 | N8 | HeyZibi panel beside the market, with day traders and swing traders | Passed |
| perps-390 | N10 | Full-screen chart, from the godcandle demo | Passed |
| perps-390 | N11 | Draw tools: a price level and a trend line of your own | Passed |
| perps-390 | N12 | Short market names in the address | Passed |
| perps-390 | N9 | Boosted LOL for perp traders: levels shown, boost not set | Passed |
| perps-390 | perps errors | No script error in this part | Passed |
| portfolio-1440 | H1 | Portfolio value, allocations and assets | Passed |
| portfolio-1440 | H2 | Sell 25%, 50%, all, through to the receipt | Passed |
| portfolio-1440 | H3 | Swap, through to the receipt | Passed |
| portfolio-1440 | H4 | Rebalance to equal value, through to the receipt | Passed |
| portfolio-1440 | H5 | Sell parts of several coins in one go | Passed |
| portfolio-1440 | portfolio errors | No script error in this part | Passed |
| portfolio-390 | H1 | Portfolio value, allocations and assets | Passed |
| portfolio-390 | H2 | Sell 25%, 50%, all, through to the receipt | Passed |
| portfolio-390 | H3 | Swap, through to the receipt | Passed |
| portfolio-390 | H4 | Rebalance to equal value, through to the receipt | Passed |
| portfolio-390 | H5 | Sell parts of several coins in one go | Passed |
| portfolio-390 | portfolio errors | No script error in this part | Passed |
| recovery-1440 | G1 | One coin fails: Try again | Passed |
| recovery-1440 | G2 | One coin fails: take the refund | Passed |
| recovery-1440 | G3 | You say no in the wallet | Passed |
| recovery-1440 | G-poor | Recovery: Too little money | Passed |
| recovery-1440 | G-gas | Recovery: No gas on that chain | Passed |
| recovery-1440 | G-evm | Recovery: No Solana address | Passed |
| recovery-1440 | G-empty | Recovery: An empty wallet | Passed |
| recovery-1440 | G-thin | Recovery: A large order in a thin pool | Passed |
| recovery-1440 | recovery errors | No script error in this part | Passed |
| recovery-390 | G1 | One coin fails: Try again | Passed |
| recovery-390 | G2 | One coin fails: take the refund | Passed |
| recovery-390 | G3 | You say no in the wallet | Passed |
| recovery-390 | G-poor | Recovery: Too little money | Passed |
| recovery-390 | G-gas | Recovery: No gas on that chain | Passed |
| recovery-390 | G-evm | Recovery: No Solana address | Passed |
| recovery-390 | G-empty | Recovery: An empty wallet | Passed |
| recovery-390 | G-thin | Recovery: A large order in a thin pool | Passed |
| recovery-390 | recovery errors | No script error in this part | Passed |
| safety-1440 | L1 | Unchecked can be added, confirmed red cannot | Passed |
| safety-1440 | L2 | Unread sell check blocks the signature until retry passes | Passed |
| safety-1440 | L3 | No warning chips on blue chips | Passed |
| safety-1440 | L4 | No builder talk anywhere | Passed |
| safety-1440 | L5 | Tokenized stocks are view only, until counsel answers | Passed |
| safety-1440 | L6 | No “A blue chip not in your cart” | Passed |
| safety-1440 | L7 | 1% on memes, 0.25% on other coins | Passed |
| safety-1440 | safety errors | No script error in this part | Passed |
| safety-390 | L1 | Unchecked can be added, confirmed red cannot | Passed |
| safety-390 | L2 | Unread sell check blocks the signature until retry passes | Passed |
| safety-390 | L3 | No warning chips on blue chips | Passed |
| safety-390 | L4 | No builder talk anywhere | Passed |
| safety-390 | L5 | Tokenized stocks are view only, until counsel answers | Passed |
| safety-390 | L6 | No “A blue chip not in your cart” | Passed |
| safety-390 | L7 | 1% on memes, 0.25% on other coins | Passed |
| safety-390 | safety errors | No script error in this part | Passed |
| search-1440 | C-eth | eth finds ETH first, not Tether | Passed |
| search-1440 | C-xrp | xrp finds XRP | Passed |
| search-1440 | C-0x6982 | An address finds its coin | Passed |
| search-1440 | C-pepe | No listing twice | Passed |
| search-1440 | C-enter | Enter after a search | Passed |
| search-1440 | search errors | No script error in this part | Passed |
| search-390 | C-eth | eth finds ETH first, not Tether | Passed |
| search-390 | C-xrp | xrp finds XRP | Passed |
| search-390 | C-0x6982 | An address finds its coin | Passed |
| search-390 | C-pepe | No listing twice | Passed |
| search-390 | C-enter | Enter after a search | Passed |
| search-390 | search errors | No script error in this part | Passed |
| slow-1440 | I1 | Turtle: 2, 4 or 8 slices, 5, 15, 30 or 60 minutes apart | Passed |
| slow-1440 | I2 | Turtle order: a receipt for each slice, pause, cancel with the rest back | Passed |
| slow-1440 | I3 | Fox: sell-back cap of 10, 20 or 35%, price cap, slice receipts | Passed |
| slow-1440 | slow errors | No script error in this part | Passed |
| slow-390 | I1 | Turtle: 2, 4 or 8 slices, 5, 15, 30 or 60 minutes apart | Passed |
| slow-390 | I2 | Turtle order: a receipt for each slice, pause, cancel with the rest back | Passed |
| slow-390 | I3 | Fox: sell-back cap of 10, 20 or 35%, price cap, slice receipts | Passed |
| slow-390 | slow errors | No script error in this part | Passed |
| tokens-1440 | Q1 | BULL, iBULL, BEAR, iBEAR, VOL, iVOL, eaccHYPE, SPACEANT, iSPACEANT, and a chooser | Passed |
| tokens-1440 | Q2 | Exposure, vault fees, $10 minimum and the wipe-out risk on all nine pages | Passed |
| tokens-1440 | Q3 | Buy a Perp Token in one click, through the vault | Passed |
| tokens-1440 | Q4 | Add a Perp Token to the cart beside coins | Passed |
| tokens-1440 | Q5 | Sell a Perp Token: the vault takes it back | Passed |
| tokens-1440 | tokens errors | No script error in this part | Passed |
| tokens-390 | Q1 | BULL, iBULL, BEAR, iBEAR, VOL, iVOL, eaccHYPE, SPACEANT, iSPACEANT, and a chooser | Passed |
| tokens-390 | Q2 | Exposure, vault fees, $10 minimum and the wipe-out risk on all nine pages | Passed |
| tokens-390 | Q3 | Buy a Perp Token in one click, through the vault | Passed |
| tokens-390 | Q4 | Add a Perp Token to the cart beside coins | Passed |
| tokens-390 | Q5 | Sell a Perp Token: the vault takes it back | Passed |
| tokens-390 | tokens errors | No script error in this part | Passed |
| whales-1440 | M1 | Home: What whales are doing, by dollars, with time and source | Passed |
| whales-1440 | M2 | Winners by trader type, all nine baskets | Passed |
| whales-1440 | M3 | Categories: a whale summary in the overview and no lean chips | Passed |
| whales-1440 | M4 | Whales page: every market, nine baskets, and one wallet with its card | Passed |
| whales-1440 | whales errors | No script error in this part | Passed |
| whales-390 | M1 | Home: What whales are doing, by dollars, with time and source | Passed |
| whales-390 | M2 | Winners by trader type, all nine baskets | Passed |
| whales-390 | M3 | Categories: a whale summary in the overview and no lean chips | Passed |
| whales-390 | M4 | Whales page: every market, nine baskets, and one wallet with its card | Passed |
| whales-390 | whales errors | No script error in this part | Passed |

## Touch input and presets

- 360 × 780 light passed. Peek 22 px, swipe distance 454 px.
- 360 × 780 dark passed. Peek 22 px, swipe distance 411 px.
- 375 × 812 light passed. Peek 32 px, swipe distance 452 px.
- 375 × 812 dark passed. Peek 32 px, swipe distance 452 px.
- 390 × 844 light passed. Peek 32 px, swipe distance 470 px.
- 390 × 844 dark passed. Peek 32 px, swipe distance 472 px.
- 393 × 852 light passed. Peek 32 px, swipe distance 475 px.
- 393 × 852 dark passed. Peek 32 px, swipe distance 475 px.
- 414 × 896 light passed. Peek 32 px, swipe distance 523 px.
- 414 × 896 dark passed. Peek 32 px, swipe distance 505 px.

## 390 px in light mode

- Passed · Initial Home · five ranked cards
- Passed · Cold tiles omit history
- Passed · Shopper copy without override
- Passed · First visible tile matches score leader
- Passed · Home third-card cue and add buttons
- Passed · Home can reach the fifth full tile
- Passed · Health · initial Home
- Passed · eth first
- Passed · Unblocked header after Escape
- Passed · xrp first
- Passed · Unblocked header after erase
- Passed · eth first
- Passed · Unblocked header after clear
- Passed · Catalogue and page counts
- Passed · Search retains all SpaceX wrappers
- Passed · Returning visitor · BTC in tiles after reload
- Passed · Previously seen BTC persists in table
- Passed · Add toast present before routing
- Passed · Live buyer total and fractional rebate
- Passed · Entry cleared add toast
- Passed · Sticky button & scroll padding
- Passed · Health · Checkout
- Passed · All disclosures clear fixed chrome
- Passed · Funding selector remains clickable
- Passed · Last line of bill is visible above sticky Buy
- Passed · Bottom of bill clears sticky bar at max scroll
- Passed · Funding change reprices both buttons
- Passed · Fund button at y=0 · buyer
- Passed · Fund button reached by scrolling · buyer
- Passed · Portfolio keeps original three allocations
- Passed · Health · Portfolio
- Passed · Tray suppressed, full allocation visible and header badge retained
- Passed · Fund button at y=0 · holder
- Passed · Fund button reached by scrolling · holder
- Passed · Treemap clears bottom controls
- Passed · Portfolio cart shortcut works
- Passed · Health · Trouble checkout
- Passed · Trouble wallet automatically uses a funded balance
- Passed · Limited wallet recovery
- Passed · Wallet change starts checkout at the top
- Passed · Suggested balance repairs shortage
- Passed · Changed order starts at the top with the four-coin total
- Passed · Health · Four-coin checkout
- Passed · Undo and the cart bar are distinct
- Passed · Undo restores the order
- Passed · No practice controls in checkout
- Passed · Demo selected 0
- Passed · Signing preview after pass
- Passed · Demo selected 1
- Passed · A timeout blocks signing until retry
- Passed · Signing preview after retry
- Passed · Demo selected 2
- Passed · A failure blocks signing
- Passed · Blocked order points to removal
- Passed · Only failed SOL removed, other lines retained
- Passed · FLOKI rules exclude samples
- Passed · Reset clears practice state
- Passed · Scenario can be picked before funding
- Passed · Deliberate shortage example stays short
- Passed · Health · Demo shortage

## 390 px in dark mode

- Passed · Initial Home · five ranked cards
- Passed · Cold tiles omit history
- Passed · Shopper copy without override
- Passed · First visible tile matches score leader
- Passed · Home third-card cue and add buttons
- Passed · Home can reach the fifth full tile
- Passed · Health · initial Home
- Passed · eth first
- Passed · Unblocked header after Escape
- Passed · xrp first
- Passed · Unblocked header after erase
- Passed · eth first
- Passed · Unblocked header after clear
- Passed · Catalogue and page counts
- Passed · Search retains all SpaceX wrappers
- Passed · Returning visitor · BTC in tiles after reload
- Passed · Previously seen BTC persists in table
- Passed · Add toast present before routing
- Passed · Live buyer total and fractional rebate
- Passed · Entry cleared add toast
- Passed · Sticky button & scroll padding
- Passed · Health · Checkout
- Passed · All disclosures clear fixed chrome
- Passed · Funding selector remains clickable
- Passed · Last line of bill is visible above sticky Buy
- Passed · Bottom of bill clears sticky bar at max scroll
- Passed · Funding change reprices both buttons
- Passed · Fund button at y=0 · buyer
- Passed · Fund button reached by scrolling · buyer
- Passed · Portfolio keeps original three allocations
- Passed · Health · Portfolio
- Passed · Tray suppressed, full allocation visible and header badge retained
- Passed · Fund button at y=0 · holder
- Passed · Fund button reached by scrolling · holder
- Passed · Treemap clears bottom controls
- Passed · Portfolio cart shortcut works
- Passed · Health · Trouble checkout
- Passed · Trouble wallet automatically uses a funded balance
- Passed · Limited wallet recovery
- Passed · Wallet change starts checkout at the top
- Passed · Suggested balance repairs shortage
- Passed · Changed order starts at the top with the four-coin total
- Passed · Health · Four-coin checkout
- Passed · Undo and the cart bar are distinct
- Passed · Undo restores the order
- Passed · No practice controls in checkout
- Passed · Demo selected 0
- Passed · Signing preview after pass
- Passed · Demo selected 1
- Passed · A timeout blocks signing until retry
- Passed · Signing preview after retry
- Passed · Demo selected 2
- Passed · A failure blocks signing
- Passed · Blocked order points to removal
- Passed · Only failed SOL removed, other lines retained
- Passed · FLOKI rules exclude samples
- Passed · Reset clears practice state
- Passed · Scenario can be picked before funding
- Passed · Deliberate shortage example stays short
- Passed · Health · Demo shortage

## 1440 px in light mode

- Passed · Initial Home · five ranked cards
- Passed · Cold tiles omit history
- Passed · Shopper copy without override
- Passed · First visible tile matches score leader
- Passed · Health · initial Home
- Passed · eth first
- Passed · Unblocked header after Escape
- Passed · xrp first
- Passed · Unblocked header after erase
- Passed · eth first
- Passed · Unblocked header after clear
- Passed · Catalogue and page counts
- Passed · Search retains all SpaceX wrappers
- Passed · Returning visitor · BTC in tiles after reload
- Passed · Previously seen BTC persists in table
- Passed · Add toast present before routing
- Passed · Live buyer total and fractional rebate
- Passed · Entry cleared add toast
- Passed · Health · Checkout
- Passed · Funding change reprices both buttons
- Passed · Portfolio keeps original three allocations
- Passed · Health · Portfolio
- Passed · Portfolio padding and intact LOL card
- Passed · Treemap clears bottom controls
- Passed · Portfolio cart shortcut works
- Passed · Health · Trouble checkout
- Passed · Trouble wallet automatically uses a funded balance
- Passed · Limited wallet recovery
- Passed · Wallet change starts checkout at the top
- Passed · Suggested balance repairs shortage
- Passed · Changed order starts at the top with the four-coin total
- Passed · Health · Four-coin checkout
- Passed · Undo and the cart bar are distinct
- Passed · Undo restores the order
- Passed · No practice controls in checkout
- Passed · Demo selected 0
- Passed · Signing preview after pass
- Passed · Demo selected 1
- Passed · A timeout blocks signing until retry
- Passed · Signing preview after retry
- Passed · Demo selected 2
- Passed · A failure blocks signing
- Passed · Blocked order points to removal
- Passed · Only failed SOL removed, other lines retained
- Passed · FLOKI rules exclude samples
- Passed · Reset clears practice state
- Passed · Scenario can be picked before funding
- Passed · Deliberate shortage example stays short
- Passed · Health · Demo shortage

## 1440 px in dark mode

- Passed · Initial Home · five ranked cards
- Passed · Cold tiles omit history
- Passed · Shopper copy without override
- Passed · First visible tile matches score leader
- Passed · Health · initial Home
- Passed · eth first
- Passed · Unblocked header after Escape
- Passed · xrp first
- Passed · Unblocked header after erase
- Passed · eth first
- Passed · Unblocked header after clear
- Passed · Catalogue and page counts
- Passed · Search retains all SpaceX wrappers
- Passed · Returning visitor · BTC in tiles after reload
- Passed · Previously seen BTC persists in table
- Passed · Add toast present before routing
- Passed · Live buyer total and fractional rebate
- Passed · Entry cleared add toast
- Passed · Health · Checkout
- Passed · Funding change reprices both buttons
- Passed · Portfolio keeps original three allocations
- Passed · Health · Portfolio
- Passed · Portfolio padding and intact LOL card
- Passed · Treemap clears bottom controls
- Passed · Portfolio cart shortcut works
- Passed · Health · Trouble checkout
- Passed · Trouble wallet automatically uses a funded balance
- Passed · Limited wallet recovery
- Passed · Wallet change starts checkout at the top
- Passed · Suggested balance repairs shortage
- Passed · Changed order starts at the top with the four-coin total
- Passed · Health · Four-coin checkout
- Passed · Undo and the cart bar are distinct
- Passed · Undo restores the order
- Passed · No practice controls in checkout
- Passed · Demo selected 0
- Passed · Signing preview after pass
- Passed · Demo selected 1
- Passed · A timeout blocks signing until retry
- Passed · Signing preview after retry
- Passed · Demo selected 2
- Passed · A failure blocks signing
- Passed · Blocked order points to removal
- Passed · Only failed SOL removed, other lines retained
- Passed · FLOKI rules exclude samples
- Passed · Reset clears practice state
- Passed · Scenario can be picked before funding
- Passed · Deliberate shortage example stays short
- Passed · Health · Demo shortage
