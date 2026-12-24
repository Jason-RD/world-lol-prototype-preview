/* For looking at the design only. Every state: page, name, demo wallet, address, and the steps that lead to it */
window.WL_STATES = {
 "home": {
  "home-new-visitor": {
   "t": "A new visitor",
   "who": "new",
   "at": ""
  },
  "home-returning": {
   "t": "Back again: Keep shopping stands on top",
   "who": "buyer",
   "at": "",
   "s": {
    "recent": [
     "aave",
     "dogwifcoin",
     "aero",
     "chainlink"
    ]
   }
  },
  "home-holder": {
   "t": "A wallet that holds coins: each tile says what you hold",
   "who": "holder",
   "at": ""
  },
  "home-order-in-the-hero": {
   "t": "Three taps in the hero, and the bill beside it",
   "who": "new",
   "at": "",
   "s": {
    "cart": [
     {
      "id": "solana",
      "usd": 50
     },
     {
      "id": "shiba-inu",
      "usd": 50
     },
     {
      "id": "aave",
      "usd": 50
     }
    ]
   }
  },
  "home-for-a-meme-hunter": {
   "t": "The lens: rows for a meme hunter first",
   "who": "new",
   "at": "",
   "do": [
    [
     "lens",
     "memes"
    ],
    "~200"
   ]
  },
  "home-for-a-trader": {
   "t": "The lens: rows for a perp trader first",
   "who": "new",
   "at": "",
   "do": [
    [
     "lens",
     "trade"
    ],
    "~200"
   ]
  },
  "home-loading": {
   "t": "Rows that have not arrived yet",
   "who": "new",
   "at": "",
   "load": 1,
   "view": 1,
   "do": [
    "@to [data-k=\"home:up\"]"
   ]
  },
  "home-old-prices": {
   "t": "Prices are 20 minutes old",
   "who": "new",
   "at": "",
   "s": {
    "old": 20
   }
  },
  "home-no-prices": {
   "t": "No new price for over an hour",
   "who": "new",
   "at": "",
   "s": {
    "old": 75
   }
  },
  "home-one-source-down": {
   "t": "One source does not answer: its rows are away, one line says so",
   "who": "new",
   "at": "",
   "s": {
    "down": 1
   }
  },
  "home-buying-paused": {
   "t": "Buying is paused",
   "who": "new",
   "at": "",
   "s": {
    "paused": 1
   }
  },
  "home-empty-wallet": {
   "t": "Connected, with nothing in the wallet",
   "who": "new",
   "at": "",
   "s": {
    "wallet": {
     "name": "Demo wallet",
     "accounts": {
      "solana": "7xKq…9fDz",
      "evm": "0x4c1E…a07B"
     },
     "money": []
    },
    "lol": {
     "waiting": 0,
     "collected": 0
    }
   }
  },
  "tray-with-undo": {
   "t": "A coin went in: the tray with Undo for six seconds",
   "who": "new",
   "at": "",
   "view": 1,
   "s": {
    "cart": [
     {
      "id": "solana",
      "usd": 50
     }
    ]
   },
   "do": [
    [
     "add",
     "aave"
    ]
   ]
  },
  "cart-sheet": {
   "t": "The cart as a sheet",
   "who": "new",
   "at": "",
   "view": 1,
   "s": {
    "cart": [
     {
      "id": "dogwifcoin",
      "usd": 50
     },
     {
      "id": "aave",
      "usd": 100
     },
     {
      "id": "aero",
      "usd": 50
     }
    ]
   },
   "do": [
    [
     "cart.sheet"
    ],
    "~300"
   ]
  },
  "row-filters-open": {
   "t": "Filters inside a row",
   "who": "new",
   "at": "",
   "view": 1,
   "do": [
    [
     "filter",
     "home:hot"
    ],
    "@to [data-k=\"home:hot\"]"
   ]
  },
  "row-filtered": {
   "t": "A row after two filters",
   "who": "new",
   "at": "",
   "view": 1,
   "s": {
    "layout": {
     "home": {
      "cfg": {
       "hot": {
        "f": {
         "chain": "solana",
         "whale": "25"
        }
       }
      }
     }
    }
   },
   "do": [
    [
     "filter",
     "home:hot"
    ],
    "@to [data-k=\"home:hot\"]"
   ]
  },
  "row-over-a-year": {
   "t": "One row set to a year",
   "who": "new",
   "at": "",
   "view": 1,
   "s": {
    "layout": {
     "home": {
      "cfg": {
       "blue": {
        "span": "y"
       }
      }
     }
    }
   },
   "do": [
    "~600",
    "@to [data-k=\"home:blue\"]"
   ]
  },
  "row-menu": {
   "t": "The menu of a row",
   "who": "new",
   "at": "",
   "view": 1,
   "do": [
    [
     "row.menu",
     "home:hot"
    ],
    "@to [data-k=\"home:hot\"]"
   ]
  },
  "arrange-rows": {
   "t": "All rows of a page, to drag, hide and sort",
   "who": "new",
   "at": "",
   "view": 1,
   "do": [
    [
     "rows.arrange",
     "home:hot"
    ],
    "~300"
   ]
  },
  "build-a-row": {
   "t": "A row of your own, with its coins beside it",
   "who": "new",
   "at": "",
   "view": 1,
   "do": [
    [
     "rows.build",
     "home"
    ],
    [
     "rows.idea",
     "2"
    ],
    "~300"
   ]
  },
  "quick-view": {
   "t": "Quick view of a coin",
   "who": "new",
   "at": "",
   "view": 1,
   "do": [
    [
     "qv.open",
     "aave"
    ],
    "~500"
   ]
  },
  "quick-view-meme": {
   "t": "Quick view of a meme",
   "who": "new",
   "at": "",
   "view": 1,
   "do": [
    [
     "qv.open",
     "dogwifcoin"
    ],
    "~500"
   ]
  },
  "quick-view-candles": {
   "t": "Quick view: one of 180 real days, read with the finger",
   "who": "new",
   "at": "",
   "view": 1,
   "do": [
    [
     "qv.open",
     "dogwifcoin"
    ],
    "~300",
    [
     "qv.span",
     "k"
    ],
    "~500",
    "@walk .w-qv .w-plot__in=.62"
   ]
  },
  "quick-view-you-hold": {
   "t": "Quick view of a coin you hold",
   "who": "holder",
   "at": "",
   "view": 1,
   "do": [
    [
     "qv.open",
     "aero"
    ],
    "~500"
   ]
  }
 },
 "category": {
  "category-blue-chips": {
   "t": "Blue chips",
   "who": "new",
   "at": "c/blue-chips"
  },
  "category-layer-1": {
   "t": "Layer 1",
   "who": "new",
   "at": "c/layer-1"
  },
  "category-memes": {
   "t": "Memes",
   "who": "new",
   "at": "c/memes"
  },
  "category-ai": {
   "t": "AI",
   "who": "new",
   "at": "c/ai"
  },
  "category-defi": {
   "t": "DeFi",
   "who": "new",
   "at": "c/defi"
  },
  "category-rwa": {
   "t": "Real-world assets",
   "who": "new",
   "at": "c/rwa"
  },
  "category-stocks": {
   "t": "Tokenized stocks, to look at only",
   "who": "new",
   "at": "c/stocks"
  },
  "category-gaming": {
   "t": "Gaming and NFT",
   "who": "new",
   "at": "c/gaming"
  },
  "category-solana": {
   "t": "Solana",
   "who": "new",
   "at": "c/solana"
  },
  "category-base": {
   "t": "Base",
   "who": "new",
   "at": "c/base"
  },
  "category-stablecoins": {
   "t": "Stablecoins",
   "who": "new",
   "at": "c/stablecoins"
  },
  "category-infrastructure": {
   "t": "Infrastructure",
   "who": "new",
   "at": "c/infrastructure"
  },
  "category-ethereum": {
   "t": "Ethereum",
   "who": "new",
   "at": "c/ethereum"
  },
  "category-bnb": {
   "t": "BNB Chain",
   "who": "new",
   "at": "c/bnb"
  },
  "category-hyperevm": {
   "t": "HyperEVM",
   "who": "new",
   "at": "c/hyperevm"
  },
  "category-robinhood": {
   "t": "Robinhood Chain",
   "who": "new",
   "at": "c/robinhood"
  },
  "category-solana-memes": {
   "t": "Inside Memes: Solana",
   "who": "new",
   "at": "c/solana-memes"
  },
  "category-layer-2": {
   "t": "Inside Layer 1: Layer 2",
   "who": "new",
   "at": "c/layer-2"
  },
  "category-dex": {
   "t": "Inside DeFi: DEXs",
   "who": "new",
   "at": "c/dex"
  },
  "category-perp-dexs": {
   "t": "Inside DeFi: perp exchanges",
   "who": "new",
   "at": "c/perp-dexs"
  },
  "category-lending": {
   "t": "Inside DeFi: lending",
   "who": "new",
   "at": "c/lending"
  },
  "category-ai-agents": {
   "t": "Inside AI: agents",
   "who": "new",
   "at": "c/ai-agents"
  },
  "category-depin": {
   "t": "Inside AI: DePIN",
   "who": "new",
   "at": "c/depin"
  }
 },
 "list": {
  "all-coins": {
   "t": "All coins",
   "who": "new",
   "at": "all"
  },
  "all-coins-on-ethereum": {
   "t": "Only what lives on Ethereum",
   "who": "new",
   "at": "all",
   "s": {
    "layout": {
     "all": {
      "cfg": {
       "list": {
        "f": {
         "chain": "ethereum"
        }
       }
      }
     }
    }
   }
  },
  "all-coins-as-tiles": {
   "t": "All coins as tiles",
   "who": "new",
   "at": "all",
   "do": [
    [
     "br.view",
     "all:tiles"
    ]
   ]
  },
  "all-coins-with-the-ones-off-the-shelf": {
   "t": "With the coins that fail the shelf rule, each with its reason",
   "who": "new",
   "at": "all",
   "do": [
    [
     "br.every",
     true
    ]
   ]
  },
  "all-coins-filtered-to-nothing": {
   "t": "Filters that no coin passes",
   "who": "new",
   "at": "all",
   "view": 1,
   "s": {
    "layout": {
     "all": {
      "cfg": {
       "list": {
        "f": {
         "chain": "robinhood",
         "size": "a"
        }
       }
      }
     }
    }
   },
   "do": [
    "@to .w-list__bar"
   ]
  },
  "a-row-hot": {
   "t": "One row as a page",
   "who": "new",
   "at": "row/hot"
  },
  "a-row-winners": {
   "t": "What the winners hold, as a page",
   "who": "new",
   "at": "row/up"
  }
 },
 "search": {
  "search-before-typing": {
   "t": "Nothing typed yet",
   "who": "new",
   "at": "",
   "view": 1,
   "do": [
    "@focus #find",
    "~200"
   ]
  },
  "search-one-coin-meant": {
   "t": "One coin is meant: it stands open on top",
   "who": "new",
   "at": "",
   "view": 1,
   "do": [
    "@type #find=aave",
    "~250"
   ]
  },
  "search-eth": {
   "t": "eth",
   "who": "new",
   "at": "",
   "view": 1,
   "do": [
    "@type #find=eth",
    "~250"
   ]
  },
  "search-a-shopping-list": {
   "t": "A typed list becomes a cart",
   "who": "new",
   "at": "",
   "view": 1,
   "do": [
    "@type #find=sol 100, eth, wif 25",
    "~250"
   ]
  },
  "search-xrp": {
   "t": "A coin that lives on none of our chains",
   "who": "new",
   "at": "",
   "view": 1,
   "do": [
    "@type #find=xrp",
    "~250"
   ]
  },
  "search-a-perp-token": {
   "t": "A Perp Token",
   "who": "new",
   "at": "",
   "view": 1,
   "do": [
    "@type #find=ivol",
    "~300"
   ]
  },
  "search-a-stock": {
   "t": "A tokenized stock",
   "who": "new",
   "at": "",
   "view": 1,
   "do": [
    "@type #find=nvidia",
    "~250"
   ]
  },
  "search-an-address": {
   "t": "A pasted address",
   "who": "new",
   "at": "",
   "view": 1,
   "do": [
    "@type #find=EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm",
    "~500"
   ]
  },
  "search-an-address-nobody-knows": {
   "t": "An address we do not know",
   "who": "new",
   "at": "",
   "view": 1,
   "do": [
    "@type #find=9xQeWvG816bUx9EPjHmaT23yvVM2ZWbrrpZb9PusVFin",
    "~500"
   ]
  },
  "search-nothing": {
   "t": "Nothing fits",
   "who": "new",
   "at": "",
   "view": 1,
   "do": [
    "@type #find=qwertzuiop",
    "~250"
   ]
  },
  "search-off-the-shelf": {
   "t": "A coin that is off the shelf, with the reason",
   "who": "new",
   "at": "",
   "view": 1,
   "do": [
    "@type #find=pepe",
    "~250"
   ]
  },
  "search-results": {
   "t": "The page of results",
   "who": "new",
   "at": "search?q=ai"
  },
  "search-results-none": {
   "t": "The page of results, with none",
   "who": "new",
   "at": "search?q=qwertzuiop"
  }
 },
 "coin": {
  "coin-blue-chip": {
   "t": "Large coin: Ethereum",
   "who": "new",
   "at": "coin/ethereum"
  },
  "coin-meme": {
   "t": "Meme: dogwifhat",
   "who": "new",
   "at": "coin/dogwifcoin"
  },
  "coin-new-meme": {
   "t": "New meme: GRINCH",
   "who": "new",
   "at": "coin/between-breaths"
  },
  "coin-defi": {
   "t": "DeFi protocol: Aave",
   "who": "new",
   "at": "coin/aave"
  },
  "coin-dex": {
   "t": "DEX: Aerodrome",
   "who": "new",
   "at": "coin/aero"
  },
  "coin-network": {
   "t": "Network: Starknet",
   "who": "new",
   "at": "coin/starknet"
  },
  "coin-stablecoin": {
   "t": "Stablecoin: USDC",
   "who": "new",
   "at": "coin/usd-coin"
  },
  "coin-rwa": {
   "t": "Real-world asset: PAX Gold",
   "who": "new",
   "at": "coin/pax-gold"
  },
  "coin-ai": {
   "t": "AI: Virtuals Protocol",
   "who": "new",
   "at": "coin/virtual-protocol"
  },
  "coin-gaming": {
   "t": "Gaming: Axie Infinity",
   "who": "new",
   "at": "coin/axie-infinity"
  },
  "coin-other": {
   "t": "A coin of no special kind: Worldcoin",
   "who": "new",
   "at": "coin/worldcoin-wld"
  },
  "coin-stock": {
   "t": "Tokenized stock, view only: NVIDIA by bStocks",
   "who": "new",
   "at": "coin/nvidia-bstocks"
  },
  "coin-whales": {
   "t": "The Whales tab: Bitcoin, with dollars long and short",
   "who": "new",
   "at": "coin/bitcoin?tab=whales"
  },
  "coin-whales-hype": {
   "t": "The Whales tab: Hyperliquid",
   "who": "new",
   "at": "coin/hyperliquid?tab=whales"
  },
  "coin-you-hold": {
   "t": "A coin you hold",
   "who": "holder",
   "at": "coin/aero"
  },
  "coin-in-the-cart": {
   "t": "A coin that is in the cart",
   "who": "new",
   "at": "coin/aave",
   "s": {
    "cart": [
     {
      "id": "aave",
      "usd": 100
     }
    ]
   }
  },
  "coin-not-checked": {
   "t": "Not checked yet: adding is closed until the test sell",
   "who": "new",
   "at": "coin/pepe"
  },
  "coin-checked-just-now": {
   "t": "The test sell went through a moment ago",
   "who": "new",
   "at": "coin/pepe",
   "s": {
    "checks": {
     "pepe": 1
    }
   }
  },
  "coin-test-sell-failed": {
   "t": "The test sell failed",
   "who": "trouble",
   "at": "coin/sample-coin"
  },
  "coin-candles": {
   "t": "180 real daily candles",
   "who": "new",
   "at": "coin/aave",
   "view": 1,
   "do": [
    "~300",
    [
     "coin.span",
     "k"
    ],
    "~500",
    "@walk .w-chart .w-plot__in=.62"
   ]
  },
  "coin-new-listing": {
   "t": "A coin without one recorded price",
   "who": "new",
   "at": "coin/apex-4"
  },
  "coin-not-on-our-chains": {
   "t": "A coin that lives on none of our chains",
   "who": "new",
   "at": "coin/ripple"
  }
 },
 "cart": {
  "cart-four-coins-four-chains": {
   "t": "Four coins on four chains",
   "who": "new",
   "at": "cart",
   "s": {
    "cart": [
     {
      "id": "dogwifcoin",
      "usd": 50
     },
     {
      "id": "aave",
      "usd": 100
     },
     {
      "id": "aero",
      "usd": 50
     },
     {
      "id": "pancakeswap-token",
      "usd": 50
     }
    ]
   }
  },
  "cart-the-125-lol-order": {
   "t": "$100 SOL and $100 SHIB earn 125 LOL",
   "who": "new",
   "at": "cart",
   "s": {
    "cart": [
     {
      "id": "solana",
      "usd": 100
     },
     {
      "id": "shiba-inu",
      "usd": 100
     }
    ]
   }
  },
  "cart-with-perps": {
   "t": "Coins, a Perp Token and money for perps in one cart",
   "who": "buyer",
   "at": "cart",
   "s": {
    "cart": [
     {
      "id": "solana",
      "usd": 100
     },
     {
      "id": "ethereum",
      "usd": 50
     },
     {
      "id": "dogwifcoin",
      "usd": 25
     },
     {
      "id": "pt-bull",
      "usd": 25
     },
     {
      "id": "perp-usdc",
      "usd": 100
     }
    ]
   }
  },
  "cart-empty": {
   "t": "Empty",
   "who": "new",
   "at": "cart"
  },
  "cart-saved-for-later": {
   "t": "With a coin saved for later",
   "who": "new",
   "at": "cart",
   "s": {
    "cart": [
     {
      "id": "aave",
      "usd": 100
     },
     {
      "id": "dogwifcoin",
      "usd": 50
     }
    ],
    "later": [
     {
      "id": "aero",
      "usd": 50
     }
    ]
   }
  },
  "cart-where-a-coin-lands": {
   "t": "Network and address of one coin",
   "who": "buyer",
   "at": "cart",
   "view": 1,
   "s": {
    "cart": [
     {
      "id": "dogwifcoin",
      "usd": 50
     },
     {
      "id": "aave",
      "usd": 100
     },
     {
      "id": "aero",
      "usd": 50
     },
     {
      "id": "pancakeswap-token",
      "usd": 50
     }
    ]
   },
   "do": [
    "~200",
    [
     "cart.land",
     "aave"
    ],
    "~400"
   ]
  },
  "cart-type-a-list": {
   "t": "More coins typed into the cart",
   "who": "new",
   "at": "cart",
   "s": {
    "cart": [
     {
      "id": "aave",
      "usd": 100
     }
    ]
   },
   "do": [
    "@type #cart-type=wif 25, aero",
    "~200"
   ]
  },
  "cart-price-moved": {
   "t": "A price moved since the coin went in",
   "try": "trouble:moved"
  },
  "cart-at-the-most": {
   "t": "A coin at the most one order may hold",
   "who": "new",
   "at": "cart",
   "s": {
    "cart": [
     {
      "id": "memecore",
      "usd": 547
     },
     {
      "id": "aave",
      "usd": 100
     }
    ]
   }
  }
 },
 "checkout": {
  "checkout-visitor": {
   "t": "No wallet yet",
   "who": "new",
   "at": "checkout",
   "s": {
    "cart": [
     {
      "id": "dogwifcoin",
      "usd": 50
     },
     {
      "id": "aave",
      "usd": 100
     },
     {
      "id": "aero",
      "usd": 50
     },
     {
      "id": "pancakeswap-token",
      "usd": 50
     }
    ]
   }
  },
  "checkout-four-chains": {
   "t": "One payment, four chains",
   "try": "buyer:four"
  },
  "checkout-several-balances": {
   "t": "Paid from several balances",
   "try": "buyer:mixed"
  },
  "checkout-with-perps": {
   "t": "Coins, a Perp Token and money for perps in one order",
   "try": "buyer:both"
  },
  "checkout-one-chain": {
   "t": "All on one chain, no bridge",
   "who": "buyer",
   "at": "checkout",
   "s": {
    "cart": [
     {
      "id": "dogwifcoin",
      "usd": 50
     },
     {
      "id": "jupiter-exchange-solana",
      "usd": 50
     }
    ],
    "pay": "usdc-solana"
   }
  },
  "checkout-costs-over-5-percent": {
   "t": "Network and bridge above 5%",
   "who": "buyer",
   "at": "checkout",
   "s": {
    "cart": [
     {
      "id": "aave",
      "usd": 25
     }
    ],
    "pay": "usdc-solana"
   }
  },
  "checkout-turtle": {
   "t": "Slowly, with the Turtle",
   "try": "buyer:turtle"
  },
  "checkout-fox": {
   "t": "Quietly, with the Fox",
   "try": "buyer:fox"
  },
  "checkout-thin-pool": {
   "t": "A large order in a thin pool",
   "try": "trouble:thin"
  },
  "checkout-too-little-money": {
   "t": "Too little money",
   "try": "trouble:poor"
  },
  "checkout-no-gas": {
   "t": "Money on the wrong chain, and no gas",
   "try": "trouble:gas"
  },
  "checkout-no-solana-address": {
   "t": "A coin with nowhere to land",
   "try": "trouble:evm"
  },
  "checkout-empty-wallet": {
   "t": "Nothing in the wallet",
   "try": "trouble:empty"
  },
  "checkout-old-prices": {
   "t": "No price for over an hour",
   "try": "trouble:old"
  },
  "checkout-buying-paused": {
   "t": "Buying is paused",
   "try": "trouble:paused"
  },
  "checkout-empty": {
   "t": "Nothing to check out",
   "who": "buyer",
   "at": "checkout",
   "s": {
    "cart": []
   }
  },
  "sign-review": {
   "t": "What you sign, before the wallet opens",
   "try": "buyer:four",
   "view": 1,
   "do": [
    "~300",
    [
     "co.sign"
    ],
    "~300"
   ]
  },
  "sign-in-the-wallet": {
   "t": "The wallet asks for one signature",
   "try": "buyer:four",
   "view": 1,
   "do": [
    "~300",
    [
     "co.sign"
    ],
    [
     "sig.next"
    ],
    "~300"
   ]
  },
  "sign-declined": {
   "t": "You said no in the wallet",
   "try": "buyer:four",
   "view": 1,
   "do": [
    "~300",
    [
     "co.sign"
    ],
    [
     "sig.next"
    ],
    "~200",
    [
     "sig.no"
    ],
    "~200"
   ]
  },
  "sign-turtle-box": {
   "t": "One signature opens the Order Box",
   "try": "buyer:turtle",
   "view": 1,
   "do": [
    "~300",
    [
     "co.sign"
    ],
    [
     "sig.next"
    ],
    "~300"
   ]
  }
 },
 "order": {
  "order-on-its-way": {
   "t": "On its way, leg by leg",
   "try": "buyer:four",
   "go": "run"
  },
  "order-done": {
   "t": "Done: the receipt with its LOL",
   "who": "holder",
   "at": "order/W-1042"
  },
  "order-one-coin-failed": {
   "t": "One coin failed: its money is back, one tap tries again",
   "who": "holder",
   "at": "order/W-1029"
  },
  "order-waits-for-you": {
   "t": "One coin failed after the bridge: try again, or take the refund",
   "try": "trouble:partial",
   "go": "run",
   "do": [
    "~16000"
   ]
  },
  "order-sold": {
   "t": "A sale",
   "who": "holder",
   "at": "order/W-1037"
  },
  "order-on-the-chain": {
   "t": "Where each step can be checked",
   "who": "holder",
   "at": "order/W-1042",
   "view": 1,
   "do": [
    "@tap [data-act=\"ord.tx\"]",
    "~200"
   ]
  },
  "order-of-another-wallet": {
   "t": "An order that this wallet does not have",
   "who": "buyer",
   "at": "order/W-1042"
  },
  "slow-turtle-running": {
   "t": "Turtle, with the next slice counting down",
   "who": "holder",
   "at": "slow/S-204"
  },
  "slow-turtle-paused": {
   "t": "Turtle, paused by the shopper",
   "who": "holder",
   "at": "slow/S-204",
   "do": [
    [
     "slow.pause",
     "S-204"
    ]
   ]
  },
  "slow-turtle-cancelled": {
   "t": "Turtle, cancelled: the rest is back",
   "who": "holder",
   "at": "slow/S-204",
   "do": [
    [
     "slow.cancel",
     "S-204"
    ]
   ]
  },
  "slow-turtle-stuck": {
   "t": "Turtle, stuck at the limit",
   "who": "trouble",
   "at": "slow/S-211"
  },
  "slow-fox-running": {
   "t": "Fox, with what it sold back",
   "who": "holder",
   "at": "slow/S-198"
  },
  "slow-slice-receipt": {
   "t": "The receipt of one slice",
   "who": "holder",
   "at": "slow/S-204",
   "view": 1,
   "do": [
    "~200",
    "@tap [data-act=\"slow.tx\"]",
    "~300"
   ]
  }
 },
 "yours": {
  "portfolio-holder": {
   "t": "14 coins and two Perp Tokens on five chains",
   "who": "holder",
   "at": "portfolio"
  },
  "portfolio-visitor": {
   "t": "No wallet yet",
   "who": "new",
   "at": "portfolio"
  },
  "portfolio-only-money": {
   "t": "Money to spend, no coins yet",
   "who": "buyer",
   "at": "portfolio"
  },
  "sell-half": {
   "t": "Sell half of a coin",
   "who": "holder",
   "at": "sell/dogwifcoin?p=50"
  },
  "sell-a-perp-token": {
   "t": "Sell a Perp Token back to its vault",
   "who": "holder",
   "at": "sell/pt-bull?p=50"
  },
  "sell-a-large-part": {
   "t": "A coin on two chains",
   "who": "holder",
   "at": "sell/ethereum"
  },
  "sell-several": {
   "t": "Sell a part of several coins",
   "who": "holder",
   "at": "sell",
   "do": [
    [
     "sell.half"
    ]
   ]
  },
  "sell-while-buying-is-paused": {
   "t": "Selling works while buying is paused",
   "who": "holder",
   "at": "sell/dogwifcoin?p=50",
   "s": {
    "paused": 1
   }
  },
  "sell-visitor": {
   "t": "Sell without a wallet",
   "who": "new",
   "at": "sell/aero"
  },
  "swap-across-chains": {
   "t": "Swap across chains",
   "who": "holder",
   "at": "swap"
  },
  "swap-costs-over-5-percent": {
   "t": "A small swap with a costly way",
   "who": "holder",
   "at": "swap/ethereum/aave",
   "do": [
    [
     "swap.own",
     "20"
    ]
   ]
  },
  "swap-visitor": {
   "t": "Swap without a wallet",
   "who": "new",
   "at": "swap"
  },
  "swap-pick-a-coin": {
   "t": "Pick the coin you get",
   "who": "holder",
   "at": "swap",
   "view": 1,
   "do": [
    [
     "swap.pick"
    ],
    "~200"
   ]
  },
  "rebalance-even": {
   "t": "Rebalance to equal parts",
   "who": "holder",
   "at": "rebalance",
   "do": [
    [
     "reb.set",
     "even"
    ],
    "~200"
   ]
  },
  "rebalance-start": {
   "t": "Rebalance, before a change",
   "who": "holder",
   "at": "rebalance"
  },
  "orders-list": {
   "t": "Orders and slow orders",
   "who": "holder",
   "at": "orders"
  },
  "orders-visitor": {
   "t": "Orders without a wallet",
   "who": "new",
   "at": "orders"
  },
  "orders-none": {
   "t": "No order yet",
   "who": "buyer",
   "at": "orders"
  },
  "records-csv": {
   "t": "Records for your taxes",
   "who": "holder",
   "at": "orders",
   "view": 1,
   "do": [
    [
     "pf.csv"
    ],
    "~200"
   ]
  },
  "wallets-connected": {
   "t": "Your wallets",
   "who": "holder",
   "at": "wallets"
  },
  "wallets-no-solana": {
   "t": "A wallet without a Solana address: LOL waits",
   "try": "trouble:evm",
   "at": "wallets"
  },
  "connect-a-wallet": {
   "t": "Connect a wallet",
   "who": "new",
   "at": "",
   "view": 1,
   "do": [
    [
     "wal.open"
    ],
    "~200"
   ]
  },
  "connect-asks": {
   "t": "The wallet asks",
   "who": "new",
   "at": "",
   "view": 1,
   "do": [
    [
     "wal.open"
    ],
    [
     "wal.pick",
     "Phantom"
    ],
    "~200"
   ]
  }
 },
 "perps": {
  "perps-start": {
   "t": "The start page for a new visitor",
   "who": "new",
   "at": "perps",
   "do": [
    "~700"
   ]
  },
  "perps-start-with-trades": {
   "t": "The start page with two open trades",
   "who": "holder",
   "at": "perps",
   "do": [
    "~700"
   ]
  },
  "perps-only-memes": {
   "t": "Only meme markets, the largest rise first",
   "who": "new",
   "at": "perps",
   "do": [
    "~700",
    [
     "ph.sec",
     "meme"
    ],
    "~200"
   ]
  },
  "perp-btc": {
   "t": "BTC: candles, ticket, depth and whales",
   "who": "new",
   "at": "perps/BTC",
   "do": [
    "~700"
   ]
  },
  "perp-btc-long": {
   "t": "BTC, long is picked: entry, Win, Stop and Liquidation on the chart",
   "who": "new",
   "at": "perps/BTC?side=long",
   "do": [
    "~700"
   ]
  },
  "perp-btc-short": {
   "t": "BTC, short is picked",
   "who": "new",
   "at": "perps/BTC?side=short",
   "do": [
    "~700"
   ]
  },
  "perp-eth-open": {
   "t": "An open trade on its chart",
   "who": "holder",
   "at": "perps/ETH",
   "do": [
    "~700"
   ]
  },
  "perp-limit": {
   "t": "A limit order",
   "who": "new",
   "at": "perps/SOL?side=long",
   "do": [
    "~700",
    [
     "px.type",
     "lim"
    ],
    "~200"
   ]
  },
  "perp-indicators": {
   "t": "With averages and RSI",
   "who": "new",
   "at": "perps/ETH",
   "do": [
    "~700",
    [
     "px.ind",
     "ema"
    ],
    [
     "px.ind",
     "rsi"
    ],
    "~200"
   ]
  },
  "perp-own-lines": {
   "t": "Your own level and trend line",
   "who": "new",
   "at": "perps/BTC",
   "do": [
    "~700",
    [
     "px.my",
     "lev"
    ],
    [
     "px.my",
     "tr"
    ],
    "~300"
   ]
  },
  "perp-full-screen": {
   "t": "The chart on the whole screen, with an open trade",
   "who": "holder",
   "at": "perps/ETH",
   "view": 1,
   "do": [
    "~700",
    [
     "px.big"
    ],
    "~300"
   ]
  },
  "perp-prices-stop": {
   "t": "Prices have stopped: opening waits, closing works",
   "who": "holder",
   "at": "perps/ETH",
   "do": [
    "~700",
    [
     "pp.cut"
    ],
    "~200"
   ]
  },
  "perp-view-only": {
   "t": "A stock market: to look at only",
   "who": "new",
   "at": "perps/xyz%3ANVDA",
   "do": [
    "~700"
   ]
  },
  "perp-whales-only": {
   "t": "A market without a recording: its whales",
   "who": "new",
   "at": "perps/VVV",
   "do": [
    "~700"
   ]
  },
  "perp-pick-a-market": {
   "t": "All markets in one window",
   "who": "new",
   "at": "perps/BTC",
   "view": 1,
   "do": [
    "~700",
    [
     "px.markets"
    ],
    "~300"
   ]
  },
  "perp-close-a-part": {
   "t": "Close a part",
   "who": "holder",
   "at": "perps/ETH",
   "view": 1,
   "do": [
    "~700",
    "@tap [data-act=\"px.part\"]",
    "~300"
   ]
  },
  "perp-win-and-stop": {
   "t": "Win and Stop",
   "who": "holder",
   "at": "perps/ETH",
   "view": 1,
   "do": [
    "~700",
    "@tap [data-act=\"px.edit\"]",
    "~300"
   ]
  },
  "perp-opened": {
   "t": "A trade was opened: the receipt",
   "who": "new",
   "at": "perps/BTC?side=long",
   "do": [
    "~700",
    [
     "px.go"
    ],
    "~600"
   ]
  },
  "perp-live-gate": {
   "t": "Live: what has to be done first",
   "who": "buyer",
   "at": "perps/BTC",
   "do": [
    "~700",
    [
     "pp.live",
     "1"
    ],
    "~200",
    [
     "close"
    ],
    "~200"
   ]
  },
  "approve-explained": {
   "t": "1-click trading: what you allow, and the first signature, the helper key",
   "who": "buyer",
   "at": "perps",
   "view": 1,
   "do": [
    "~700",
    [
     "pp.approve"
    ],
    "~300"
   ]
  },
  "approve-fee-limit": {
   "t": "Second signature: the most we may take",
   "who": "buyer",
   "at": "perps",
   "view": 1,
   "do": [
    "~700",
    [
     "pp.approve"
    ],
    [
     "pp.step",
     "2"
    ],
    "~300"
   ]
  },
  "approve-done": {
   "t": "Both are allowed",
   "who": "buyer",
   "at": "perps",
   "view": 1,
   "do": [
    "~700",
    [
     "pp.approve"
    ],
    [
     "pp.step",
     "3"
    ],
    "~300"
   ]
  },
  "permissions": {
   "t": "Permissions, and how to take them back",
   "who": "buyer",
   "at": "perps",
   "view": 1,
   "do": [
    "~700",
    [
     "pp.approve"
    ],
    [
     "pp.step",
     "3"
    ],
    [
     "close"
    ],
    [
     "ph.settings"
    ],
    "~300"
   ]
  },
  "positions": {
   "t": "Open trades, orders and past trades",
   "who": "holder",
   "at": "perps/positions",
   "do": [
    "~700"
   ]
  },
  "positions-near-the-end": {
   "t": "A trade close to its end",
   "who": "trouble",
   "at": "perps/positions",
   "do": [
    "~700"
   ]
  },
  "positions-none": {
   "t": "No trade yet",
   "who": "new",
   "at": "perps/positions",
   "do": [
    "~700"
   ]
  },
  "rewards": {
   "t": "LOL for traders",
   "who": "holder",
   "at": "perps/rewards",
   "do": [
    "~700"
   ]
  },
  "whales": {
   "t": "What whales hold",
   "who": "new",
   "at": "perps/whales",
   "do": [
    "~700"
   ]
  },
  "fund": {
   "t": "Fund perps from any coin",
   "who": "buyer",
   "at": "perps/fund",
   "do": [
    "~700"
   ]
  },
  "fund-visitor": {
   "t": "Fund perps without a wallet",
   "who": "new",
   "at": "perps/fund",
   "do": [
    "~700"
   ]
  },
  "fund-to-hyperevm": {
   "t": "Money for Perp Tokens instead",
   "who": "buyer",
   "at": "perps/fund",
   "do": [
    "~700",
    [
     "ph.to",
     "evm"
    ],
    "~200"
   ]
  },
  "fund-sign": {
   "t": "One signature",
   "who": "buyer",
   "at": "perps/fund",
   "do": [
    "~700",
    [
     "ph.send"
    ],
    "~200"
   ]
  },
  "fund-wrong-network": {
   "t": "The wallet is on another network",
   "who": "buyer",
   "at": "perps/fund",
   "do": [
    "~700",
    [
     "ph.kase",
     "chain"
    ],
    [
     "ph.send"
    ],
    "~200"
   ]
  },
  "fund-no-gas": {
   "t": "Not enough for the network cost",
   "who": "buyer",
   "at": "perps/fund",
   "do": [
    "~700",
    [
     "ph.kase",
     "gas"
    ],
    [
     "ph.send"
    ],
    "~200"
   ]
  },
  "fund-quote-ran-out": {
   "t": "The quote is too old",
   "who": "buyer",
   "at": "perps/fund",
   "do": [
    "~700",
    [
     "ph.kase",
     "old"
    ],
    [
     "ph.send"
    ],
    [
     "ph.sign"
    ],
    "~1100"
   ]
  },
  "fund-bridge-is-slow": {
   "t": "The bridge takes long",
   "who": "buyer",
   "at": "perps/fund",
   "do": [
    "~700",
    [
     "ph.kase",
     "slow"
    ],
    [
     "ph.send"
    ],
    [
     "ph.sign"
    ],
    "~9000"
   ]
  },
  "fund-part-arrives": {
   "t": "Only a part arrives",
   "who": "buyer",
   "at": "perps/fund",
   "do": [
    "~700",
    [
     "ph.kase",
     "part"
    ],
    [
     "ph.send"
    ],
    [
     "ph.sign"
    ],
    "~9000"
   ]
  },
  "fund-arrived": {
   "t": "It has arrived",
   "who": "buyer",
   "at": "perps/fund",
   "do": [
    "~700",
    [
     "ph.send"
    ],
    [
     "ph.sign"
    ],
    "~9000"
   ]
  }
 },
 "tokens": {
  "tokens-shelf": {
   "t": "All nine, with the question what you think happens",
   "who": "new",
   "at": "perps/tokens",
   "do": [
    "~700"
   ]
  },
  "tokens-shelf-it-falls": {
   "t": "The same, for a fall",
   "who": "new",
   "at": "perps/tokens",
   "do": [
    "~700",
    [
     "pt.up",
     "0"
    ],
    "~200"
   ]
  },
  "token-ivol": {
   "t": "iVOL: 6x BTC long",
   "who": "new",
   "at": "perps/tokens/iVOL",
   "do": [
    "~700"
   ]
  },
  "token-bull": {
   "t": "BULL: 3x BTC and HYPE",
   "who": "buyer",
   "at": "perps/tokens/BULL",
   "do": [
    "~700"
   ]
  },
  "token-ibear": {
   "t": "iBEAR rises when crypto rises",
   "who": "new",
   "at": "perps/tokens/iBEAR",
   "do": [
    "~700"
   ]
  },
  "token-vol": {
   "t": "VOL",
   "who": "new",
   "at": "perps/tokens/VOL",
   "do": [
    "~700"
   ]
  },
  "token-ibull": {
   "t": "iBULL",
   "who": "new",
   "at": "perps/tokens/iBULL",
   "do": [
    "~700"
   ]
  },
  "token-bear": {
   "t": "BEAR",
   "who": "new",
   "at": "perps/tokens/BEAR",
   "do": [
    "~700"
   ]
  },
  "token-eacchype": {
   "t": "eaccHYPE, with what is not confirmed",
   "who": "new",
   "at": "perps/tokens/eaccHYPE",
   "do": [
    "~700"
   ]
  },
  "token-spaceant": {
   "t": "SPACEANT: to look at only, until counsel is done",
   "who": "new",
   "at": "perps/tokens/SPACEANT",
   "do": [
    "~700"
   ]
  },
  "token-ispaceant": {
   "t": "iSPACEANT: to look at only",
   "who": "new",
   "at": "perps/tokens/iSPACEANT",
   "do": [
    "~700"
   ]
  },
  "token-buy-now": {
   "t": "Bought in one click: what you sign",
   "who": "buyer",
   "at": "perps/tokens/BULL",
   "view": 1,
   "do": [
    "~700",
    [
     "pt.buy",
     "pt-bull"
    ],
    "~400"
   ]
  }
 },
 "lol": {
  "lol-visitor": {
   "t": "How LOL works",
   "who": "new",
   "at": "lol"
  },
  "lol-to-collect": {
   "t": "498.75 LOL wait, and where they came from",
   "who": "holder",
   "at": "lol"
  },
  "lol-collect-review": {
   "t": "Collect: what you sign",
   "who": "holder",
   "at": "lol",
   "view": 1,
   "do": [
    [
     "lol.collect"
    ],
    "~300"
   ]
  },
  "lol-collected": {
   "t": "Collected",
   "who": "holder",
   "at": "lol",
   "s": {
    "lol": {
     "waiting": 0,
     "collected": 723.75
    }
   }
  },
  "lol-for-a-perp-trade": {
   "t": "The calculator for a perp trade",
   "who": "new",
   "at": "lol",
   "do": [
    [
     "lol.kind",
     "perp"
    ],
    [
     "lol.amt",
     "1000"
    ],
    "~200"
   ]
  }
 },
 "help": {
  "how-one-order-works": {
   "t": "How one order works",
   "who": "new",
   "at": "how"
  },
  "fees": {
   "t": "Fees and other costs",
   "who": "new",
   "at": "fees"
  },
  "safety": {
   "t": "What we check",
   "who": "new",
   "at": "safety"
  },
  "help": {
   "t": "Questions and answers",
   "who": "new",
   "at": "help"
  },
  "settings": {
   "t": "Settings",
   "who": "new",
   "at": "settings"
  },
  "no-page-here": {
   "t": "No page at this address",
   "who": "new",
   "at": "nowhere"
  },
  "demo-wallets": {
   "t": "The four demo wallets and what each is good for",
   "who": "new",
   "at": "",
   "view": 1,
   "do": [
    [
     "demo.people"
    ],
    "~300"
   ]
  }
 }
};
window.WL_PAGES = {"home":["Home","home"],"category":["Category pages","category"],"list":["All coins and one row","all-coins"],"search":["Search","search"],"coin":["Coin page","coin"],"cart":["Cart","cart"],"checkout":["Checkout","checkout"],"order":["Order, receipt and slow order","order-and-receipt"],"yours":["Your coins","your-coins"],"perps":["Perps","perps"],"tokens":["Perp Tokens","perp-tokens"],"lol":["LOL","lol"],"help":["How it works, fees, safety, help, settings","help"]};
