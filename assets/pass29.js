/* world.lol Pass 32 (built on Pass 31) — Token Quality & Ordering Audit, Clean Wallet Cluster & Copy Toast, Deep Token Pages & Personalization */
(() => {
  'use strict';

  const STORAGE_KEY = 'wl_p29_state_v1';
  const isPhone = () => location.pathname.includes('/phone.html') || innerWidth < 720;
  const viewFile = () => (isPhone() ? 'phone.html' : 'desktop.html');
  const rootPrefix = () => '../../assets/';

  // --- Catalog of featured tokens (matching assets/logos/<id>.webp) ---
  // --- Canonical Product Registry (Single Source of Truth, Pass 33) ---
  const COINS = {
    ethereum: { id: 'ethereum', sym: 'ETH', name: 'Ethereum', chain: 'Ethereum', price: 1499.62, move24h: 2.10, logo: 'ethereum.webp', isPerp: false, sector: 'blue_chip', vol24h: '$11.6B', pool: '$1.94B', rank: 2, sellTestPassed: true, sellTestedAt: '1h ago' },
    bitcoin: { id: 'bitcoin', sym: 'BTC', name: 'Bitcoin', chain: 'Bitcoin', price: 46764.00, move24h: 3.30, logo: 'bitcoin.webp', isPerp: false, sector: 'blue_chip', vol24h: '$34.3B', pool: '$4.10B', rank: 1, sellTestPassed: true, sellTestedAt: '1h ago' },
    solana: { id: 'solana', sym: 'SOL', name: 'Solana', chain: 'Solana', price: 58.57, move24h: 2.30, logo: 'solana.webp', isPerp: false, sector: 'blue_chip', vol24h: '$5.82B', pool: '$890M', rank: 3, sellTestPassed: true, sellTestedAt: '1h ago' },
    ethena: { id: 'ethena', sym: 'ENA', name: 'Ethena', chain: 'Ethereum', price: 0.1224, move24h: 5.60, logo: 'ethena.webp', isPerp: false, sector: 'defi', vol24h: '$612M', pool: '$118M', rank: 8, sellTestPassed: true, sellTestedAt: '2h ago' },
    'ondo-finance': { id: 'ondo-finance', sym: 'ONDO', name: 'Ondo', chain: 'Ethereum', price: 0.1541, move24h: 2.80, logo: 'ondo-finance.webp', isPerp: false, sector: 'defi', vol24h: '$418M', pool: '$94M', rank: 11, sellTestPassed: true, sellTestedAt: '2h ago' },
    'pump-fun': { id: 'pump-fun', sym: 'PUMP', name: 'Pump.fun', chain: 'Solana', price: 0.00258, move24h: 2.90, logo: 'pump-fun.webp', isPerp: false, sector: 'meme', vol24h: '$520M', pool: '$62M', rank: 4, sellTestPassed: true, sellTestedAt: '14m ago' },
    skyai: { id: 'skyai', sym: 'SKYAI', name: 'SkyAI', chain: 'BNB Chain', price: 0.1114, move24h: 0.91, logo: 'skyai.webp', isPerp: false, sector: 'ai', vol24h: '$142M', pool: '$19.4M', rank: 6, sellTestPassed: true, sellTestedAt: '2h ago' },
    'virtual-protocol': { id: 'virtual-protocol', sym: 'VIRTUAL', name: 'Virtuals Protocol', chain: 'Base', price: 0.3009, move24h: 6.80, logo: 'virtual-protocol.webp', isPerp: false, sector: 'ai', vol24h: '$388M', pool: '$71M', rank: 5, sellTestPassed: true, sellTestedAt: '1h ago' },
    'jupiter-exchange-solana': { id: 'jupiter-exchange-solana', sym: 'JUP', name: 'Jupiter', chain: 'Solana', price: 0.1889, move24h: 1.70, logo: 'jupiter-exchange-solana.webp', isPerp: false, sector: 'defi', vol24h: '$294M', pool: '$84M', rank: 9, sellTestPassed: true, sellTestedAt: '1h ago' },
    aave: { id: 'aave', sym: 'AAVE', name: 'Aave', chain: 'Ethereum', price: 89.66, move24h: -0.04, logo: 'aave.webp', isPerp: false, sector: 'defi', vol24h: '$480M', pool: '$210M', rank: 12, sellTestPassed: true, sellTestedAt: '1h ago' },
    chainlink: { id: 'chainlink', sym: 'LINK', name: 'Chainlink', chain: 'Ethereum', price: 7.63, move24h: 1.30, logo: 'chainlink.webp', isPerp: false, sector: 'defi', vol24h: '$790M', pool: '$265M', rank: 7, sellTestPassed: true, sellTestedAt: '1h ago' },
    pepe: { id: 'pepe', sym: 'PEPE', name: 'Pepe', chain: 'Ethereum', price: 0.00000387, move24h: 0.10, logo: 'pepe.webp', isPerp: false, sector: 'meme', vol24h: '$1.42B', pool: '$145M', rank: 10, sellTestPassed: true, sellTestedAt: '12m ago' },
    'useless-3': { id: 'useless-3', sym: 'USELESS', name: 'Useless', chain: 'Solana', price: 0.1094, move24h: 2.10, logo: 'useless-3.webp', isPerp: false, sector: 'meme', vol24h: '$64M', pool: '$9.1M', rank: 19, sellTestPassed: true, sellTestedAt: '14m ago' },
    'collector-crypt': { id: 'collector-crypt', sym: 'CARDS', name: 'Collector Crypt', chain: 'Solana', price: 0.1412, move24h: -3.30, logo: 'collector-crypt.webp', isPerp: false, sector: 'meme', vol24h: '$89M', pool: '$14.2M', rank: 14, sellTestPassed: true, sellTestedAt: '14m ago' },
    'venice-token': { id: 'venice-token', sym: 'VVV', name: 'Venice Token', chain: 'Base', price: 29.68, move24h: 1.80, logo: 'venice-token.webp', isPerp: false, sector: 'ai', vol24h: '$112M', pool: '$27M', rank: 13, sellTestPassed: true, sellTestedAt: '1h ago' },
    'usd-coin': { id: 'usd-coin', sym: 'USDC', name: 'USD Coin', chain: 'Base', price: 1.00, move24h: 0.01, logo: 'usd-coin.webp', isPerp: false, sector: 'stable', vol24h: '$8.4B', pool: '$3.2B', rank: 15, sellTestPassed: true, sellTestedAt: '1h ago' },
    'pt-ivol': { id: 'pt-ivol', sym: 'iVOL', name: 'iVOL · 6× long BTC', chain: 'HyperEVM', price: 0.022468, move24h: 3.80, logo: 'bitcoin.webp', isPerp: true, sector: 'perp_token', vaultUsd: 28900, dest: 'ivol', direction: '6× long BTC', vol24h: '$18.4M', pool: '$28.9k vault', rank: 16, sellTestPassed: true, sellTestedAt: '1h ago' },
    'pt-vol': { id: 'pt-vol', sym: 'VOL', name: 'VOL · 6× short BTC', chain: 'HyperEVM', price: 1.184, move24h: 1.92, logo: 'bitcoin.webp', isPerp: true, sector: 'perp_token', vaultUsd: 24500, dest: 'vol', direction: '6× short BTC', vol24h: '$12.1M', pool: '$24.5k vault', rank: 17, sellTestPassed: true, sellTestedAt: '1h ago' },
    'pt-ibear': { id: 'pt-ibear', sym: 'iBEAR', name: 'iBEAR · 2× long BTC + ETH + SOL', chain: 'HyperEVM', price: 0.412, move24h: 2.45, logo: 'bitcoin.webp', isPerp: true, sector: 'perp_token', vaultUsd: 21400, dest: 'perp-tokens', direction: '2× long BTC + ETH + SOL', vol24h: '$7.6M', pool: '$21.4k vault', rank: 18, sellTestPassed: true, sellTestedAt: '1h ago' },
  };

  // --- 5 Shopper Personas (Feature Group B) ---
  const PERSONAS = {
    guest: {
      id: 'guest',
      name: 'Guest (Disconnected)',
      shortName: 'Connect wallet',
      handle: 'No wallet connected',
      addr: '',
      totalUsd: 0,
      chains: [],
      walletId: 'w-smart-1',
      tagline: 'Default world.lol storefront — browse freely without connecting.',
      rowOrder: ['home:popular', 'home:ptoks', 'home:trios', 'home:memes', 'home:bubbles', 'home:whale', 'home:blue'],
      holdings: [],
      unowned: [],
      pack: null,
      perpPitch: null,
    },
    sol_degen: {
      id: 'sol_degen',
      name: 'Solana Meme Degen',
      shortName: 'Solana Degen · $14.8k',
      handle: '@sol_sniper.sol',
      addr: '7xKpR9vL2mN8cW4qT6yB1zF3hJ5dS8uV2aE9mQe',
      totalUsd: 14820,
      chains: ['Solana', 'Base'],
      walletId: 'p-sol_degen',
      tagline: 'Chases fast Solana & Base movers, high-volume memes, and AI runners.',
      rowOrder: ['home:memes', 'home:popular', 'home:bubbles', 'home:ptoks', 'home:trios', 'home:whale', 'home:blue'],
      holdings: [
        { id: 'solana', usd: 5400 },
        { id: 'pump-fun', usd: 3850 },
        { id: 'pepe', usd: 2920 },
        { id: 'jupiter-exchange-solana', usd: 1650 },
        { id: 'useless-3', usd: 1000 },
      ],
      unowned: ['skyai', 'virtual-protocol', 'collector-crypt', 'venice-token'],
      pack: {
        title: 'Solana & Base Momentum 3-Pack',
        subtitle: '3 popping coins you do not own yet — one checkout, zero manual bridging.',
        coins: ['skyai', 'virtual-protocol', 'collector-crypt'],
        usdEach: 25,
      },
      perpPitch: {
        coinId: 'pt-ivol',
        title: 'Like high-beta movers? Try iVOL (6× long BTC)',
        body: 'One spot token with 6× long BTC exposure — no margin account or manual bridging. 0.25% shop fee · 2× LOL on buys, 1× on sells.',
        page: 'ivol',
      },
    },
    blue_chip: {
      id: 'blue_chip',
      name: 'Blue-Chip ETH/BTC Accumulator',
      shortName: 'Blue-Chip · $86.4k',
      handle: 'vitalik-fan.eth',
      addr: '0x84Fa91C02e7B4D3a6E19f08A5c21B7d4E9023cB1',
      totalUsd: 86400,
      chains: ['Ethereum', 'Arbitrum', 'Base'],
      walletId: 'p-blue_chip',
      tagline: 'Long-term BTC, ETH, LINK, and AAVE holder looking for clean spot hedges and RWA additions.',
      rowOrder: ['home:blue', 'home:whale', 'home:ptoks', 'home:trios', 'home:popular', 'home:bubbles', 'home:memes'],
      holdings: [
        { id: 'bitcoin', usd: 42000 },
        { id: 'ethereum', usd: 28500 },
        { id: 'chainlink', usd: 8900 },
        { id: 'aave', usd: 7000 },
      ],
      unowned: ['ondo-finance', 'ethena', 'solana', 'jupiter-exchange-solana'],
      pack: {
        title: 'DeFi & RWA Expansion 3-Pack',
        subtitle: 'Add ONDO, ENA, and SOL alongside your BTC/ETH core in one cart.',
        coins: ['ondo-finance', 'ethena', 'solana'],
        usdEach: 50,
      },
      perpPitch: {
        coinId: 'pt-vol',
        title: 'Hedge your spot stack with VOL',
        body: 'Holding BTC and ETH long term? VOL is a spot-priced BTC volatility hedge token — no margin calls to babysit. 0.25% shop fee · 2× LOL on buys, 1× on sells.',
        page: 'vol',
      },
    },
    perps_trader: {
      id: 'perps_trader',
      name: 'Perps & Leveraged Trader',
      shortName: 'Perps Desk · $41.2k',
      handle: 'perp_desk.hl',
      addr: '0x3bE9441fA29C70eD5521b8A6C09e12F8a1127a04',
      totalUsd: 41250,
      chains: ['HyperEVM', 'Arbitrum', 'Solana'],
      walletId: 'p-perps_trader',
      tagline: 'Active trader rotating between Ensemble Perp Tokens, whale flows, and momentum breakouts.',
      rowOrder: ['home:ptoks', 'home:whale', 'home:popular', 'home:bubbles', 'home:trios', 'home:blue', 'home:memes'],
      holdings: [
        { id: 'pt-ivol', usd: 2400 },
        { id: 'solana', usd: 11850 },
        { id: 'ethereum', usd: 9500 },
        { id: 'ethena', usd: 7500 },
      ],
      unowned: ['pt-vol', 'pt-ibear', 'virtual-protocol', 'pump-fun'],
      pack: {
        title: 'Active Trader 3-Pack',
        subtitle: 'Pair VOL hedge with VIRTUAL and PUMP momentum in one cross-chain order.',
        coins: ['pt-vol', 'virtual-protocol', 'pump-fun'],
        usdEach: 50,
      },
      perpPitch: {
        coinId: 'pt-ivol',
        title: 'Top up iVOL or pair with VOL',
        body: 'Already holding $12.4k in iVOL. Rebalance with VOL or add to iVOL in one tap. 0.25% shop fee · 2× LOL on buys, 1× on sells.',
        page: 'ivol',
      },
    },
    newcomer: {
      id: 'newcomer',
      name: 'Fresh $250 Newcomer',
      shortName: 'Newcomer · $250',
      handle: 'new_shopper',
      addr: '0x19C208Ab714eF5D289cA301B449fE62D8a904e8A',
      totalUsd: 250,
      chains: ['Base'],
      walletId: 'p-newcomer',
      tagline: 'First $250 on Base USDC — wants simple 3-packs, major coins, and zero bridging headaches.',
      rowOrder: ['home:trios', 'home:blue', 'home:popular', 'home:ptoks', 'home:whale', 'home:bubbles', 'home:memes'],
      holdings: [
        { id: 'usd-coin', usd: 250 },
      ],
      unowned: ['bitcoin', 'ethereum', 'solana', 'ondo-finance'],
      pack: {
        title: 'Starter Majors 3-Pack',
        subtitle: 'Split $75 evenly across BTC, ETH, and SOL in a single tap — we route every chain.',
        coins: ['bitcoin', 'ethereum', 'solana'],
        usdEach: 25,
      },
      perpPitch: {
        coinId: 'pt-vol',
        title: 'Curious about Perp Tokens? Start small with VOL',
        body: 'Try a $10–$25 spot-priced volatility token with clear rules on its detail page. 0.25% shop fee · 2× LOL on buys, 1× on sells.',
        page: 'vol',
      },
    },
    defi_whale: {
      id: 'defi_whale',
      name: 'Multi-Chain DeFi Whale',
      shortName: 'DeFi Whale · $145k',
      handle: 'whale-multi.eth',
      badge: 'DeFi Whale · 3 chains',
      tagline: 'Multi-chain DeFi whale holding $145k across Ethereum, Solana, and Arbitrum.',
      rowOrder: ['home:whale', 'home:ptoks', 'home:blue', 'home:popular', 'home:trios', 'home:bubbles', 'home:memes'],
      addr: '0x9A41f82C0d1E33b7720a4E1B59c8021F44dE9012',
      walletId: 'p-defi_whale',
      totalUsd: 145000,
      pnl30d: '+$11,420 (Historical est.)',
      chains: ['Ethereum', 'Solana', 'Arbitrum'],
      holdings: [
        { id: 'ethereum', usd: 80000 },
        { id: 'solana', usd: 40000 },
        { id: 'chainlink', usd: 25000 },
      ],
      unowned: ['aave', 'venice-token', 'ethena', 'pt-vol'],
      shelfOrder: ['Popping', 'Perp Tokens', 'Most swapped', 'Popular'],
      pack: {
        title: 'Whale unowned 3-pack',
        coins: ['aave', 'venice-token', 'ethena'],
        usdEach: 100,
      },
      perpPitch: {
        coinId: 'pt-vol',
        page: 'vol',
        title: 'Hedge $120k spot BTC/ETH/SOL with VOL (6× short BTC)',
        body: '0.25% shop fee · 2× LOL on buys · 10% vault cap ($2,450 max).',
      },
    },
  };

  // --- Interactive Wallet Directory (Bubblemaps clusters + Smart Money + Personas) ---
  const WALLETS = {
    'w-smart-1': {
      id: 'w-smart-1',
      label: 'Smart Money #1 · Early Accumulator',
      shortLabel: 'Smart #1',
      addr: '0x71C9a4E8f02B3D61c9E412A8b7F30d19E5a48B21',
      cluster: 'smart',
      clusterName: 'Smart Money Cluster',
      color: '#19c37d',
      chains: ['Ethereum', 'Arbitrum', 'Base'],
      supplyShare: 3.84,
      totalUsd: 18420000,
      net7d: '+$4.12M',
      pnl30d: '+$1,420,800 (Demo est.)',
      winRate: '74% across 38 swaps',
      linked: ['w-smart-2', 'w-smart-3'],
      holdings: [
        { id: 'ethereum', usd: 9200000 },
        { id: 'aave', usd: 3420000 },
        { id: 'ethena', usd: 2680000 },
        { id: 'chainlink', usd: 1920000 },
        { id: 'pt-ivol', usd: 2400 },
      ],
      swaps: [
        { at: '14m ago', action: 'Bought', coin: 'ethereum', usd: 420000, via: 'USDC → ETH · Ethereum' },
        { at: '2h ago', action: 'Bought', coin: 'ethena', usd: 185000, via: 'ETH → ENA · Ethereum' },
        { at: '6h ago', action: 'Bought', coin: 'pt-ivol', usd: 2400, via: 'USDC → iVOL · HyperEVM' },
        { at: '1d ago', action: 'Sold', coin: 'pepe', usd: 140000, via: 'PEPE → USDC · Ethereum' },
      ],
    },
    'w-smart-2': {
      id: 'w-smart-2',
      label: 'Smart Money #2 · Cross-Chain Desk',
      shortLabel: 'Smart #2',
      addr: '0x94D2b1C7e3A50F8812d4C6B9e1A03F7c228E9104',
      cluster: 'smart',
      clusterName: 'Smart Money Cluster',
      color: '#19c37d',
      chains: ['Ethereum', 'Solana', 'Base'],
      supplyShare: 2.61,
      totalUsd: 11250000,
      net7d: '+$2.48M',
      pnl30d: '+$890,400 (Demo est.)',
      winRate: '69% across 52 swaps',
      linked: ['w-smart-1', 'w-smart-3'],
      holdings: [
        { id: 'ethereum', usd: 4800000 },
        { id: 'solana', usd: 2950000 },
        { id: 'virtual-protocol', usd: 1900000 },
        { id: 'ondo-finance', usd: 1600000 },
      ],
      swaps: [
        { at: '38m ago', action: 'Bought', coin: 'virtual-protocol', usd: 210000, via: 'USDC → VIRTUAL · Base' },
        { at: '4h ago', action: 'Bought', coin: 'solana', usd: 310000, via: 'USDC → SOL · Solana' },
        { at: '11h ago', action: 'Bought', coin: 'ondo-finance', usd: 165000, via: 'ETH → ONDO · Ethereum' },
      ],
    },
    'w-smart-3': {
      id: 'w-smart-3',
      label: 'Smart Money #3 · Rebalance Relay',
      shortLabel: 'Smart #3',
      addr: '0x52F8e3A1c90D4B72a1E638C5d40B9f21A7c60D88',
      cluster: 'smart',
      clusterName: 'Smart Money Cluster',
      color: '#19c37d',
      chains: ['Ethereum', 'Arbitrum'],
      supplyShare: 1.92,
      totalUsd: 7840000,
      net7d: '+$1.35M',
      pnl30d: '+$512,900 (Demo est.)',
      winRate: '71% across 29 swaps',
      linked: ['w-smart-1', 'w-smart-2'],
      holdings: [
        { id: 'ethereum', usd: 3900000 },
        { id: 'chainlink', usd: 2140000 },
        { id: 'pt-vol', usd: 2100 },
      ],
      swaps: [
        { at: '1h ago', action: 'Bought', coin: 'chainlink', usd: 150000, via: 'USDC → LINK · Ethereum' },
        { at: '5h ago', action: 'Bought', coin: 'pt-vol', usd: 2100, via: 'USDC → VOL · HyperEVM' },
      ],
    },
    'w-whale-1': {
      id: 'w-whale-1',
      label: 'Whale Wallet · Long-Term Fund',
      shortLabel: 'Whale #1',
      addr: '0x1A4c88F2b70E9d3315C4a6E2b8F01D77c94E22A0',
      cluster: 'whale',
      clusterName: 'Whale / Fund',
      color: '#7c5cff',
      chains: ['Ethereum', 'Bitcoin'],
      supplyShare: 6.45,
      totalUsd: 48200000,
      net7d: '+$3.90M',
      pnl30d: '+$2,940,000 (Demo est.)',
      winRate: '68% across 19 swaps',
      linked: ['w-whale-2'],
      holdings: [
        { id: 'bitcoin', usd: 24000000 },
        { id: 'ethereum', usd: 16200000 },
        { id: 'ondo-finance', usd: 4500000 },
        { id: 'aave', usd: 3500000 },
      ],
      swaps: [
        { at: '3h ago', action: 'Bought', coin: 'ethereum', usd: 920000, via: 'USDC → ETH · Ethereum' },
        { at: '19h ago', action: 'Bought', coin: 'ondo-finance', usd: 480000, via: 'USDC → ONDO · Ethereum' },
      ],
    },
    'w-whale-2': {
      id: 'w-whale-2',
      label: 'Whale #2 · Treasury Cold Wallet',
      shortLabel: 'Whale #2',
      addr: '0x4E91d0A6c82B3f5590E1a7C4d2B80F11a63C55E9',
      cluster: 'whale',
      clusterName: 'Whale / Fund',
      color: '#7c5cff',
      chains: ['Ethereum', 'Solana'],
      supplyShare: 4.18,
      totalUsd: 29400000,
      net7d: '+$1.15M',
      pnl30d: '+$1,680,000 (Demo est.)',
      winRate: '64% across 14 swaps',
      linked: ['w-whale-1'],
      holdings: [
        { id: 'ethereum', usd: 14100000 },
        { id: 'solana', usd: 9800000 },
        { id: 'jupiter-exchange-solana', usd: 5500000 },
      ],
      swaps: [
        { at: '5h ago', action: 'Bought', coin: 'solana', usd: 540000, via: 'USDC → SOL · Solana' },
        { at: '2d ago', action: 'Bought', coin: 'jupiter-exchange-solana', usd: 290000, via: 'SOL → JUP · Solana' },
      ],
    },
    'w-lp-1': {
      id: 'w-lp-1',
      label: 'DEX Liquidity Pool · Primary Router',
      shortLabel: 'DEX LP',
      addr: '0x88e6A0c2dDD26FEEb64F039a2c41296FcB3f5640',
      cluster: 'lp',
      clusterName: 'DEX Liquidity Pool',
      color: '#38bdf8',
      chains: ['Ethereum', 'Base'],
      supplyShare: 8.92,
      totalUsd: 194000000,
      net7d: '+$8.40M',
      pnl30d: 'Pool liquidity (Demo)',
      winRate: 'Automated market maker',
      linked: ['w-ex-1'],
      holdings: [
        { id: 'ethereum', usd: 112000000 },
        { id: 'usd-coin', usd: 82000000 },
      ],
      swaps: [
        { at: '1m ago', action: 'Bought', coin: 'ethereum', usd: 84000, via: 'Pool rebalance · Ethereum' },
        { at: '7m ago', action: 'Bought', coin: 'ethena', usd: 42000, via: 'Pool rebalance · Ethereum' },
      ],
    },
    'w-ex-1': {
      id: 'w-ex-1',
      label: 'Exchange Custody · Hot Wallet',
      shortLabel: 'Exchange',
      addr: '0x28C6c06298d514Db089934071355E5743bf21d60',
      cluster: 'exchange',
      clusterName: 'Exchange',
      color: '#94a3b8',
      chains: ['Ethereum', 'Arbitrum', 'Solana'],
      supplyShare: 11.40,
      totalUsd: 310000000,
      net7d: '-$6.20M (outflows to self-custody)',
      pnl30d: 'Custody wallet (Demo)',
      winRate: 'Exchange settlement',
      linked: ['w-lp-1'],
      holdings: [
        { id: 'bitcoin', usd: 145000000 },
        { id: 'ethereum', usd: 110000000 },
        { id: 'solana', usd: 55000000 },
      ],
      swaps: [
        { at: '12m ago', action: 'Sold', coin: 'ethereum', usd: 620000, via: 'User withdrawal · Ethereum' },
      ],
    },
    'w-fresh-1': {
      id: 'w-fresh-1',
      label: 'Fresh Inflow #1 · New Buyer Cluster',
      shortLabel: 'Fresh #1',
      addr: '0x6B2e90F4a1C38d772E5a19B0c44D8e21F3b90A12',
      cluster: 'fresh',
      clusterName: 'Fresh Inflow Cluster',
      color: '#f59e0b',
      chains: ['Base', 'Solana'],
      supplyShare: 1.54,
      totalUsd: 3250000,
      net7d: '+$3.25M (new wallet)',
      pnl30d: '+$284,000 (Demo est.)',
      winRate: '81% across 11 swaps',
      linked: ['w-fresh-2'],
      holdings: [
        { id: 'skyai', usd: 1150000 },
        { id: 'pump-fun', usd: 980000 },
        { id: 'ethereum', usd: 1120000 },
      ],
      swaps: [
        { at: '22m ago', action: 'Bought', coin: 'skyai', usd: 95000, via: 'SOL → SKYAI · Solana' },
        { at: '3h ago', action: 'Bought', coin: 'pump-fun', usd: 110000, via: 'SOL → PUMP · Solana' },
      ],
    },
    'w-fresh-2': {
      id: 'w-fresh-2',
      label: 'Fresh Inflow #2 · Momentum Buyer',
      shortLabel: 'Fresh #2',
      addr: '0xA7C310E8b49D2f610C8e52A9d31B7c44E8a20F65',
      cluster: 'fresh',
      clusterName: 'Fresh Inflow Cluster',
      color: '#f59e0b',
      chains: ['Solana', 'Base'],
      supplyShare: 1.18,
      totalUsd: 2140000,
      net7d: '+$2.14M (new wallet)',
      pnl30d: '+$192,500 (Demo est.)',
      winRate: '77% across 9 swaps',
      linked: ['w-fresh-1'],
      holdings: [
        { id: 'collector-crypt', usd: 840000 },
        { id: 'venice-token', usd: 760000 },
        { id: 'solana', usd: 540000 },
      ],
      swaps: [
        { at: '45m ago', action: 'Bought', coin: 'collector-crypt', usd: 62000, via: 'SOL → CARDS · Solana' },
        { at: '4h ago', action: 'Bought', coin: 'venice-token', usd: 58000, via: 'USDC → VVV · Base' },
      ],
    },
    'w-team-1': {
      id: 'w-team-1',
      label: 'Foundation / Ecosystem Treasury',
      shortLabel: 'Foundation',
      addr: '0xde0B295669a9FD93d5F28D9Ec85E40f4cb697BAe',
      cluster: 'team',
      clusterName: 'Creator / Foundation',
      color: '#e5203f',
      chains: ['Ethereum'],
      supplyShare: 2.35,
      totalUsd: 64000000,
      net7d: '$0 (locked grants)',
      pnl30d: 'Ecosystem treasury (Demo)',
      winRate: 'Scheduled grants only',
      linked: [],
      holdings: [
        { id: 'ethereum', usd: 58000000 },
        { id: 'usd-coin', usd: 6000000 },
      ],
      swaps: [
        { at: '4d ago', action: 'Sold', coin: 'ethereum', usd: 120000, via: 'Grant disbursement · Ethereum' },
      ],
    },
  };

  // Add Persona wallets into WALLETS so "Open wallet" works seamlessly for every persona
  Object.values(PERSONAS).forEach((p) => {
    if (p.id === 'guest') return;
    WALLETS[p.walletId] = {
      id: p.walletId,
      label: p.name + ' (' + p.handle + ')',
      shortLabel: p.name,
      addr: p.addr,
      cluster: 'smart',
      clusterName: 'Connected Demo Persona',
      color: '#e5203f',
      chains: p.chains,
      supplyShare: 0.01,
      totalUsd: p.totalUsd,
      net7d: '+$' + Math.round(p.totalUsd * 0.08).toLocaleString(),
      pnl30d: p.pnl30d || 'Historical est. only (Demo)',
      winRate: 'Demo shopper profile',
      linked: ['w-smart-1', 'w-whale-1'],
      holdings: p.holdings,
      swaps: p.holdings.slice(0, 3).map((h, i) => ({
        at: (i + 1) * 3 + 'h ago',
        action: 'Bought',
        coin: h.id,
        usd: Math.max(25, Math.round(h.usd * 0.15)),
        via: 'Demo wallet · ' + (COINS[h.id]?.chain || 'Multi-chain'),
      })),
    };
  });

  // --- Shared State helpers ---
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const personaId = PERSONAS[parsed.personaId] ? parsed.personaId : 'guest';
        const cartsByPersona = parsed.cartsByPersona && typeof parsed.cartsByPersona === 'object' ? parsed.cartsByPersona : {};
        const cart = Array.isArray(cartsByPersona[personaId])
          ? cartsByPersona[personaId]
          : (Array.isArray(parsed.cart) && !Object.keys(cartsByPersona).length ? parsed.cart : []);
        return { personaId, cart, cartsByPersona: { ...cartsByPersona, [personaId]: cart } };
      }
    } catch (_) {}
    return { personaId: 'guest', cart: [], cartsByPersona: { guest: [] } };
  }

  function saveState(state) {
    try {
      const cartsByPersona = { ...(state.cartsByPersona || {}), [state.personaId]: state.cart || [] };
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        personaId: state.personaId,
        cart: state.cart || [],
        cartsByPersona,
      }));
    } catch (_) {}
  }

  function roundCents(n) {
    return Math.round((Number(n) || 0) * 100) / 100;
  }

  function calcItemEconomics(item) {
    const usd = Math.max(0, Number(item.usd) || 0);
    const coin = COINS[item.id] || {};
    const isPerp = Boolean(item.isPerp || coin.isPerp);
    const isMeme = !isPerp && (item.sector === 'meme' || coin.sector === 'meme');
    const side = item.side === 'sell' ? 'sell' : 'buy';
    if (isPerp) {
      const feeUsd = roundCents(usd * 0.0025);
      const lol = roundCents((usd / 100) * (side === 'sell' ? 25 : 50));
      return { feeRate: 0.0025, feeUsd, lol };
    }
    if (isMeme) {
      const feeUsd = roundCents(usd * 0.01);
      const lol = roundCents((usd / 100) * 100);
      return { feeRate: 0.01, feeUsd, lol };
    }
    const feeUsd = roundCents(usd * 0.0025);
    const lol = roundCents((usd / 100) * 25);
    return { feeRate: 0.0025, feeUsd, lol };
  }

  function calcLolForItem(item) {
    return calcItemEconomics(item).lol;
  }

  function enforceVaultCap(coin, nextUsd) {
    if (!coin || !coin.isPerp || !coin.vaultUsd) return { usd: roundCents(nextUsd), capped: false, maxUsd: Infinity };
    const maxUsd = Math.floor(coin.vaultUsd * 0.10 * 100) / 100;
    if (nextUsd > maxUsd) return { usd: maxUsd, capped: true, maxUsd };
    return { usd: roundCents(nextUsd), capped: false, maxUsd };
  }

  function addToCart(coinId, usd = 25, side = 'buy') {
    const coin = COINS[coinId] || {
      id: coinId,
      sym: String(coinId).toUpperCase().slice(0, 6),
      name: coinId,
      chain: 'Ethereum',
      logo: 'ethereum.webp',
      isPerp: false,
      sector: 'defi',
    };
    const state = loadState();
    const existing = state.cart.find((c) => c.id === coin.id && (c.side || 'buy') === side);
    const targetUsd = (existing ? existing.usd : 0) + usd;
    const capRes = enforceVaultCap(coin, targetUsd);
    if (existing) {
      existing.usd = capRes.usd;
    } else {
      state.cart.push({
        id: coin.id,
        sym: coin.sym,
        name: coin.name,
        chain: coin.chain,
        logo: coin.logo,
        isPerp: !!coin.isPerp,
        sector: coin.sector || 'defi',
        side,
        usd: capRes.usd,
      });
    }
    saveState(state);
    syncAll();
    const econ = calcItemEconomics({ id: coin.id, usd: capRes.usd, isPerp: !!coin.isPerp, sector: coin.sector, side });
    const capNote = capRes.capped ? ' (10% vault cap: $' + capRes.maxUsd.toLocaleString() + ' max)' : '';
    showToast((side === 'sell' ? 'Queued Sell ' : 'Added ') + coin.sym + ' ($' + usd + ')' + capNote + ' · +' + econ.lol.toFixed(2).replace(/\.00$/, '') + ' LOL');
  }

  function addPackToCart(coinIds, usdEach) {
    const state = loadState();
    let totalAdded = 0;
    coinIds.forEach((cid) => {
      const coin = COINS[cid];
      if (!coin) return;
      const existing = state.cart.find((c) => c.id === coin.id && (c.side || 'buy') === 'buy');
      const capRes = enforceVaultCap(coin, (existing ? existing.usd : 0) + usdEach);
      if (existing) existing.usd = capRes.usd;
      else state.cart.push({ id: coin.id, sym: coin.sym, name: coin.name, chain: coin.chain, logo: coin.logo, isPerp: !!coin.isPerp, sector: coin.sector || 'defi', side: 'buy', usd: capRes.usd });
      totalAdded += usdEach;
    });
    saveState(state);
    syncAll();
    showToast('Added ' + coinIds.length + '-coin pack ($' + totalAdded + ') to Demo cart');
  }

  function setPersona(personaId) {
    const state = loadState();
    const nextId = PERSONAS[personaId] ? personaId : 'guest';
    const cartsByPersona = { ...(state.cartsByPersona || {}), [state.personaId]: state.cart || [] };
    state.personaId = nextId;
    state.cartsByPersona = cartsByPersona;
    state.cart = Array.isArray(cartsByPersona[nextId]) ? cartsByPersona[nextId] : [];
    saveState(state);
    syncAll();
    const p = PERSONAS[nextId];
    if (nextId === 'guest') {
      showToast('Disconnected Demo wallet — back to Guest view');
    } else {
      showToast('Connected ' + p.name + ' ($' + p.totalUsd.toLocaleString() + ') · Storefront reordered');
    }
  }

  let toastEl = null;
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'p29-toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    placeToast(toastEl);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 2200);
  }

  // Pass 32: park the toast in a free spot so it never covers buttons, prices, headings,
  // the category strip, or the bottom nav. Tries the usual bottom-center slot first, then
  // walks upward through the gaps between content blocks.
  function placeToast(t) {
    if (isPhone()) { t.style.top = 'auto'; t.style.bottom = '76px'; t.style.left = '50%'; t.style.transform = 'translateX(-50%)'; return; }
    const vw = innerWidth, vh = innerHeight;
    const phone = vw < 720 || location.pathname.includes('/phone.html');
    t.classList.add('p29-toast--placed');
    const tw = t.offsetWidth, th = t.offsetHeight;
    const nav = document.querySelector('.w-tabs');
    const navTop = nav && getComputedStyle(nav).position !== 'static' && nav.getBoundingClientRect().height ? nav.getBoundingClientRect().top : vh;
    const head = document.querySelector('header.w-head');
    const headBottom = head ? Math.max(0, head.getBoundingClientRect().bottom) : 0;
    const obstacles = [];
    const sel = 'button, a, input, select, summary, h1, h2, h3, h4, [role="button"], .p-price, [data-testid="tile-price"], .p-change, .w-aisles, .w-tabs, .w-head, .p29-compact, .p29-persona-opt';
    document.querySelectorAll(sel).forEach((el) => {
      if (el === t || t.contains(el)) return;
      const cs = getComputedStyle(el);
      if (cs.visibility === 'hidden' || cs.display === 'none') return;
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2 || r.bottom < 0 || r.top > vh || r.right < 0 || r.left > vw) return;
      obstacles.push(r);
    });
    // Every visible run of text (labels, stats, card copy) counts as content the toast must not cover.
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let tn;
    while ((tn = walker.nextNode())) {
      if (!tn.textContent.trim()) continue;
      const pe = tn.parentElement;
      if (!pe || pe === t || t.contains(pe) || pe.closest('script, style, svg, dialog:not([open]), [hidden], [aria-hidden="true"]')) continue;
      const pcs = getComputedStyle(pe);
      if (pcs.visibility === 'hidden' || pcs.display === 'none' || Number(pcs.opacity) === 0) continue;
      const rg = document.createRange();
      rg.selectNodeContents(tn);
      const r = rg.getBoundingClientRect();
      if (r.width < 2 || r.height < 2 || r.bottom < 0 || r.top > vh || r.right < 0 || r.left > vw) continue;
      obstacles.push(r);
    }
    // Charts and coin logos are content too.
    document.querySelectorAll('article[data-coin], .w-spark, canvas, svg.w-spark').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2 || r.bottom < 0 || r.top > vh) return;
      obstacles.push(r);
    });
    const left = Math.round((vw - tw) / 2);
    const hits = (top) => {
      const a = { left: left - 4, right: left + tw + 4, top: top - 3, bottom: top + th + 3 };
      let n = 0;
      for (const r of obstacles) if (a.left < r.right && a.right > r.left && a.top < r.bottom && a.bottom > r.top) n++;
      return n;
    };
    const bottomSlot = Math.round((phone ? navTop : vh) - th - (phone ? 12 : 22));
    const candidates = [bottomSlot];
    // gaps: just above the bottom slot, stepping up 6px at a time, down to below the sticky header
    for (let y = bottomSlot - 6; y >= headBottom + 6; y -= 6) candidates.push(y);
    let best = bottomSlot, bestHits = Infinity;
    for (const y of candidates) {
      const h = hits(y);
      if (h === 0) { best = y; bestHits = 0; break; }
      if (h < bestHits) { bestHits = h; best = y; }
    }
    t.style.setProperty('--p29-toast-top', best + 'px');
    t.dataset.p29Slot = bestHits === 0 ? 'clear' : 'best-' + bestHits;
  }

  // --- Persona Switcher Modal ---
  let modalEl = null;
  function openPersonaModal() {
    if (!modalEl) {
      modalEl = document.createElement('dialog');
      modalEl.className = 'p29-modal';
      modalEl.id = 'p29-persona-modal';
      document.body.appendChild(modalEl);
      modalEl.addEventListener('click', (e) => {
        if (e.target === modalEl) modalEl.close();
      });
    }
    const state = loadState();
    const optionsHtml = Object.values(PERSONAS).map((p) => {
      const sel = state.personaId === p.id;
      const holdTxt = p.holdings.length
        ? p.holdings.slice(0, 4).map((h) => (COINS[h.id]?.sym || h.id) + ' $' + (h.usd >= 1000 ? (h.usd / 1000).toFixed(1) + 'k' : h.usd)).join(' · ')
        : 'Default Pass 19 storefront · no connected holdings';
      return '<button type="button" class="p29-persona-opt' + (sel ? ' is-selected' : '') + '" data-p29-pick-persona="' + p.id + '">' +
        '<div>' +
          '<div class="p29-persona-opt__title">' + esc(p.name) +
            (p.totalUsd > 0 ? ' <span class="p29-pill">$' + p.totalUsd.toLocaleString() + '</span>' : '') +
            (p.chains.length ? ' <span class="p29-pill p29-pill--violet">' + p.chains.length + (p.chains.length === 1 ? ' chain' : ' chains') + '</span>' : '') +
          '</div>' +
          '<div class="p29-persona-opt__sub">' + esc(holdTxt) + '</div>' +
        '</div>' +
        '<span class="p29-btn ' + (sel ? 'p29-btn--primary' : '') + ' p29-btn--sm">' + (sel ? 'Active' : (p.id === 'guest' ? 'Disconnect' : 'Connect')) + '</span>' +
      '</button>';
    }).join('');

    modalEl.innerHTML =
      '<div class="p29-modal__in">' +
        '<div class="p29-modal__head">' +
          '<div>' +
            '<h2>Connect Demo Wallet</h2>' +
            '<div style="font-size:12.5px;color:var(--p29-muted);margin-top:2px;">Switch shopper personas to watch the homepage reorganize instantly. Demo only.</div>' +
          '</div>' +
          '<button type="button" class="p29-btn p29-btn--sm" data-p29-close-modal>Close</button>' +
        '</div>' +
        '<div class="p29-persona-list">' + optionsHtml + '</div>' +
      '</div>';

    modalEl.querySelector('[data-p29-close-modal]').addEventListener('click', () => modalEl.close());
    modalEl.querySelectorAll('[data-p29-pick-persona]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setPersona(btn.dataset.p29PickPersona);
        modalEl.close();
      });
    });
    ensureCss();
    modalEl.showModal();
  }

  // Pass 30: compact address so a lone character never wraps onto a second line.
  function shortAddr(a) {
    a = String(a || '');
    if (a.length <= 18) return a;
    return a.slice(0, 8) + '…' + a.slice(-7);
  }
  function addrHtml(a) {
    return '<span class="p29-bm-addr" title="' + esc(a) + '">' + esc(shortAddr(a)) + '</span>';
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function formatPrice(p) {
    if (p >= 1000) return '$' + p.toLocaleString(undefined, { maximumFractionDigits: 2 });
    if (p >= 1) return '$' + p.toFixed(2);
    if (p >= 0.01) return '$' + p.toFixed(4);
    return '$' + p.toFixed(6);
  }

  // --- Sync Header Wallet & Cart Badge across ALL pages ---
  function syncHeader(state) {
    const p = PERSONAS[state.personaId] || PERSONAS.guest;
    const walBtn = document.querySelector('.w-walletbtn');
    if (walBtn) {
      walBtn.classList.toggle('p29-connected', p.id !== 'guest');
      const span = walBtn.querySelector('span');
      if (span) {
        span.innerHTML = p.id !== 'guest'
          ? '<span class="p29-dot" aria-hidden="true"></span>' + esc(p.shortName)
          : 'Connect wallet';
      }
      walBtn.setAttribute('aria-label', p.id !== 'guest' ? 'Connected: ' + p.name + ' (switch persona)' : 'Connect Demo wallet');
    }

    document.querySelectorAll('.wallet-choice').forEach((demoBtn) => {
      demoBtn.removeAttribute('data-string');
      demoBtn.setAttribute('title', p.id !== 'guest' ? 'Switch Demo shopper persona (now ' + p.name + ')' : 'Switch Demo shopper persona');
      demoBtn.innerHTML = (isPhone() ? (p.id === 'guest' ? 'Connect ' : esc(p.shortName.split('·')[0].trim()) + ' ') : 'Demo ') + '<svg class="w-i" aria-hidden="true" focusable="false"><use href="#i-dn"></use></svg>';
    });

    // Update Cart badge across header, mobile nav, and wallet View Cart buttons
    const count = state.cart.length;
    const total = state.cart.reduce((s, i) => s + i.usd, 0);
    document.querySelectorAll('.w-cartbtn, [data-p29-cart-link]').forEach((cartLink) => {
      let badge = cartLink.querySelector('.p29-cart-badge');
      if (count > 0) {
        if (!badge) {
          badge = document.createElement('span');
          badge.className = 'p29-cart-badge';
          cartLink.appendChild(badge);
        }
        badge.textContent = String(count);
        cartLink.setAttribute('aria-label', 'Cart, ' + count + ' items ($' + total + ')');
      } else if (badge) {
        badge.remove();
        cartLink.setAttribute('aria-label', 'Cart, empty');
      }
    });
  }

  // --- Feature Group B: Instant Homepage Reorganization ---
  let originalRowOrder = null;
  function syncHomePage(state) {
    if (document.documentElement.dataset.page !== 'home') return;
    const rows = Array.from(document.querySelectorAll('section[data-is="row"][data-k]'));
    if (!rows.length) return;
    const parent = rows[0].parentElement;
    if (!originalRowOrder) {
      originalRowOrder = rows.map((r) => r.dataset.k);
    }

    const p = PERSONAS[state.personaId] || PERSONAS.guest;
    const targetOrder = p.id === 'guest' ? originalRowOrder : p.rowOrder;

    // Reorder actual DOM shelves in place
    const rowMap = new Map(rows.map((r) => [r.dataset.k, r]));
    const anchor = rows[0];
    const frag = document.createDocumentFragment();
    const placed = new Set();
    targetOrder.forEach((k) => {
      if (rowMap.has(k)) {
        frag.appendChild(rowMap.get(k));
        placed.add(k);
      }
    });
    rows.forEach((r) => {
      if (!placed.has(r.dataset.k)) frag.appendChild(r);
    });
    // Insert right before where the first shelf sits or at the end of main shelves container
    let bar = document.getElementById('p29-home-bar');
    if (p.id === 'guest') {
      if (bar) bar.remove();
    } else {
      if (!bar) {
        bar = document.createElement('section');
        bar.id = 'p29-home-bar';
        bar.className = 'p29-bar';
        bar.setAttribute('aria-label', 'Personalized shopper strip');
        parent.insertBefore(bar, parent.querySelector('section[data-is="row"]'));
      }
      renderHomePersonalizationBar(bar, p);
    }

    // Place reordered shelves right after bar (or at first shelf spot)
    const refNode = bar ? bar.nextSibling : parent.querySelector('footer, .w-foot');
    if (bar && bar.parentElement === parent) {
      bar.after(frag);
    } else if (refNode && refNode.parentElement === parent) {
      parent.insertBefore(frag, refNode);
    } else {
      parent.appendChild(frag);
    }

    // Also make coin tiles link to coin page with ?coin=<slug> so deep token pages work for any coin!
    document.querySelectorAll('article.w-tile[data-coin]').forEach((tile) => {
      const cid = tile.dataset.coin;
      if (!cid || cid.startsWith('pt-')) return;
      const look = tile.querySelector('a.w-tile__look');
      if (look && COINS[cid]) {
        look.setAttribute('href', '../coin/' + viewFile() + '?coin=' + encodeURIComponent(cid));
      }
    });
  }

  // Pass 30: phone "For you" drawer state (collapsed by default so full-bleed tiles stay above the fold)
  let phoneForYouOpen = false;

  function compactUsd(n) {
    if (n >= 1000) {
      const k = n / 1000;
      return '$' + (k >= 100 ? Math.round(k) : (Math.round(k * 10) / 10).toString().replace(/\.0$/, '')) + 'k';
    }
    return '$' + n.toLocaleString();
  }

  function renderHomePersonalizationBar(bar, p) {
    const rPrefix = rootPrefix();
    const vf = viewFile();
    const unownedHtml = p.unowned.map((cid) => {
      const c = COINS[cid];
      if (!c) return '';
      const up = c.move24h >= 0;
      const dest = c.isPerp ? '../' + (cid === 'pt-vol' ? 'vol' : cid === 'pt-ibear' ? 'bear' : 'ivol') + '/' + vf : '../coin/' + vf + '?coin=' + encodeURIComponent(cid);
      return '<div class="p29-mini-coin">' +
        '<a class="p29-mini-coin__top" href="' + dest + '">' +
          '<img src="' + rPrefix + 'logos/' + c.logo + '" alt="" width="22" height="22">' +
          '<div><div class="p29-mini-coin__sym">' + esc(c.sym) + '</div>' +
          '<div class="p29-mini-coin__mv ' + (up ? 'is-up' : 'is-dn') + '">' + (up ? '+' : '') + c.move24h.toFixed(1) + '%</div></div>' +
        '</a>' +
        '<div class="p29-mini-coin__foot">' +
          '<span style="font-size:10.5px;color:var(--p29-muted);font-weight:700;">' + esc(c.chain) + '</span>' +
          '<button type="button" class="p29-btn p29-btn--primary p29-btn--sm" data-p29-add="' + esc(cid) + '" data-p29-usd="25">+$25</button>' +
        '</div>' +
      '</div>';
    }).join('');

    const ownedHtml = p.holdings.map((h) => {
      const c = COINS[h.id];
      if (!c) return '';
      const dest = c.isPerp ? '../ivol/' + vf : '../coin/' + vf + '?coin=' + encodeURIComponent(h.id);
      return '<a class="p29-owned-chip" href="' + dest + '">' +
        esc(c.sym) + ' · $' + h.usd.toLocaleString() +
      '</a>';
    }).join('');

    const packTotal = p.pack ? p.pack.coins.length * p.pack.usdEach : 75;
    const packCoins = p.pack ? p.pack.coins.map((id) => COINS[id]?.sym || id).join(' + ') : '';
    const perpCoin = p.perpPitch ? COINS[p.perpPitch.coinId] : null;

    const phone = isPhone();
    bar.classList.toggle('p29-bar--phone', phone);
    if (phone) {
      renderPhonePersonalizationBar(bar, p, { vf, unownedHtml, ownedHtml, packTotal, packCoins, perpCoin });
      return;
    }
    bar.innerHTML =
      '<div class="p29-bar__card">' +
        '<div class="p29-bar__top">' +
          '<div class="p29-bar__who">' +
            '<span class="p29-dot" aria-hidden="true"></span>' +
            '<strong>Personalized for ' + esc(p.name) + '</strong>' +
            '<span class="p29-pill">$' + p.totalUsd.toLocaleString() + ' across ' + p.chains.length + (p.chains.length === 1 ? ' chain' : ' chains') + '</span>' +
            '<span class="p29-pill p29-pill--violet">Rows reordered</span>' +
            '<span class="p29-pill">Demo wallet</span>' +
          '</div>' +
          '<div class="p29-bar__actions">' +
            '<button type="button" class="p29-btn p29-btn--sm" data-p29-open-personas>Switch persona</button>' +
            '<a class="p29-btn p29-btn--sm" href="../wallet/' + vf + '?addr=' + encodeURIComponent(p.walletId) + '">Open wallet</a>' +
            '<button type="button" class="p29-btn p29-btn--sm" data-p29-disconnect>Disconnect</button>' +
          '</div>' +
        '</div>' +
        '<div class="p29-bar__grid">' +
          '<div class="p29-subbox">' +
            '<div class="p29-subbox__head"><h3>Popping tokens you don’t own yet</h3><span class="p29-pill p29-pill--up">24h movers</span></div>' +
            '<div class="p29-unowned-list">' + unownedHtml + '</div>' +
            '<div class="p29-owned-strip"><span>You hold:</span>' + ownedHtml + '</div>' +
          '</div>' +
          ('<div class="p29-subbox">' +
            '<div class="p29-subbox__head"><h3>Top up or rebalance held coins</h3><span class="p29-pill p29-pill--ink">' + p.holdings.length + ' held</span></div>' +
            '<div class="p29-owned-strip" style="margin:6px 0 8px;">' + ownedHtml + '</div>' +
            '<p class="p29-pitch-copy">One-tap top-up or rebalance on coins you already hold without leaving Home.</p>' +
            '<div class="p29-pitch-row">' +
              (p.holdings[0] ? '<button type="button" class="p29-btn p29-btn--primary p29-btn--sm" data-p29-add="' + esc(p.holdings[0].id) + '" data-p29-usd="25">Top up ' + esc(COINS[p.holdings[0].id]?.sym || '') + ' +$25</button>' : '') +
              '<a class="p29-btn p29-btn--sm" href="../wallet/' + vf + '?addr=' + encodeURIComponent(p.walletId) + '">Rebalance →</a>' +
            '</div>' +
          '</div>') +
          (p.perpPitch && perpCoin ? '<div class="p29-subbox">' +
            '<div class="p29-subbox__head"><h3>Perp Tokens · Ensemble</h3><span class="p29-pill p29-pill--violet">2× LOL buys</span></div>' +
            '<div style="font-weight:800;font-size:13px;margin-bottom:4px;">' + esc(p.perpPitch.title) + '</div>' +
            '<p class="p29-pitch-copy">' + esc(p.perpPitch.body) + '</p>' +
            '<div class="p29-pitch-row">' +
              '<button type="button" class="p29-btn p29-btn--ink p29-btn--sm" data-p29-add="' + esc(p.perpPitch.coinId) + '" data-p29-usd="25">Add ' + esc(perpCoin.sym) + ' $25</button>' +
              '<a class="p29-btn p29-btn--sm" href="../' + esc(p.perpPitch.page) + '/' + vf + '">Inspect ' + esc(perpCoin.sym) + ' →</a>' +
            '</div>' +
          '</div>' : '') +
        '</div>' +
      '</div>';
  }

  function renderPhonePersonalizationBar(bar, p, bits) {
    const vf = bits.vf;
    const shortLabel = p.shortName.split('·')[0].trim();
    const drawerInner =
      '<div class="p29-subbox">' +
        '<div class="p29-subbox__head"><h3>Popping tokens you don’t own yet</h3><span class="p29-pill p29-pill--up">24h movers</span></div>' +
        '<div class="p29-unowned-list">' + bits.unownedHtml + '</div>' +
        '<div class="p29-owned-strip"><span>You hold:</span>' + bits.ownedHtml + '</div>' +
      '</div>' +
      (p.pack ? '<div class="p29-subbox">' +
        '<div class="p29-subbox__head"><h3>Buy 3 as a pack</h3><span class="p29-pill p29-pill--ink">$' + bits.packTotal + '</span></div>' +
        '<div style="font-weight:800;font-size:13px;margin-bottom:4px;">' + esc(p.pack.title) + '</div>' +
        '<p class="p29-pitch-copy">' + esc(p.pack.subtitle) + '</p>' +
        '<div class="p29-pitch-row">' +
          '<button type="button" class="p29-btn p29-btn--primary p29-btn--sm" data-p29-add-pack="' + esc(p.pack.coins.join(',')) + '" data-p29-usd="' + p.pack.usdEach + '">Add ' + esc(bits.packCoins) + ' ($' + bits.packTotal + ')</button>' +
        '</div>' +
      '</div>' : '') +
      (p.perpPitch && bits.perpCoin ? '<div class="p29-subbox">' +
        '<div class="p29-subbox__head"><h3>Perp Tokens · Ensemble</h3><span class="p29-pill p29-pill--violet">2× LOL buys</span></div>' +
        '<div style="font-weight:800;font-size:13px;margin-bottom:4px;">' + esc(p.perpPitch.title) + '</div>' +
        '<p class="p29-pitch-copy">' + esc(p.perpPitch.body) + '</p>' +
        '<div class="p29-pitch-row">' +
          '<button type="button" class="p29-btn p29-btn--ink p29-btn--sm" data-p29-add="' + esc(p.perpPitch.coinId) + '" data-p29-usd="25">Add ' + esc(bits.perpCoin.sym) + ' $25</button>' +
          '<a class="p29-btn p29-btn--sm" href="../' + esc(p.perpPitch.page) + '/' + vf + '">Inspect ' + esc(bits.perpCoin.sym) + ' →</a>' +
        '</div>' +
      '</div>' : '');
    bar.innerHTML =
      '<div class="p29-bar__card p29-bar__card--compact">' +
        '<div class="p29-compact" role="group" aria-label="Personalized for ' + esc(p.name) + '">' +
          '<span class="p29-dot" aria-hidden="true"></span>' +
          '<strong class="p29-compact__name">' + esc(shortLabel) + '</strong>' +
          '<span class="p29-compact__sep" aria-hidden="true">·</span>' +
          '<span class="p29-compact__bal">' + compactUsd(p.totalUsd) + '</span>' +
          '<span class="p29-compact__sep" aria-hidden="true">·</span>' +
          '<span class="p29-compact__re">Reordered</span>' +
          '<button type="button" class="p29-btn p29-btn--sm p29-compact__switch" data-p29-open-personas aria-label="Switch persona">Switch</button>' +
          '<button type="button" class="p29-btn p29-btn--sm p29-compact__toggle" data-p29-toggle-foryou aria-expanded="' + (phoneForYouOpen ? 'true' : 'false') + '" aria-controls="p29-foryou">' +
            'For you <span class="p29-compact__caret" aria-hidden="true">' + (phoneForYouOpen ? '▴' : '▾') + '</span></button>' +
        '</div>' +
        '<div class="p29-foryou" id="p29-foryou"' + (phoneForYouOpen ? '' : ' hidden') + '>' +
          '<div class="p29-foryou__tools">' +
            '<a class="p29-btn p29-btn--sm" href="../wallet/' + vf + '?addr=' + encodeURIComponent(p.walletId) + '">Open wallet</a>' +
            '<button type="button" class="p29-btn p29-btn--sm" data-p29-disconnect>Disconnect</button>' +
          '</div>' +
          '<div class="p29-bar__grid">' + drawerInner + '</div>' +
        '</div>' +
      '</div>';
  }

  // --- Feature Group A: Deep Token Page Intelligence Suite ---
  const PULSE_BY_SPAN = {
    '15m': { rank: '#2 trending', mult: '2.9× normal', holders: '+118 wallets / 15m', buyPct: 68, volLabel: '$312M / 15m' },
    '1h':  { rank: '#2 trending', mult: '2.5× normal', holders: '+462 wallets / 1h', buyPct: 65, volLabel: '$1.14B / 1h' },
    '24h': { rank: '#1 most swapped', mult: '2.2× normal', holders: '+3,840 wallets / 24h', buyPct: 62, volLabel: '$11.6B / 24h' },
    '7d':  { rank: '#2 weekly volume', mult: '1.8× normal', holders: '+24,900 wallets / 7d', buyPct: 59, volLabel: '$68.4B / 7d' },
    '30d': { rank: '#2 monthly volume', mult: '1.5× normal', holders: '+91,200 wallets / 30d', buyPct: 61, volLabel: '$281B / 30d' },
  };

  // Top 10 sum = 8.4 + 6.8 + 4.9 + 3.4 + 2.8 + 2.2 + 1.8 + 1.6 + 1.3 + 1.0 = 34.2% (exact match to headline)
  const BUBBLE_NODES = [
    { id: 'w-ex-1',    x: 118, y: 120, r: 44, label: 'Exchange', pct: '8.4%', cluster: 'exchange', color: '#64748b' },
    { id: 'w-lp-1',    x: 222, y: 168, r: 38, label: 'DEX LP',   pct: '6.8%', cluster: 'lp',       color: '#0ea5e9' },
    { id: 'w-whale-1', x: 356, y: 105, r: 34, label: 'Whale #1', pct: '4.9%', cluster: 'whale',    color: '#7c5cff' },
    { id: 'w-whale-2', x: 438, y: 74,  r: 28, label: 'Whale #2', pct: '3.4%', cluster: 'whale',    color: '#7c5cff' },
    { id: 'w-smart-1', x: 384, y: 222, r: 30, label: 'Smart #1', pct: '2.8%', cluster: 'smart',    color: '#10b981' },
    { id: 'w-smart-2', x: 472, y: 194, r: 26, label: 'Smart #2', pct: '2.2%', cluster: 'smart',    color: '#10b981' },
    { id: 'w-smart-3', x: 454, y: 274, r: 24, label: 'Smart #3', pct: '1.8%', cluster: 'smart',    color: '#10b981' },
    { id: 'w-team-1',  x: 158, y: 264, r: 24, label: 'Found.',   pct: '1.6%', cluster: 'team',     color: '#e5203f' },
    { id: 'w-fresh-1', x: 556, y: 148, r: 23, label: 'Fresh #1', pct: '1.3%', cluster: 'fresh',    color: '#f59e0b' },
    { id: 'w-fresh-2', x: 572, y: 232, r: 22, label: 'Fresh #2', pct: '1.0%', cluster: 'fresh',    color: '#f59e0b' },
  ];

  const BUBBLE_LINKS = [
    ['w-smart-1', 'w-smart-2'],
    ['w-smart-2', 'w-smart-3'],
    ['w-smart-1', 'w-smart-3'],
    ['w-whale-1', 'w-whale-2'],
    ['w-fresh-1', 'w-fresh-2'],
    ['w-ex-1', 'w-lp-1'],
  ];

  function getStoryItems(coin) {
    return [
      { kind: 'catalyst', date: 'Dec 26, 2026', tag: 'Catalyst', title: coin.sym + ' cross-chain DEX volume surges 2.2× above 30-day average', body: 'Spot swaps accelerated across Ethereum, Arbitrum, and Base pools with net smart-money inflows leading the move.' },
      { kind: 'milestone', date: 'Dec 24, 2026', tag: 'Milestone', title: 'Top-50 holder distribution widens as exchange balances drop', body: 'Over $6.2M moved out of centralized exchange hot wallets into self-custody and DEX liquidity pools over the past 7 days.' },
      { kind: 'drama', date: 'Dec 22, 2026', tag: 'Community drama', title: 'Debate on X over fee-switch & liquidity routing incentives', body: 'Large LP providers pushed back on a proposed routing rebate tweak, sparking 14k+ replies before builders published a compromise schedule.' },
      { kind: 'catalyst', date: 'Dec 18, 2026', tag: 'Catalyst', title: 'Fresh-wallet buyer cohort hits 30-day high', body: 'More than 1,800 newly funded addresses entered ' + coin.sym + ' in a single session, averaging $2,300 per buy.' },
    ];
  }

  function getXPosts(coin) {
    return [
      { tab: 'whales', av: 'LO', name: 'Lookonchain', handle: '@lookonchain', at: '28m ago', sentiment: 'Accumulating', likes: '1.4k', reposts: '312', replies: '84', walletId: 'w-smart-1', body: 'Smart Money #1 (0x71C9…8B21) just added $420K of ' + coin.sym + ' on-chain — bringing its 7-day net accumulation to +$4.12M.' },
      { tab: 'builders', av: 'CD', name: 'Core Dev Dispatch', handle: '@core_builders', at: '2h ago', sentiment: 'Builder update', likes: '980', reposts: '219', replies: '67', walletId: null, body: 'Routing latency for ' + coin.sym + ' pools dropped 38% after today’s solver upgrade. Tighter spreads on $10k+ cross-chain swaps are live.' },
      { tab: 'drama', av: 'CT', name: 'Onchain Drama Watch', handle: '@ct_drama_tape', at: '5h ago', sentiment: 'Heated debate', likes: '2.1k', reposts: '445', replies: '390', walletId: 'w-whale-1', body: 'Huge thread blowing up between two top ' + coin.sym + ' LPs over routing fee splits — meanwhile Whale #1 quietly bought another $920K into the dip.' },
      { tab: 'whales', av: 'SM', name: 'Fresh Wallet Radar', handle: '@fresh_inflows', at: '7h ago', sentiment: 'Inflow spike', likes: '642', reposts: '128', replies: '41', walletId: 'w-fresh-1', body: 'Two linked fresh wallets funded via Base just swept $195K of ' + coin.sym + ' + ecosystem movers in under 30 minutes.' },
    ];
  }

  // Pass 30: blue chips never show the yellow "Not checked yet" chip in the Buy Box.
  const BLUE_CHIPS = new Set(['ethereum', 'bitcoin', 'solana', 'chainlink', 'aave', 'uniswap', 'usd-coin']);
  function fixBlueChipBuyBadge(coinId) {
    const coin = COINS[coinId];
    const check = document.querySelector('.w-buy__check');
    if (!check) return;
    if (coin && coin.sellTestPassed) {
      check.innerHTML = '<span class="w-tag w-tag--ok"><svg class="w-i" aria-hidden="true" focusable="false"><use href="#i-check"></use></svg><span>Sell-tested ' + esc(coin.sellTestedAt || 'recently') + '</span></span>';
    } else {
      check.innerHTML = '<span class="w-tag w-tag--none"><svg class="w-i" aria-hidden="true" focusable="false"><use href="#i-clock"></use></svg><span>Not checked yet</span></span>';
    }
  }

  function initCoinDeepPage() {
    const pageId = document.documentElement.dataset.page;
    if (pageId !== 'coin') return;
    const qs = new URLSearchParams(location.search);
    const at = document.documentElement.dataset.at || '';
    const slug = qs.get('coin') || 'ethereum';
    const coin = COINS[slug] || COINS.ethereum;
    // Buy Box badge follows the page's own coin (the Solana page is data-at="coin/solana").
    fixBlueChipBuyBadge(qs.get('coin') || (at.startsWith('coin/') ? at.slice(5) : 'ethereum'));

    // Bind ENTIRE deep token page (title, H1, price, Buy Box, Buy/Sell toggle, CTAs) to resolved ?coin=
    document.title = 'world.lol · ' + coin.name;
    const h1 = document.querySelector('h1');
    if (h1) h1.textContent = coin.name;
    if (slug !== 'ethereum') {
      const fp = document.querySelector('[data-testid="fact-price"], .w-price, [data-field="coin.w-chart__p.1"]');
      if (fp) fp.textContent = formatPrice(coin.price);
      document.querySelectorAll('img[src*="logos/ethereum.webp"]').forEach((img) => {
        if (img.closest('.w-chart, .w-coin, main')) img.src = rootPrefix() + 'logos/' + coin.logo;
      });
      document.querySelectorAll('main p, main span, main small').forEach((el) => {
        if (el.childNodes.length === 1 && el.textContent.trim() === 'ETH on Ethereum') {
          el.textContent = coin.sym + ' on ' + coin.chain;
        }
      });
      document.querySelectorAll('h2.w-h2').forEach((el) => {
        if (el.textContent.trim() === 'Buy ETH') el.textContent = 'Buy ' + coin.sym;
      });
      document.querySelectorAll('span').forEach((el) => {
        if (el.textContent.trim() === 'Lands on' && el.nextElementSibling) {
          el.nextElementSibling.textContent = coin.chain;
        }
      });
      const qty = 25 / Math.max(1e-9, coin.price);
      const qtyStr = qty >= 100 ? Math.round(qty).toLocaleString() : qty.toFixed(qty >= 1 ? 3 : 5);
      document.querySelectorAll('dd').forEach((dd) => {
        if (/\bETH\b/.test(dd.textContent)) dd.textContent = qtyStr + ' ' + coin.sym;
      });
    }
    const addBtn = document.querySelector('button[data-act="coin.add"]');
    const buyNowBtn = document.querySelector('button[data-act="direct"]');
    if (addBtn) {
      addBtn.dataset.a = coin.id;
      addBtn.classList.remove('w-btn--main');
      addBtn.classList.add('w-btn--line', 'p33-cta-secondary');
      const sp = addBtn.querySelector('span');
      if (sp) sp.textContent = 'Add ' + coin.sym + ' to cart';
    }
    if (buyNowBtn) {
      buyNowBtn.dataset.a = coin.id + ':25';
      buyNowBtn.classList.add('p33-cta-primary');
      buyNowBtn.textContent = 'Buy ' + coin.sym + ' now · $25';
      // Ensure primary red Buy Now appears above secondary white Add to cart
      if (addBtn && buyNowBtn.parentElement === addBtn.parentElement) {
        addBtn.parentElement.insertBefore(buyNowBtn, addBtn);
      }
      // Inject Buy | Sell segmented toggle + held shortcut bar once
      const buyParent = buyNowBtn.parentElement;
      if (buyParent && !buyParent.querySelector('.p33-trade-seg')) {
        const st = loadState();
        const activeP = PERSONAS[st.personaId] || PERSONAS.guest;
        const held = (activeP.holdings || []).find((h) => h.id === coin.id && h.usd >= 10);
        const seg = document.createElement('div');
        seg.className = 'p33-trade-seg';
        seg.innerHTML =
          '<button type="button" class="is-active" data-p33-side="buy">Buy ' + esc(coin.sym) + '</button>' +
          '<button type="button" data-p33-side="sell">Sell ' + esc(coin.sym) + '</button>';
        buyParent.insertBefore(seg, buyNowBtn);
        if (held) {
          const hbar = document.createElement('div');
          hbar.className = 'p33-held-bar';
          hbar.innerHTML =
            '<span>You hold <strong>$' + held.usd.toLocaleString() + '</strong> ' + esc(coin.sym) + '</span>' +
            '<span style="display:flex;gap:4px;">' +
              '<button type="button" class="p29-btn p29-btn--primary p29-btn--sm" data-p29-add="' + esc(coin.id) + '" data-p29-usd="25">Top up +$25</button>' +
              '<button type="button" class="p29-btn p29-btn--sm" data-p33-sell="' + esc(coin.id) + '" data-p33-usd="25">Sell $25</button>' +
            '</span>';
          buyParent.insertBefore(hbar, seg);
        }
        seg.addEventListener('click', (ev) => {
          const b = ev.target.closest('button[data-p33-side]');
          if (!b) return;
          ev.preventDefault();
          ev.stopPropagation();
          const side = b.dataset.p33Side;
          seg.querySelectorAll('button').forEach((x) => x.classList.toggle('is-active', x === b));
          buyNowBtn.dataset.p33Side = side;
          buyNowBtn.textContent = (side === 'sell' ? 'Sell ' : 'Buy ') + coin.sym + ' now · $25';
        });
      }
    }

    // Find mount point below hero/pack (right before .ip-stack)
    const ipStack = document.querySelector('.ip-stack');
    const mountParent = ipStack ? ipStack.parentElement : document.querySelector('main');
    if (!mountParent) return;
    if (document.getElementById('p29-deep-suite')) return;

    const suite = document.createElement('div');
    suite.id = 'p29-deep-suite';
    suite.className = 'p29-deep';
    if (ipStack) {
      ipStack.style.display = 'none';
      mountParent.insertBefore(suite, ipStack);
    } else {
      mountParent.appendChild(suite);
    }

    let activeSpan = '24h';
    let refreshBump = 0;
    let selectedWalletId = 'w-smart-1';
    let hideExLp = false;
    let showLinks = true;
    let activeClusterFilter = 'all';
    let activeStoryFilter = 'all';
    let activeXTab = 'all';
    let evidenceOpen = false;

    function renderSuite() {
      const vf = viewFile();
      const pulse = PULSE_BY_SPAN[activeSpan] || PULSE_BY_SPAN['24h'];
      const buyPct = pulse.buyPct;
      const sellPct = 100 - buyPct;
      const nowTime = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', second: '2-digit' });

      // Bubblemaps SVG nodes
      const selWallet = WALLETS[selectedWalletId] || WALLETS['w-smart-1'];
      const linkedSet = new Set([selWallet.id, ...(selWallet.linked || [])]);

      const visibleNodes = BUBBLE_NODES.filter((n) => {
        if (hideExLp && (n.cluster === 'exchange' || n.cluster === 'lp')) return false;
        if (activeClusterFilter !== 'all' && n.cluster !== activeClusterFilter) return false;
        return true;
      });
      const visibleIds = new Set(visibleNodes.map((n) => n.id));
      const nodeById = new Map(BUBBLE_NODES.map((n) => [n.id, n]));

      const linksSvg = showLinks ? BUBBLE_LINKS.filter(([a, b]) => visibleIds.has(a) && visibleIds.has(b)).map(([a, b]) => {
        const na = nodeById.get(a), nb = nodeById.get(b);
        const hi = linkedSet.has(a) && linkedSet.has(b);
        return '<line class="p29-bm-link' + (hi ? ' is-hi' : '') + '" x1="' + na.x + '" y1="' + na.y + '" x2="' + nb.x + '" y2="' + nb.y + '"></line>';
      }).join('') : '';

      const nodesSvg = visibleNodes.map((n) => {
        const isSel = n.id === selWallet.id;
        const isLinked = linkedSet.has(n.id);
        const dim = !isLinked;
        return '<g class="p29-bm-node' + (isSel ? ' is-selected' : '') + (dim ? ' is-dim' : '') + '" data-p29-bubble="' + n.id + '" role="button" tabindex="0" aria-label="Inspect ' + esc(n.label) + ' (' + n.pct + ')">' +
          '<circle cx="' + n.x + '" cy="' + n.y + '" r="' + n.r + '" fill="' + n.color + '" fill-opacity="' + (isSel ? '1' : '0.96') + '" stroke="' + (isSel ? '#ffffff' : 'rgba(255,255,255,0.85)') + '" stroke-width="' + (isSel ? '3.5' : '2') + '""></circle>' +
          '<text x="' + n.x + '" y="' + (n.y - 2) + '" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800" font-family="Figtree,sans-serif">' + esc(n.label) + '</text>' +
          '<text x="' + n.x + '" y="' + (n.y + 12) + '" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="800" font-family="Figtree,sans-serif">' + esc(n.pct) + '</text>' +
        '</g>';
      }).join('');

      const linkedChipsHtml = (selWallet.linked || []).length
        ? selWallet.linked.map((lid) => {
            const lw = WALLETS[lid];
            if (!lw) return '';
            return '<button type="button" class="p29-btn p29-btn--sm" data-p29-bubble="' + lid + '">' + esc(lw.shortLabel) + ' (' + lw.supplyShare + '%)</button>';
          }).join('')
        : '<span style="font-size:12px;color:var(--p29-muted);">No linked transfer wallets detected</span>';

      // Story items
      const stories = getStoryItems(coin).filter((s) => activeStoryFilter === 'all' || s.kind === activeStoryFilter);
      const storyHtml = stories.map((s) =>
        '<div class="p29-tl-item">' +
          '<div class="p29-tl-meta"><span class="p29-pill ' + (s.kind === 'drama' ? 'p29-pill--amber' : s.kind === 'catalyst' ? 'p29-pill--up' : 'p29-pill--violet') + '">' + esc(s.tag) + '</span><span>' + esc(s.date) + '</span></div>' +
          '<h4 class="p29-tl-title">' + esc(s.title) + '</h4>' +
          '<p class="p29-tl-body">' + esc(s.body) + '</p>' +
        '</div>'
      ).join('');

      // X Feed posts
      const xPosts = getXPosts(coin).filter((x) => activeXTab === 'all' || x.tab === activeXTab);
      const xHtml = xPosts.map((x) =>
        '<article class="p29-xpost">' +
          '<div class="p29-xpost__head">' +
            '<div class="p29-xpost__author">' +
              '<span class="p29-xpost__av">' + esc(x.av) + '</span>' +
              '<div><div class="p29-xpost__name">' + esc(x.name) + '</div><div class="p29-xpost__handle">' + esc(x.handle) + ' · ' + esc(x.at) + '</div></div>' +
            '</div>' +
            '<span class="p29-pill">' + esc(x.sentiment) + '</span>' +
          '</div>' +
          '<p class="p29-xpost__body">' + esc(x.body) + '</p>' +
          '<div class="p29-xpost__foot">' +
            '<span>♥ ' + esc(x.likes) + ' · ↻ ' + esc(x.reposts) + ' · 💬 ' + esc(x.replies) + '</span>' +
            (x.walletId ? '<a class="p29-btn p29-btn--sm" href="../wallet/' + vf + '?addr=' + encodeURIComponent(x.walletId) + '&coin=' + encodeURIComponent(coin.id) + '">Inspect wallet →</a>' : '') +
          '</div>' +
        '</article>'
      ).join('');

      suite.innerHTML =
        // 1. Popularity & Momentum Refresh
        '<section class="p29-card p29-pulse" aria-label="Popularity and momentum pulse">' +
          '<div class="p29-card__head">' +
            '<div>' +
              '<h2 class="p29-card__title">' + esc(coin.sym) + ' Popularity &amp; Momentum Pulse</h2>' +
              '<p class="p29-card__sub">Demo sample pulse · Last refreshed ' + esc(nowTime) + (refreshBump ? ' (refresh #' + refreshBump + ')' : '') + '</p>' +
            '</div>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">' +
              '<div class="p29-tabs" role="group" aria-label="Pulse timeframe">' +
                ['15m', '1h', '24h', '7d', '30d'].map((sp) =>
                  '<button type="button" class="p29-tab" data-p29-span="' + sp + '" aria-pressed="' + (activeSpan === sp) + '">' + sp + '</button>'
                ).join('') +
              '</div>' +
              '<button type="button" class="p29-btn p29-btn--ink p29-btn--sm" data-p29-refresh>↻ Refresh pulse</button>' +
            '</div>' +
          '</div>' +
          '<div class="p29-kpi-grid">' +
            '<div class="p29-kpi"><div class="p29-kpi__label">Trending rank</div><div class="p29-kpi__val">' + esc(pulse.rank) + '</div><div class="p29-kpi__note">Across all chains</div></div>' +
            '<div class="p29-kpi"><div class="p29-kpi__label">Volume spike</div><div class="p29-kpi__val" style="color:var(--p29-up);">' + esc(pulse.mult) + '</div><div class="p29-kpi__note">' + esc(pulse.volLabel) + '</div></div>' +
            '<div class="p29-kpi"><div class="p29-kpi__label">Holder velocity</div><div class="p29-kpi__val">' + esc(pulse.holders) + '</div><div class="p29-kpi__note">Net new funded wallets</div></div>' +
            '<div class="p29-kpi"><div class="p29-kpi__label">Quick buy</div><div class="p29-kpi__val">' + formatPrice(coin.price) + '</div><div class="p29-kpi__note"><button type="button" class="p29-btn p29-btn--primary p29-btn--sm" style="margin-top:4px;" data-p29-add="' + esc(coin.id) + '" data-p29-usd="25">+ Add $25 ' + esc(coin.sym) + '</button></div></div>' +
          '</div>' +
          '<div class="p29-pressure">' +
            '<div class="p29-pressure__labels"><span style="color:var(--p29-up);">Cross-chain buy pressure · ' + buyPct + '% Buys</span><span style="color:var(--p29-down);">' + sellPct + '% Sells</span></div>' +
            '<div class="p29-pressure__bar"><div class="p29-pressure__buy" style="width:' + buyPct + '%"></div><div class="p29-pressure__sell" style="width:' + sellPct + '%"></div></div>' +
          '</div>' +
        '</section>' +

        // 2. Bubblemaps / Holder Cluster Map
        '<section class="p29-card p29-bubblemaps" aria-label="Bubblemaps holder cluster map">' +
          '<div class="p29-card__head">' +
            '<div>' +
              '<h2 class="p29-card__title">Bubblemaps · Holder Cluster Map</h2>' +
              '<p class="p29-card__sub">Click any bubble to highlight linked wallets and open its Wallet Page · Demo sample clusters</p>' +
            '</div>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
              '<span class="p29-pill">Top 10 hold 34.2%</span>' +
              '<span class="p29-pill">Top 50 hold 51.8%</span>' +
              '<span class="p29-pill p29-pill--up">3 linked clusters</span>' +
            '</div>' +
          '</div>' +
          '<div class="p29-bm-controls">' +
            '<label><input type="checkbox" data-p29-toggle-exlp' + (hideExLp ? ' checked' : '') + '> Hide exchanges &amp; DEX LP</label>' +
            '<label><input type="checkbox" data-p29-toggle-links' + (showLinks ? ' checked' : '') + '> Show transfer links</label>' +
          '</div>' +
          '<div class="p29-bm-layout">' +
            '<div>' +
              '<div class="p29-bm-stage">' +
                '<div class="p33-bubble-wrap"><div style="display:flex;justify-content:flex-end;margin-bottom:6px;"><button type="button" class="p29-btn p29-btn--sm" data-p33-expand-map>Expand map</button></div><svg class="p29-bm-svg" viewBox="0 0 640 330" role="img" aria-label="Interactive holder cluster bubble map">' +
                  linksSvg + nodesSvg +
                '</svg></div>' +
              '</div>' +
              '<div class="p29-bm-legend">' +
                [
                  ['all', 'All clusters', '#1b1a1f'],
                  ['smart', 'Smart Money', '#10b981'],
                  ['whale', 'Whale / Fund', '#7c5cff'],
                  ['fresh', 'Fresh Inflows', '#f59e0b'],
                  ['lp', 'DEX LP', '#0ea5e9'],
                  ['exchange', 'Exchange', '#64748b'],
                  ['team', 'Foundation', '#e5203f'],
                ].map(([k, lbl, col]) =>
                  '<button type="button" class="p29-bm-chip' + (activeClusterFilter === k ? ' is-active' : '') + '" data-p29-cluster="' + k + '"><span class="p29-bm-swatch" style="background:' + col + '"></span>' + lbl + '</button>'
                ).join('') +
              '</div>' +
            '</div>' +
            '<div class="p29-bm-inspector" aria-live="polite">' +
              '<div>' +
                '<span class="p29-pill p29-pill--violet">' + esc(selWallet.clusterName) + '</span>' +
                '<h4 style="margin-top:6px;">' + esc(selWallet.label) + '</h4>' +
                addrHtml(selWallet.addr) +
              '</div>' +
              '<div class="p29-bm-stats">' +
                '<div class="p29-bm-stat"><span>Supply share</span><b>' + selWallet.supplyShare + '%</b></div>' +
                '<div class="p29-bm-stat"><span>Portfolio size</span><b>$' + (selWallet.totalUsd / 1e6).toFixed(1) + 'M</b></div>' +
                '<div class="p29-bm-stat"><span>7d net flow</span><b style="color:var(--p29-up);">' + esc(selWallet.net7d) + '</b></div>' +
                '<div class="p29-bm-stat"><span>Linked wallets</span><b>' + (selWallet.linked?.length || 0) + '</b></div>' +
              '</div>' +
              '<div>' +
                '<div style="font-size:11.5px;font-weight:700;color:var(--p29-muted);margin-bottom:5px;">Linked in cluster:</div>' +
                '<div class="p29-linked-list">' + linkedChipsHtml + '</div>' +
              '</div>' +
              '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:2px;">' +
                '<a class="p29-btn p29-btn--primary" href="../wallet/' + vf + '?addr=' + encodeURIComponent(selWallet.id) + '&coin=' + encodeURIComponent(coin.id) + '">Open Wallet Page →</a>' +
                '<button type="button" class="p29-btn" data-p29-add="' + esc(coin.id) + '" data-p29-usd="25">Add ' + esc(coin.sym) + ' $25</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        // 3. AI + Software Holder Analysis
        '<section class="p29-card p29-ai" aria-label="AI and software holder analysis">' +
          '<div class="p29-card__head">' +
            '<div>' +
              '<h2 class="p29-card__title">AI + Software Holder Analysis</h2>' +
              '<p class="p29-card__sub">Plain-English summary of who is buying, who is holding, and who is rotating · Demo sample</p>' +
            '</div>' +
            '<span class="p29-pill p29-pill--up">Net Accumulating</span>' +
          '</div>' +
          '<div class="p29-ai-summary">' +
            '<strong>Bottom line:</strong> Big smart-money wallets added <strong>+$12.8M more than they sold</strong> over the active ' + esc(activeSpan) + ' window, while <strong>71% of supply stayed put for 30+ days</strong>. Exchange balances fell by $6.2M as buyers moved coins into self-custody.' +
          '</div>' +
          '<div class="p29-kpi-grid">' +
            '<div class="p29-kpi"><div class="p29-kpi__label">Whale concentration</div><div class="p29-kpi__val">Moderate</div><div class="p29-kpi__note">Top 10 non-exchange own 22.8%</div></div>' +
            '<div class="p29-kpi"><div class="p29-kpi__label">Fresh-wallet inflows</div><div class="p29-kpi__val" style="color:var(--p29-up);">+$4.2M</div><div class="p29-kpi__note">1,840 new buyers entered</div></div>' +
            '<div class="p29-kpi"><div class="p29-kpi__label">Smart-money net flow</div><div class="p29-kpi__val" style="color:var(--p29-up);">+$12.8M</div><div class="p29-kpi__note">$19.4M buys vs $6.6M sells</div></div>' +
            '<div class="p29-kpi"><div class="p29-kpi__label">Diamond hands vs flippers</div><div class="p29-kpi__val">71% / 29%</div><div class="p29-kpi__note">Held 30+ days vs short-term</div></div>' +
          '</div>' +
          '<div class="p29-meter">' +
            '<div style="display:flex;justify-content:space-between;font-size:12px;font-weight:800;margin-bottom:6px;"><span>Momentum &amp; Distribution Meter</span><span style="color:var(--p29-up);">74 / 100 · Strong Accumulation</span></div>' +
            '<div class="p29-meter__track"><div class="p29-meter__pin" style="left:74%;"></div></div>' +
            '<div class="p29-meter__ends"><span>Heavy selling</span><span>Balanced</span><span>Accumulating</span></div>' +
          '</div>' +
          '<div class="p29-evidence">' +
            '<button type="button" class="p29-btn p29-btn--sm" data-p29-toggle-evidence aria-expanded="' + evidenceOpen + '">' + (evidenceOpen ? 'Hide software evidence ▴' : 'Inspect software evidence (4 wallet cohorts) ▾') + '</button>' +
            (evidenceOpen ? '<div class="p29-evidence__rows">' +
              ['w-smart-1', 'w-smart-2', 'w-whale-1', 'w-fresh-1'].map((wid) => {
                const w = WALLETS[wid];
                return '<div class="p29-ev-row">' +
                  '<div><strong>' + esc(w.label) + '</strong> <span style="color:var(--p29-muted);">· ' + esc(w.clusterName) + '</span></div>' +
                  '<div style="display:flex;align-items:center;gap:8px;">' +
                    '<span class="p29-pill p29-pill--up">' + esc(w.net7d) + '</span>' +
                    '<a class="p29-btn p29-btn--sm" href="../wallet/' + vf + '?addr=' + encodeURIComponent(wid) + '&coin=' + encodeURIComponent(coin.id) + '">Open wallet →</a>' +
                  '</div>' +
                '</div>';
              }).join('') +
            '</div>' : '') +
          '</div>' +
        '</section>' +

        // 4 & 5. Story / Drama & Catalysts + X Feed
        '<div class="p29-two-col">' +
          '<section class="p29-card p29-story" aria-label="Story, drama, and catalysts timeline">' +
            '<div class="p29-card__head">' +
              '<div>' +
                '<h2 class="p29-card__title">Story, Drama &amp; Catalysts</h2>' +
                '<p class="p29-card__sub">Demo sample timeline · Why ' + esc(coin.sym) + ' is moving</p>' +
              '</div>' +
              '<div class="p29-tabs" role="group" aria-label="Story filters">' +
                [['all', 'All'], ['catalyst', 'Catalysts'], ['drama', 'Drama'], ['milestone', 'Milestones']].map(([k, lbl]) =>
                  '<button type="button" class="p29-tab" data-p29-story="' + k + '" aria-pressed="' + (activeStoryFilter === k) + '">' + lbl + '</button>'
                ).join('') +
              '</div>' +
            '</div>' +
            '<div class="p29-timeline">' + storyHtml + '</div>' +
          '</section>' +

          '<section class="p29-card p29-xfeed" aria-label="X feed sentiment and notable posts">' +
            '<div class="p29-card__head">' +
              '<div>' +
                '<h2 class="p29-card__title">X Feed · ' + esc(coin.sym) + ' Tape</h2>' +
                '<p class="p29-card__sub">Demo sample feed · Curated whale, builder &amp; drama posts</p>' +
              '</div>' +
              '<div class="p29-tabs" role="group" aria-label="X feed tabs">' +
                [['all', 'All'], ['whales', 'Whales'], ['builders', 'Builders'], ['drama', 'Drama']].map(([k, lbl]) =>
                  '<button type="button" class="p29-tab" data-p29-xtab="' + k + '" aria-pressed="' + (activeXTab === k) + '">' + lbl + '</button>'
                ).join('') +
              '</div>' +
            '</div>' +
            '<div class="p29-xlist">' + xHtml + '</div>' +
          '</section>' +
        '</div>';

      // Wire interactive handlers inside suite
      suite.querySelectorAll('[data-p29-span]').forEach((b) => {
        b.addEventListener('click', () => { activeSpan = b.dataset.p29Span; renderSuite(); });
      });
      const refBtn = suite.querySelector('[data-p29-refresh]');
      if (refBtn) {
        refBtn.addEventListener('click', () => {
          refreshBump += 1;
          renderSuite();
          showToast('Refreshed ' + coin.sym + ' pulse (' + activeSpan + ')');
        });
      }
      suite.querySelectorAll('[data-p29-bubble]').forEach((el) => {
        const pick = () => { selectedWalletId = el.dataset.p29Bubble; renderSuite(); };
        el.addEventListener('click', pick);
        el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
      });
      const exChk = suite.querySelector('[data-p29-toggle-exlp]');
      if (exChk) exChk.addEventListener('change', () => { hideExLp = exChk.checked; renderSuite(); });
      const lnkChk = suite.querySelector('[data-p29-toggle-links]');
      if (lnkChk) lnkChk.addEventListener('change', () => { showLinks = lnkChk.checked; renderSuite(); });
      suite.querySelectorAll('[data-p29-cluster]').forEach((b) => {
        b.addEventListener('click', () => { activeClusterFilter = b.dataset.p29Cluster; renderSuite(); });
      });
      const evBtn = suite.querySelector('[data-p29-toggle-evidence]');
      if (evBtn) evBtn.addEventListener('click', () => { evidenceOpen = !evidenceOpen; renderSuite(); });
      suite.querySelectorAll('[data-p29-story]').forEach((b) => {
        b.addEventListener('click', () => { activeStoryFilter = b.dataset.p29Story; renderSuite(); });
      });
      suite.querySelectorAll('[data-p29-xtab]').forEach((b) => {
        b.addEventListener('click', () => { activeXTab = b.dataset.p29Xtab; renderSuite(); });
      });
    }

    renderSuite();
  }

  // --- Dedicated Interactive Wallet Page ---
  function initWalletPage() {
    const root = document.getElementById('p29-wallet-root');
    if (!root) return;
    const qs = new URLSearchParams(location.search);
    let currentId = qs.get('addr') || 'w-smart-1';
    if (!WALLETS[currentId]) currentId = 'w-smart-1';
    const fromCoin = qs.get('coin') || 'ethereum';

    function renderWallet() {
      const w = WALLETS[currentId] || WALLETS['w-smart-1'];
      const vf = viewFile();
      const rPrefix = rootPrefix();
      document.title = 'world.lol · Wallet · ' + w.shortLabel;

      const copyPackIds = w.holdings.slice(0, 3).map((h) => h.id);
      const totalHold = w.holdings.reduce((s, h) => s + h.usd, 0) || 1;

      const holdingsRows = w.holdings.map((h) => {
        const c = COINS[h.id] || COINS.ethereum;
        const pct = Math.round((h.usd / totalHold) * 100);
        const up = c.move24h >= 0;
        const dest = c.isPerp ? '../' + (c.dest || 'ivol') + '/' + vf : '../coin/' + vf + '?coin=' + encodeURIComponent(c.id);
        return '<tr>' +
          '<td><a class="p29-coin-cell" href="' + dest + '"><img src="' + rPrefix + 'logos/' + c.logo + '" alt="" width="26" height="26"><span>' + esc(c.sym) + ' <small style="color:var(--p29-muted);font-weight:600;">' + esc(c.chain) + '</small></span></a></td>' +
          '<td>' + esc(c.chain) + '</td>' +
          '<td><strong>$' + h.usd.toLocaleString() + '</strong> <span style="color:var(--p29-muted);font-size:11.5px;">(' + pct + '%)</span></td>' +
          '<td style="font-weight:700;color:' + (up ? 'var(--p29-up)' : 'var(--p29-down)') + ';">' + (up ? '+' : '') + c.move24h.toFixed(1) + '%</td>' +
          '<td><button type="button" class="p29-btn p29-btn--primary p29-btn--sm" data-p29-add="' + esc(c.id) + '" data-p29-usd="25">+ Add $25</button></td>' +
        '</tr>';
      }).join('');

      const activeState = loadState();
      const activePersona = PERSONAS[activeState.personaId] || PERSONAS.guest;
      const swapsHtml = (w.swaps || []).map((sw) => {
        const c = COINS[sw.coin] || COINS.ethereum;
        const isSell = sw.action === 'Sold';
        const ownsCoin = (activePersona.holdings || []).some((h) => h.id === c.id && h.usd >= 10);
        const cta = isSell
          ? (ownsCoin
              ? '<button type="button" class="p29-btn p29-btn--sm" data-p33-sell="' + esc(c.id) + '" data-p33-usd="25">Sell $25 ' + esc(c.sym) + '</button>'
              : '<a class="p29-btn p29-btn--sm" href="../coin/' + vf + '?coin=' + encodeURIComponent(c.id) + '">Sale details</a>')
          : '<button type="button" class="p29-btn p29-btn--sm" data-p29-add="' + esc(c.id) + '" data-p29-usd="25">Copy buy (+$25)</button>';
        return '<div class="p29-ev-row">' +
          '<div>' +
            '<span class="p29-pill ' + (!isSell ? 'p29-pill--up' : 'p29-pill--down') + '">' + esc(sw.action) + ' ' + esc(c.sym) + '</span> ' +
            '<strong>$' + sw.usd.toLocaleString() + '</strong> ' +
            '<span style="color:var(--p29-muted);">· ' + esc(sw.via) + ' · ' + esc(sw.at) + '</span>' +
          '</div>' +
          cta +
        '</div>';
      }).join('');

      const linkedHtml = (w.linked || []).length
        ? w.linked.map((lid) => {
            const lw = WALLETS[lid];
            if (!lw) return '';
            return '<div class="p29-ev-row">' +
              '<div class="p29-linked-meta"><strong>' + esc(lw.label) + '</strong><span class="p29-linked-addr">' + addrHtml(lw.addr) + '</span></div>' +
              '<button type="button" class="p29-btn p29-btn--ink p29-btn--sm" data-p29-switch-wallet="' + esc(lid) + '">Inspect wallet →</button>' +
            '</div>';
          }).join('')
        : '<div style="font-size:13px;color:var(--p29-muted);">No linked cluster wallets for this address.</div>';

      root.innerHTML =
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
          '<a class="p29-btn p29-btn--sm" href="../coin/' + vf + '?coin=' + encodeURIComponent(fromCoin) + '">← Back to ' + esc((COINS[fromCoin]?.sym || 'ETH')) + ' deep page</a>' +
          '<a class="p29-btn p29-btn--sm" href="../home/' + vf + '">Home storefront</a>' +
        '</div>' +

        '<section class="p29-wallet-hero">' +
          '<div class="p29-wallet-hero__top">' +
            '<div>' +
              '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">' +
                '<span class="p29-pill p29-pill--violet">' + esc(w.clusterName) + '</span>' +
                w.chains.map((ch) => '<span class="p29-pill">' + esc(ch) + '</span>').join('') +
                '<span class="p29-pill">Demo wallet data</span>' +
              '</div>' +
              '<h1>' + esc(w.label) + '</h1>' +
              '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
                addrHtml(w.addr) +
                '<button type="button" class="p29-btn p29-btn--sm" data-p29-copy="' + esc(w.addr) + '">Copy address</button>' +
              '</div>' +
            '</div>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
              '<button type="button" class="p29-btn p29-btn--primary" data-p29-add-pack="' + esc(copyPackIds.join(',')) + '" data-p29-usd="25">Match top 3 holdings ($' + (copyPackIds.length * 25) + ')</button>' +
              '<a class="p29-btn" data-p29-cart-link href="../cart/' + vf + '">View cart</a>' +
            '</div>' +
          '</div>' +
          '<div class="p29-kpi-grid" style="margin-top:14px;">' +
            '<div class="p29-kpi"><div class="p29-kpi__label">Total portfolio</div><div class="p29-kpi__val">$' + w.totalUsd.toLocaleString() + '</div><div class="p29-kpi__note">Across ' + w.chains.length + ' chains</div></div>' +
            '<div class="p29-kpi"><div class="p29-kpi__label">30d Demo PnL</div><div class="p29-kpi__val" style="color:var(--p29-up);font-size:16px;">' + esc(w.pnl30d) + '</div><div class="p29-kpi__note">Historical wallet estimate only — not a projection of returns.</div></div>' +
            '<div class="p29-kpi"><div class="p29-kpi__label">Win rate</div><div class="p29-kpi__val" style="font-size:16px;">' + esc(w.winRate) + '</div><div class="p29-kpi__note">Closed swaps</div></div>' +
            '<div class="p29-kpi"><div class="p29-kpi__label">7d net flow</div><div class="p29-kpi__val" style="font-size:16px;">' + esc(w.net7d) + '</div><div class="p29-kpi__note">On-chain net change</div></div>' +
          '</div>' +
        '</section>' +

        '<section class="p29-card">' +
          '<div class="p29-card__head"><div><h2 class="p29-card__title">Wallet Holdings</h2><p class="p29-card__sub">Tap any token to open its deep page or add $25 straight to your cart</p></div></div>' +
          '<div class="p29-table-wrap"><table class="p29-table"><thead><tr><th>Token</th><th>Chain</th><th>Holding</th><th>24h</th><th>Action</th></tr></thead><tbody>' + holdingsRows + '</tbody></table></div>' +
        '</section>' +

        '<div class="p29-two-col">' +
          '<section class="p29-card">' +
            '<div class="p29-card__head"><div><h2 class="p29-card__title">Recent Swaps</h2><p class="p29-card__sub">Preserves trade direction: buys copy as buys; sells never turn into buys.</p></div></div>' +
            '<div class="p29-evidence__rows">' + swapsHtml + '</div>' +
          '</section>' +
          '<section class="p29-card">' +
            '<div class="p29-card__head"><div><h2 class="p29-card__title">Linked Cluster Wallets</h2><p class="p29-card__sub">Connected by on-chain transfers in Bubblemaps</p></div></div>' +
            '<div class="p29-evidence__rows">' + linkedHtml + '</div>' +
          '</section>' +
        '</div>';

      root.querySelectorAll('[data-p29-switch-wallet]').forEach((b) => {
        b.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          currentId = b.dataset.p29SwitchWallet;
          renderWallet();
          scrollTo({ top: 0, behavior: 'smooth' });
        });
      });
      root.querySelectorAll('[data-p29-copy]').forEach((b) => {
        b.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const fullAddr = b.dataset.p29Copy || '';
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(fullAddr).catch(() => {});
          }
          showToast('Copied ' + shortAddr(fullAddr));
          b.textContent = 'Copied';
          setTimeout(() => { b.textContent = 'Copy address'; }, 1600);
        });
      });
    }

    renderWallet();
  }

  // --- Live Demo Cart Sync on Cart Page ---
  function syncCartPage(state) {
    const page = document.documentElement.dataset.page;
    if (page !== 'cart' && page !== 'checkout') return;
    const main = document.querySelector('main');
    if (!main) return;
    const p = PERSONAS[state.personaId] || PERSONAS.guest;
    const vf = viewFile();
    const rPrefix = rootPrefix();

    // Hide stale static sample $5,867.59 / 3-coin demo blocks when a persona wallet is connected
    if (p.id !== 'guest') {
      main.querySelectorAll('section[data-unified], .w-ck, .w-cart').forEach((el) => {
        if (!el.closest('#p29-cart-live')) el.style.display = 'none';
      });
    } else {
      main.querySelectorAll('section[data-unified], .w-ck, .w-cart').forEach((el) => {
        if (!el.closest('#p29-cart-live')) el.style.display = '';
      });
    }

    let box = document.getElementById('p29-cart-live');
    if (!state.cart.length && p.id === 'guest') {
      if (box) box.remove();
      return;
    }
    if (!box) {
      box = document.createElement('section');
      box.id = 'p29-cart-live';
      box.className = 'p29-cart-live';
      main.insertBefore(box, main.firstChild);
    }

    const totalUsd = roundCents(state.cart.reduce((s, i) => s + i.usd, 0));
    const totalFee = roundCents(state.cart.reduce((s, i) => s + calcItemEconomics(i).feeUsd, 0));
    const totalLol = roundCents(state.cart.reduce((s, i) => s + calcItemEconomics(i).lol, 0));
    const leavesWallet = roundCents(totalUsd + totalFee);

    if (!state.cart.length) {
      box.innerHTML =
        '<div class="p29-card">' +
          '<div class="p29-card__head">' +
            '<div><h2 class="p29-card__title">' + esc(p.name) + ' · Live Demo ' + (page === 'checkout' ? 'Checkout' : 'Cart') + '</h2>' +
            '<p class="p29-card__sub">Wallet balance: <strong>$' + p.totalUsd.toLocaleString() + '</strong> · Your cart is currently empty.</p></div>' +
            '<a class="p29-btn p29-btn--primary p29-btn--sm" href="../home/' + vf + '">Browse coins →</a>' +
          '</div>' +
        '</div>';
      return;
    }

    box.innerHTML =
      '<div class="p29-card">' +
        '<div class="p29-card__head">' +
          '<div><h2 class="p29-card__title">' + (page === 'checkout' ? 'Demo Checkout' : 'Your Live Demo Cart') + ' (' + state.cart.length + ')</h2>' +
          '<p class="p29-card__sub">Active wallet: <strong>' + esc(p.name) + '</strong> ($' + p.totalUsd.toLocaleString() + ') · Synced across every page</p></div>' +
          '<button type="button" class="p29-btn p29-btn--sm" data-p29-clear-cart>Clear cart</button>' +
        '</div>' +
        '<div class="p29-evidence__rows">' +
          state.cart.map((item) => {
            const econ = calcItemEconomics(item);
            const sideTag = item.side === 'sell' ? 'Sell · ' : '';
            const feePct = (econ.feeRate * 100).toFixed(2).replace(/\.00$/, '') + '% fee';
            return '<div class="p29-ev-row">' +
              '<div style="display:flex;align-items:center;gap:8px;">' +
                '<img src="' + rPrefix + 'logos/' + esc(item.logo) + '" alt="" width="24" height="24" style="border-radius:50%;">' +
                '<div><strong>' + sideTag + esc(item.sym) + '</strong> <span style="color:var(--p29-muted);">· ' + esc(item.chain) + ' · ' + feePct + ' · +' + econ.lol.toFixed(2).replace(/\.00$/, '') + ' LOL</span></div>' +
              '</div>' +
              '<div style="display:flex;align-items:center;gap:6px;">' +
                '<strong>$' + item.usd.toLocaleString() + '</strong>' +
                '<button type="button" class="p29-btn p29-btn--sm" data-p29-cart-inc="' + esc(item.id) + '">+$25</button>' +
                '<button type="button" class="p29-btn p29-btn--sm" data-p29-cart-rem="' + esc(item.id) + '">✕</button>' +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-top:12px;padding-top:12px;border-top:1px solid var(--p29-rule);">' +
          '<div style="font-size:13px;"><strong>Order: $' + totalUsd.toFixed(2) + '</strong> · Shop fee: $' + totalFee.toFixed(2) + ' · <strong>Leaves wallet: $' + leavesWallet.toFixed(2) + '</strong> · <span style="color:var(--p29-up);font-weight:800;">+' + totalLol.toFixed(2).replace(/\.00$/, '') + ' LOL rebate</span></div>' +
          (page === 'checkout'
            ? '<button type="button" class="p29-btn p29-btn--primary" data-p33-submit-demo-order>Place Demo Order ($' + leavesWallet.toFixed(2) + ')</button>'
            : '<a class="p29-btn p29-btn--primary" href="../checkout/' + vf + '">Continue to Demo Checkout →</a>') +
        '</div>' +
      '</div>';
  }

  // --- Global Capture-Phase Click Delegation (runs before preview.js #review48 fallback) ---
  document.addEventListener('click', (ev) => {
    const t = ev.target;
    if (!t || !t.closest) return;

    // 1. Persona modal triggers
    const openPersona = t.closest('[data-p29-open-personas], [data-act="demo.people"], .w-walletbtn[data-act="wal.open"]');
    if (openPersona) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      openPersonaModal();
      return;
    }

    // 1b. Phone "For you" drawer toggle (Pass 30)
    const forYou = t.closest('[data-p29-toggle-foryou]');
    if (forYou) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      phoneForYouOpen = !phoneForYouOpen;
      const bar = document.getElementById('p29-home-bar');
      const st = loadState();
      if (bar) renderHomePersonalizationBar(bar, PERSONAS[st.personaId] || PERSONAS.guest);
      return;
    }

    // 2. Disconnect button
    const disc = t.closest('[data-p29-disconnect]');
    if (disc) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      setPersona('guest');
      return;
    }

    // 3. Add single coin to cart (Pass 29 buttons AND existing tile + buttons!)
    const addBtn = t.closest('[data-p29-add]');
    if (addBtn) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      addToCart(addBtn.dataset.p29Add, Number(addBtn.dataset.p29Usd || 25));
      return;
    }

    const tilePlus = t.closest('button[data-act="addUsd"][data-a]');
    if (tilePlus) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      const parts = String(tilePlus.dataset.a).split(':');
      const cid = parts[0];
      const selAmt = document.querySelector('select[data-on="amt"]');
      const usd = selAmt ? Number(selAmt.value || 25) : Number(parts[1] || 25);
      addToCart(cid, usd);
      return;
    }

    // 4. Add 3-pack to cart
    const packBtn = t.closest('[data-p29-add-pack]');
    if (packBtn) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      const ids = String(packBtn.dataset.p29AddPack).split(',').filter(Boolean);
      addPackToCart(ids, Number(packBtn.dataset.p29Usd || 25));
      return;
    }

    // 5. Cart controls
    const clearBtn = t.closest('[data-p29-clear-cart]');
    if (clearBtn) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      const st = loadState();
      st.cart = [];
      saveState(st);
      showToast('Cleared Demo cart');
      return;
    }
    const incBtn = t.closest('[data-p29-cart-inc]');
    if (incBtn) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      addToCart(incBtn.dataset.p29CartInc, 25);
      return;
    }
    const remBtn = t.closest('[data-p29-cart-rem]');
    if (remBtn) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      const st = loadState();
      st.cart = st.cart.filter((x) => x.id !== remBtn.dataset.p29CartRem);
      saveState(st);
      return;
    }
  }, true);

  // --- Boot & State Reactivity ---

  // Pass 32: Home swaps in store/store.css and removes the original <link> tags (pass29.css included)
  // after this script boots, which left the Connect wallet modal as an unstyled browser dialog.
  // Keep a critical inline copy of the modal/toast rules, and re-attach pass29.css whenever it is removed.
  const P29_CRITICAL_CSS = [
    'dialog#p29-persona-modal.p29-modal{padding:0;border:1px solid #e3ded2;border-radius:20px;background:#fbfaf6;color:#1b1a1f;max-width:560px;width:calc(100vw - 24px);max-height:calc(100dvh - 32px);box-shadow:0 24px 60px rgba(0,0,0,.28);margin:auto;font-family:Figtree,system-ui,-apple-system,sans-serif}',
    'dialog#p29-persona-modal.p29-modal::backdrop{background:rgba(20,19,25,.58);backdrop-filter:blur(3px)}',
    'dialog#p29-persona-modal .p29-modal__in{padding:18px}',
    'dialog#p29-persona-modal .p29-modal__head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}',
    'dialog#p29-persona-modal .p29-modal__head h2{margin:0;font-family:Bricolage,Figtree,sans-serif;font-size:19px;font-weight:800}',
    'dialog#p29-persona-modal .p29-persona-list{display:flex;flex-direction:column;gap:8px}',
    'dialog#p29-persona-modal .p29-persona-opt{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;text-align:left;padding:12px;border-radius:14px;border:1.5px solid #dddad3;background:#fbfaf6;color:#1b1a1f;cursor:pointer;font:inherit}',
    'dialog#p29-persona-modal .p29-persona-opt.is-selected{border-color:#e5203f;background:rgba(229,32,63,.06)}',
    'dialog#p29-persona-modal .p29-persona-opt__title{font-weight:800;font-size:14px;display:flex;align-items:center;gap:6px;flex-wrap:wrap}',
    'dialog#p29-persona-modal .p29-persona-opt__sub{font-size:12px;color:#5a5762;margin-top:2px}',
    'dialog#p29-persona-modal .p29-pill{display:inline-flex;align-items:center;padding:2px 7px;border-radius:999px;background:#f3f0ea;color:#1b1a1f;font-size:11px;font-weight:700}',
    'dialog#p29-persona-modal .p29-pill--violet{background:rgba(111,75,215,.12);color:#6f4bd7}',
    'dialog#p29-persona-modal .p29-btn{display:inline-flex;align-items:center;justify-content:center;padding:6px 11px;border-radius:999px;border:1px solid #dddad3;background:#fbfaf6;color:#1b1a1f;font-size:12px;font-weight:700;cursor:pointer;line-height:1.2}',
    'dialog#p29-persona-modal .p29-btn--sm{padding:4px 9px;font-size:11.5px}',
    'dialog#p29-persona-modal .p29-btn--primary{background:#e5203f;border-color:#e5203f;color:#fff}',
    '.p29-toast{position:fixed;left:50%;bottom:22px;transform:translateX(-50%) translateY(16px);background:#1b1a1f;color:#fbfaf6;padding:8px 14px;border-radius:999px;font:700 12.5px/1.25 Figtree,system-ui,sans-serif;opacity:0;pointer-events:none;z-index:9999;white-space:nowrap}',
    '.p29-toast.is-show{opacity:1;transform:translateX(-50%) translateY(0)}',
    '.p29-toast.p29-toast--placed{top:var(--p29-toast-top,auto);bottom:auto}'
  ].join('\n');

  function pass29CssHref() {
    const tag = document.querySelector('script[src*="pass29.js"]');
    if (tag && tag.src) return tag.src.replace(/pass29\.js.*$/, 'css/pass29.css');
    return '../../assets/css/pass29.css';
  }

  function ensureCss() {
    if (!document.getElementById('p29-critical-css')) {
      const st = document.createElement('style');
      st.id = 'p29-critical-css';
      st.textContent = P29_CRITICAL_CSS;
      (document.head || document.documentElement).appendChild(st);
    }
    const links = document.querySelectorAll('link[href*="pass29.css"]');
    const loaded = Array.from(links).some((l) => !l.disabled);
    if (!loaded) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = pass29CssHref();
      link.setAttribute('data-p29-css', 'reattached');
      (document.head || document.documentElement).appendChild(link);
    }
  }

  function watchCss() {
    if (!document.head || window.__p29CssWatch) return;
    window.__p29CssWatch = true;
    new MutationObserver(() => ensureCss()).observe(document.head, { childList: true });
    // The Home swap can also land after late hydration; re-check a few times.
    [120, 400, 1000, 2200].forEach((ms) => setTimeout(ensureCss, ms));
  }

  function syncAll() {
    ensureCss();
    watchCss();
    const state = loadState();
    syncHeader(state);
    syncHomePage(state);
    syncCartPage(state);
  }

  window.addEventListener('wl:state', syncAll);
  window.addEventListener('storage', (e) => { if (e.key === STORAGE_KEY) syncAll(); });

  const boot = () => {
    ensureCss();
    syncAll();
    initCoinDeepPage();
    initWalletPage();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  // --- Pass 31: Enforce flagship volume-first ordering on hydrated Home shelves ---
  function applyPass31HomeOrder() {
    if (!location.pathname.includes('/home/')) return;
    const reorderContainer = (container, orderIds) => {
      if (!container) return;
      const cards = [...container.querySelectorAll(':scope > article[data-coin]')];
      if (cards.length < 2) return;
      const byId = new Map(cards.map((c) => [c.dataset.coin, c]));
      const desired = [];
      const used = new Set();
      for (const id of orderIds) {
        if (byId.has(id) && !used.has(id)) { desired.push(byId.get(id)); used.add(id); }
      }
      for (const c of cards) {
        if (!used.has(c.dataset.coin)) { desired.push(c); used.add(c.dataset.coin); }
      }
      const currentIds = cards.map((c) => c.dataset.coin).join(',');
      const desiredIds = desired.map((c) => c.dataset.coin).join(',');
      if (currentIds !== desiredIds) {
        desired.forEach((el) => container.appendChild(el)); container.scrollLeft = 0;
      }
    };
    const hero = document.querySelector('section.p-picks');
    if (hero) reorderContainer(hero, ['bitcoin', 'ethereum', 'solana', 'ethena', 'ondo-finance']);
    document.querySelectorAll('section.w-row').forEach((sec) => {
      const h = (sec.querySelector('h2,h3')?.textContent || '').trim();
      const track = sec.querySelector('.w-row__track');
      if (!track) return;
      if (/Popular now/i.test(h)) {
        reorderContainer(track, ['bitcoin', 'ethereum', 'solana', 'pepe', 'chainlink', 'aave', 'pump-fun', 'skyai', 'venice-token', 'aerodrome-finance']);
      } else if (/Most swapped in 24 hours/i.test(h)) {
        reorderContainer(track, ['pepe', 'chainlink', 'aave', 'pump-fun', 'skyai', 'venice-token', 'jupiter-exchange-solana', 'dgrid-ai', 'virtual-protocol', 'pancakeswap-token', 'useless-3', 'collector-crypt']);
      }
    });
  }
  // --- Pass 33: Extra Click Handlers (Category data-act="add", coin.add, direct, pt.buy, Sell, Expand Map, Demo Order) ---
  document.addEventListener('click', (ev) => {
    const t = ev.target;
    if (!t || !t.closest) return;

    const expandBtn = t.closest('[data-p33-expand-map]');
    if (expandBtn) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      const wrap = expandBtn.closest('.p33-bubble-wrap');
      if (wrap) {
        const exp = wrap.classList.toggle('is-expanded');
        expandBtn.textContent = exp ? 'Close map' : 'Expand map';
      }
      return;
    }

    const sellBtn = t.closest('[data-p33-sell]');
    if (sellBtn) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      addToCart(sellBtn.dataset.p33Sell, Number(sellBtn.dataset.p33Usd || 25), 'sell');
      return;
    }

    const submitOrder = t.closest('[data-p33-submit-demo-order]');
    if (submitOrder) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      const st = loadState();
      const count = st.cart.length;
      st.cart = [];
      saveState(st);
      syncAll();
      showToast('Demo order filled (' + count + ' item' + (count === 1 ? '' : 's') + ') · LOL rebate credited');
      return;
    }

    const catAdd = t.closest('button[data-act="add"][data-a], button[data-act="coin.add"][data-a]');
    if (catAdd) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      const parts = String(catAdd.dataset.a).split(':');
      addToCart(parts[0], Number(parts[1] || 25), 'buy');
      return;
    }

    const directBtn = t.closest('button[data-act="direct"][data-a], button[data-act="pt.buy"][data-a]');
    if (directBtn) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      const parts = String(directBtn.dataset.a).split(':');
      const side = directBtn.dataset.p33Side === 'sell' ? 'sell' : 'buy';
      addToCart(parts[0], Number(parts[1] || 25), side);
      return;
    }
  }, true);

  // --- Pass 33: Perps Unified Crimson Header & Upgraded Order Box UX ---
  function initPerpsPage() {
    if (!location.pathname.includes('/perps')) return;
    const vf = viewFile();
    const st = loadState();
    const p = PERSONAS[st.personaId] || PERSONAS.guest;
    const top = document.querySelector('header.top48');
    if (top && !top.querySelector('.p33-perps-tools')) {
      const tools = document.createElement('div');
      tools.className = 'p33-perps-tools';
      tools.innerHTML =
        '<a class="p33-perps-pill" href="../search/' + vf + '">Search</a>' +
        '<a class="p33-perps-pill" href="../lol/' + vf + '">Earn LOL</a>' +
        '<button type="button" class="p33-perps-pill p33-perps-pill--dark" data-p29-open-personas>' + (p.id === 'guest' ? 'Connect wallet' : esc(p.badge)) + '</button>' +
        '<a class="p33-perps-pill" href="../cart/' + vf + '">Cart (' + st.cart.length + ')</a>';
      top.appendChild(tools);
    }

    // Upgrade Perps Order Box: High-contrast Long/Short + Collateral & Quick-Size Pills ABOVE Leverage Slider
    const lev = document.querySelector('section.lev48');
    if (lev && !document.getElementById('p33-perps-controls')) {
      let side = 'long';
      let collateral = 100;
      const range = lev.querySelector('input[type="range"]');
      const getLev = () => (range ? Number(range.value || 5) : 5);
      const availUsd = p.id === 'guest' ? 4140 : p.totalUsd;

      // Sync Available / Total equity to active persona
      const cashStrongs = document.querySelectorAll('.cash48 strong');
      if (cashStrongs.length >= 2 && p.id !== 'guest') {
        cashStrongs[0].textContent = '$' + Math.round(p.totalUsd * 0.7).toLocaleString() + '.00';
        cashStrongs[1].textContent = '$' + p.totalUsd.toLocaleString() + '.00';
      }

      const wrap = document.createElement('div');
      wrap.id = 'p33-perps-controls';
      wrap.innerHTML =
        '<div class="p33-side-seg" role="group" aria-label="Trade direction">' +
          '<button type="button" class="p33-side-btn is-long is-active" data-p33-pside="long">Long BTC</button>' +
          '<button type="button" class="p33-side-btn is-short" data-p33-pside="short">Short BTC</button>' +
        '</div>' +
        '<div class="p33-collat-box">' +
          '<div class="p33-collat-row"><label for="p33-collat-in"><b>Collateral (USD)</b></label><input id="p33-collat-in" class="p33-collat-input" type="number" min="10" step="10" value="100"></div>' +
          '<div class="p33-quick-pills">' +
            '<button type="button" class="p33-quick-pill" data-p33-q="50">$50</button>' +
            '<button type="button" class="p33-quick-pill is-active" data-p33-q="100">$100</button>' +
            '<button type="button" class="p33-quick-pill" data-p33-q="250">$250</button>' +
            '<button type="button" class="p33-quick-pill" data-p33-q="half">50%</button>' +
          '</div>' +
          '<div class="p33-order-preview" id="p33-perps-preview"></div>' +
        '</div>';
      lev.parentElement.insertBefore(wrap, lev);

      const input = wrap.querySelector('#p33-collat-in');
      const prevEl = wrap.querySelector('#p33-perps-preview');
      const updatePreview = () => {
        const L = getLev();
        const notional = roundCents(collateral * L);
        const fee = roundCents(notional * 0.0005);
        const lol = roundCents((collateral / 100) * 25);
        prevEl.innerHTML =
          '<span>' + (side === 'long' ? 'Long' : 'Short') + ' <strong>$' + notional.toLocaleString() + '</strong> (' + L + '×)</span>' +
          '<span>Mark <strong>$46,764</strong> · +' + lol + ' LOL</span>';
      };
      wrap.addEventListener('click', (ev) => {
        const sb = ev.target.closest('[data-p33-pside]');
        if (sb) {
          ev.preventDefault();
          ev.stopPropagation();
          side = sb.dataset.p33Pside;
          wrap.querySelectorAll('[data-p33-pside]').forEach((x) => x.classList.toggle('is-active', x === sb));
          updatePreview();
          return;
        }
        const qb = ev.target.closest('[data-p33-q]');
        if (qb) {
          ev.preventDefault();
          ev.stopPropagation();
          collateral = qb.dataset.p33Q === 'half' ? Math.round(availUsd * 0.5) : Number(qb.dataset.p33Q);
          input.value = String(collateral);
          wrap.querySelectorAll('[data-p33-q]').forEach((x) => x.classList.toggle('is-active', x === qb));
          updatePreview();
        }
      });
      input.addEventListener('input', () => {
        collateral = Math.max(10, Number(input.value) || 10);
        updatePreview();
      });
      if (range) range.addEventListener('input', updatePreview);
      updatePreview();
    }
  }

  // --- Pass 33: Live iVOL / VOL Receipt Math & 10% Vault Cap ---
  function initPerpTokenReceipt() {
    const isIvol = location.pathname.includes('/ivol/');
    const isVol = location.pathname.includes('/vol/');
    if (!isIvol && !isVol) return;
    const coinId = isVol ? 'pt-vol' : 'pt-ivol';
    const coin = COINS[coinId];
    const maxUsd = Math.floor(coin.vaultUsd * 0.10 * 100) / 100;

    const recalc = (rawAmt) => {
      const amt = Math.min(maxUsd, Math.max(10, Number(rawAmt) || 25));
      const depFee = roundCents(amt * 0.001);
      const netBridge = 0.38;
      const reserve = 0.50;
      const shopFee = Math.round(amt * 0.0025 * 10000) / 10000;
      const leaves = roundCents(amt + depFee + netBridge + reserve + shopFee);
      const lol = roundCents((amt / 100) * 50);
      const shares = Math.round(amt / coin.price);
      const minShares = Math.round(shares * 0.985);

      const setField = (sel, txt) => { const el = document.querySelector(sel); if (el) el.textContent = txt; };
      setField('[data-field="ivol.is-sum.1"]', shares.toLocaleString() + ' ' + coin.sym);
      setField('[data-field="ivol.w-bill.11"]', minShares.toLocaleString());
      setField('[data-field="ivol.w-bill.14"]', '$' + (amt * 0.001).toFixed(3));
      setField('[data-field="ivol.w-bill.17"]', '$' + shopFee.toFixed(4));
      setField('[data-field="ivol.w-bill.19"]', '+' + lol.toFixed(2).replace(/\.00$/, ''));
      setField('[data-field="ivol.w-bill.20"]', '$' + leaves.toFixed(2));
      document.querySelectorAll('[data-act="pt.buy"], [data-act="addUsd"]').forEach((b) => {
        if (String(b.dataset.a || '').startsWith(coinId)) b.dataset.a = coinId + ':' + amt;
      });
    };

    recalc(25);
    document.addEventListener('input', (ev) => {
      const inp = ev.target.closest('input[type="number"], input[inputmode="decimal"], input[data-on="amt"]');
      if (inp) recalc(inp.value);
    });
    document.addEventListener('click', (ev) => {
      const preset = ev.target.closest('button[data-act="pt.amt"], button[data-amt]');
      if (preset) {
        ev.preventDefault();
        ev.stopPropagation();
        const val = Number(preset.dataset.amt || String(preset.dataset.a || '').replace(/[^0-9.]/g, '') || preset.textContent.replace(/[^0-9.]/g, ''));
        if (val > 0) recalc(val);
      }
    }, true);
  }

  // --- Pass 33: Dedupe Adjacent Category Shelves (Deep pools vs One-day pool leaders) ---
  function initCategoryDedupe() {
    if (!location.pathname.includes('/category/')) return;
    const rows = [...document.querySelectorAll('section.w-row')];
    const seenPrev = new Set();
    for (const sec of rows) {
      const h = (sec.querySelector('h2,h3')?.textContent || '').trim();
      const cards = [...sec.querySelectorAll('article.p-tile[data-coin]')];
      if (/One-day pool leaders/i.test(h)) {
        cards.forEach((c) => seenPrev.add(c.dataset.coin));
      } else if (/Deep pools/i.test(h) && seenPrev.size > 0) {
        let removed = 0;
        cards.forEach((c) => {
          if (seenPrev.has(c.dataset.coin) && cards.length - removed > 4) {
            c.remove();
            removed++;
          }
        });
      }
    }
  }

  // Run Home Order synchronously once (no 180ms/600ms flicker timers!) + Pass 33 page initializers
  const runPass33Boot = () => {
    syncHeader(loadState());
    if (location.pathname.includes('/home/')) applyPass31HomeOrder();
    initPerpsPage();
    initPerpTokenReceipt();
    initCategoryDedupe();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', runPass33Boot);
  else runPass33Boot();
  window.addEventListener('load', () => syncHeader(loadState()));
})();
