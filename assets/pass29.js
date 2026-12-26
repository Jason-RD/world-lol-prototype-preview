/* world.lol Pass 32 (built on Pass 31) — Token Quality & Ordering Audit, Clean Wallet Cluster & Copy Toast, Deep Token Pages & Personalization */
(() => {
  'use strict';

  const STORAGE_KEY = 'wl_p29_state_v1';
  const isPhone = () => location.pathname.includes('/phone.html') || innerWidth < 720;
  const viewFile = () => (isPhone() ? 'phone.html' : 'desktop.html');
  const rootPrefix = () => '../../assets/';

  // --- Catalog of featured tokens (matching assets/logos/<id>.webp) ---
  // --- Canonical 738-Asset Product Registry (Single Source of Truth, Pass 34) ---
  const CATALOG = window.WL_CATALOG || { coins: {}, bySym: {}, perps: {} };
  const COINS = Object.assign({
    ethereum: { id: 'ethereum', sym: 'ETH', name: 'Ethereum', chain: 'Ethereum', dex: 'Uniswap', price: 1499.62, move24h: 2.12, logo: 'ethereum.webp', isPerp: false, isMeme: false, feeRate: 0.0025, sector: 'blue_chip', vol24h: '$11.6B', pool: '$245.3M', mcap: '$183.45B', rank: 2, sellStatus: 'Demo · swap-sim verified' },
    bitcoin: { id: 'bitcoin', sym: 'BTC', name: 'Bitcoin', chain: 'Ethereum', dex: 'Uniswap', price: 46764.00, move24h: 3.29, logo: 'bitcoin.webp', isPerp: false, isMeme: false, feeRate: 0.0025, sector: 'blue_chip', vol24h: '$34.3B', pool: '$207.7M', mcap: '$941.09B', rank: 1, sellStatus: 'Demo · swap-sim verified' },
    solana: { id: 'solana', sym: 'SOL', name: 'Solana', chain: 'Solana', dex: 'Jupiter', price: 58.57, move24h: 2.32, logo: 'solana.webp', isPerp: false, isMeme: false, feeRate: 0.0025, sector: 'blue_chip', vol24h: '$5.82B', pool: '$48.0M', mcap: '$34.94B', rank: 3, sellStatus: 'Demo · swap-sim verified' },
    'pt-ivol': { id: 'pt-ivol', sym: 'iVOL', name: '6× long BTC · iVOL', leverageLabel: '6× long BTC', chain: 'HyperEVM', dex: 'Ensemble Vault', price: 0.0225, move24h: 3.8, sinceSep30Pct: -99.2, sinceSep30Start: 2.90, logo: 'bitcoin.webp', isPerp: true, isMeme: false, feeRate: 0.0025, sector: 'perp_token', vaultUsd: 38800, freeCashUsd: 11200, capUsd: 3880, vol24h: '$420K', pool: '$38.8K vault', mcap: '$38.8K vault', rank: 101, sellStatus: 'Demo · Ensemble ERC-4626' },
    'pt-vol': { id: 'pt-vol', sym: 'VOL', name: '6× short BTC · VOL', leverageLabel: '6× short BTC', chain: 'HyperEVM', dex: 'Ensemble Vault', price: 8.14, move24h: -7.2, navStart24h: 8.77, logo: 'bitcoin.webp', isPerp: true, isMeme: false, feeRate: 0.0025, sector: 'perp_token', vaultUsd: 24500, freeCashUsd: 8900, capUsd: 2450, vol24h: '$310K', pool: '$24.5K vault', mcap: '$24.5K vault', rank: 102, sellStatus: 'Demo · Ensemble ERC-4626' },
    'pt-bear': { id: 'pt-bear', sym: 'BEAR', name: '2× short BTC+ETH+SOL · BEAR', leverageLabel: '2× short BTC+ETH+SOL', chain: 'HyperEVM', dex: 'Ensemble Vault', price: 6.8468, move24h: -4.1, logo: 'bitcoin.webp', isPerp: true, isMeme: false, feeRate: 0.0025, sector: 'perp_token', vaultUsd: 31200, freeCashUsd: 10400, capUsd: 3120, vol24h: '$240K', pool: '$31.2K vault', mcap: '$31.2K vault', rank: 103, sellStatus: 'Demo · Ensemble ERC-4626' },
    'pt-bull': { id: 'pt-bull', sym: 'BULL', name: '2× long BTC+ETH+SOL · BULL', leverageLabel: '2× long BTC+ETH+SOL', chain: 'HyperEVM', dex: 'Ensemble Vault', price: 11.42, move24h: 5.4, logo: 'bitcoin.webp', isPerp: true, isMeme: false, feeRate: 0.0025, sector: 'perp_token', vaultUsd: 42000, freeCashUsd: 14500, capUsd: 4200, vol24h: '$380K', pool: '$42.0K vault', mcap: '$42.0K vault', rank: 104, sellStatus: 'Demo · Ensemble ERC-4626' },
    'pt-ibear': { id: 'pt-ibear', sym: 'iBEAR', name: '3× short BTC+ETH+SOL · iBEAR', leverageLabel: '3× short BTC+ETH+SOL', chain: 'HyperEVM', dex: 'Ensemble Vault', price: 4.18, move24h: -6.3, logo: 'bitcoin.webp', isPerp: true, isMeme: false, feeRate: 0.0025, sector: 'perp_token', vaultUsd: 19600, freeCashUsd: 6800, capUsd: 1960, vol24h: '$190K', pool: '$19.6K vault', mcap: '$19.6K vault', rank: 105, sellStatus: 'Demo · Ensemble ERC-4626' },
    'pt-ibull': { id: 'pt-ibull', sym: 'iBULL', name: '3× long BTC+ETH+SOL · iBULL', leverageLabel: '3× long BTC+ETH+SOL', chain: 'HyperEVM', dex: 'Ensemble Vault', price: 9.85, move24h: 7.9, logo: 'bitcoin.webp', isPerp: true, isMeme: false, feeRate: 0.0025, sector: 'perp_token', vaultUsd: 26400, freeCashUsd: 9200, capUsd: 2640, vol24h: '$275K', pool: '$26.4K vault', mcap: '$26.4K vault', rank: 106, sellStatus: 'Demo · Ensemble ERC-4626' },
  }, CATALOG.coins || {});

  function resolveCoin(idOrSym) {
    if (!idOrSym) return null;
    const raw = String(idOrSym).trim();
    const low = raw.toLowerCase();
    if (COINS[raw]) return COINS[raw];
    if (COINS[low]) return COINS[low];
    const mapped = (CATALOG.bySym || {})[low];
    if (mapped && COINS[mapped]) return COINS[mapped];
    const alias = { btc: 'bitcoin', eth: 'ethereum', sol: 'solana', hype: 'hyperliquid', wif: 'dogwifcoin', ivol: 'pt-ivol', vol: 'pt-vol', bear: 'pt-bear', bull: 'pt-bull', ibear: 'pt-ibear', ibull: 'pt-ibull', usdc: 'usd-coin' }[low];
    if (alias && COINS[alias]) return COINS[alias];
    return null;
  }

  // --- 7 Reconciled Shopper Personas + Guest (Pass 34) ---
  const PERSONAS = {
    guest: {
      id: 'guest',
      name: 'Guest (Disconnected)',
      shortName: 'Connect wallet',
      badge: 'Connect wallet',
      handle: 'No wallet connected',
      addr: '',
      totalUsd: 0,
      cashUsd: 0,
      chains: [],
      walletId: 'w-smart-1',
      tagline: 'Default world.lol storefront — browse freely without connecting.',
      rowOrder: ['home:popular', 'home:ptoks', 'home:trios', 'home:memes', 'home:bubbles', 'home:whale', 'home:blue'],
      holdings: [],
      unowned: [],
      pack: null,
      perpPitch: null,
    },
    defi_whale: {
      id: 'defi_whale',
      name: 'Multi-Chain DeFi Whale',
      shortName: 'DeFi Whale · $145k',
      badge: 'DeFi Whale · $145k',
      handle: 'whale-multi.demo',
      tagline: 'Multi-chain DeFi whale holding $145k across Ethereum, Solana, and Arbitrum.',
      rowOrder: ['home:whale', 'home:ptoks', 'home:blue', 'home:popular', 'home:trios', 'home:bubbles', 'home:memes'],
      addr: '0xDEMO9A41f82C0d1E33b7720a4E1B59c8021F44dE',
      walletId: 'p-defi_whale',
      totalUsd: 145000,
      cashUsd: 25000,
      chains: ['Ethereum', 'Solana', 'Arbitrum'],
      holdings: [
        { id: 'ethereum', usd: 80000 },
        { id: 'solana', usd: 40000 },
        { id: 'chainlink', usd: 25000 },
      ],
      unowned: ['aave', 'venice-token', 'ethena', 'pt-vol'],
      pack: {
        title: 'Whale DeFi 3-Pack',
        subtitle: 'Add AAVE, VVV, and ENA across chains in one cart.',
        coins: ['aave', 'venice-token', 'ethena'],
        usdEach: 100,
      },
      perpPitch: {
        coinId: 'pt-vol',
        page: 'vol',
        title: 'Partial spot hedge with VOL (6× short BTC)',
        body: '6× short BTC Perp Token · 10% vault cap ($2,450 max = $14,700 notional BTC hedge). 0.25% shop fee · 2× LOL on buys, 1× on sells.',
      },
    },
    sol_degen: {
      id: 'sol_degen',
      name: 'Solana Meme Degen',
      shortName: 'Solana Degen · $14.8k',
      badge: 'Solana Degen · $14.8k',
      handle: '@sol_sniper.demo',
      addr: '7xDEMO9vL2mN8cW4qT6yB1zF3hJ5dS8uV2aE9mQe',
      totalUsd: 14820,
      cashUsd: 10374,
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
      unowned: ['skyai', 'virtual-protocol', 'collector-crypt', 'dogwifcoin'],
      pack: {
        title: 'Solana & Base Momentum 3-Pack',
        subtitle: '3 popping coins you do not own yet — one checkout, zero manual bridging.',
        coins: ['skyai', 'virtual-protocol', 'collector-crypt'],
        usdEach: 25,
      },
      perpPitch: {
        coinId: 'pt-ivol',
        title: 'Like high-beta movers? Try iVOL (6× long BTC)',
        body: 'One spot token with 6× long BTC exposure — no margin account. 0.25% shop fee · 2× LOL on buys, 1× on sells.',
        page: 'ivol',
      },
    },
    blue_chip: {
      id: 'blue_chip',
      name: 'Blue-Chip ETH/BTC Accumulator',
      shortName: 'Blue-Chip · $86.4k',
      badge: 'Blue-Chip · $86.4k',
      handle: 'bluechip.demo',
      addr: '0xDEMO84Fa91C02e7B4D3a6E19f08A5c21B7d4E902',
      totalUsd: 86400,
      cashUsd: 18500,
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
        title: 'Hedge BTC drawdowns with VOL (6× short BTC)',
        body: 'VOL is a 6× short BTC Perp Token (10% vault cap $2,450 = $14,700 notional offset). 0.25% shop fee · 2× LOL on buys, 1× on sells.',
        page: 'vol',
      },
    },
    perps_trader: {
      id: 'perps_trader',
      name: 'Perps & Leveraged Trader',
      shortName: 'Perps Desk · $31.2k',
      badge: 'Perps Desk · $31.2k',
      handle: 'perp_desk.demo',
      addr: '0xDEMO3bE9441fA29C70eD5521b8A6C09e12F8a112',
      totalUsd: 31250,
      cashUsd: 10374,
      chains: ['HyperEVM', 'Arbitrum', 'Solana'],
      walletId: 'p-perps_trader',
      tagline: 'Active trader rotating between Ensemble Perp Tokens (29% of stack), Hyperliquid perps, and momentum.',
      rowOrder: ['home:ptoks', 'home:whale', 'home:popular', 'home:bubbles', 'home:trios', 'home:blue', 'home:memes'],
      holdings: [
        { id: 'pt-ivol', usd: 2400 },
        { id: 'pt-vol', usd: 6800 },
        { id: 'solana', usd: 8050 },
        { id: 'ethereum', usd: 7500 },
        { id: 'ethena', usd: 6500 },
      ],
      unowned: ['pt-ibear', 'pt-bull', 'virtual-protocol', 'pump-fun'],
      pack: {
        title: 'Active Trader 3-Pack',
        subtitle: 'Pair VIRTUAL, PUMP, and HYPE momentum in one cross-chain order.',
        coins: ['virtual-protocol', 'pump-fun', 'hyperliquid'],
        usdEach: 50,
      },
      perpPitch: {
        coinId: 'pt-ivol',
        title: 'Top up iVOL or rotate into iBEAR / BULL',
        body: 'You hold $2,400 in iVOL (10% vault cap $3,880 — $1,480 room left). 0.25% shop fee · 2× LOL on buys, 1× on sells.',
        page: 'ivol',
      },
    },
    dry_powder_stables: {
      id: 'dry_powder_stables',
      name: 'Dry-Powder Stables',
      shortName: 'Stables · $18.5k',
      badge: 'Stables · $18.5k',
      handle: 'stables.demo',
      addr: '0xDEMO55Ac12D9b4E88110F3c6E29a47B10c84D219',
      totalUsd: 18500,
      cashUsd: 18500,
      chains: ['Base', 'Ethereum'],
      walletId: 'p-dry_powder_stables',
      tagline: 'Sitting in $18.5k USDC waiting to deploy cleanly into blue chips and starter packs.',
      rowOrder: ['home:popular', 'home:trios', 'home:blue', 'home:whale', 'home:ptoks', 'home:bubbles', 'home:memes'],
      holdings: [
        { id: 'usd-coin', usd: 18500 },
      ],
      unowned: ['bitcoin', 'ethereum', 'solana', 'ondo-finance'],
      pack: {
        title: 'Deploy Cash Blue-Chip 3-Pack',
        subtitle: 'Deploy $150 across BTC, ETH, and SOL in one checkout.',
        coins: ['bitcoin', 'ethereum', 'solana'],
        usdEach: 50,
      },
      perpPitch: {
        coinId: 'pt-vol',
        title: 'Optional hedge: VOL (6× short BTC)',
        body: '6× short BTC Perp Token for directional hedges. 0.25% shop fee · 2× LOL on buys, 1× on sells.',
        page: 'vol',
      },
    },
    active_multi_chain: {
      id: 'active_multi_chain',
      name: 'Active Multi-Chain Trader',
      shortName: 'Multi-Chain · $28.4k',
      badge: 'Multi-Chain · $28.4k',
      handle: 'multichain.demo',
      addr: '0xDEMO77Be40A1c9F3208dB6e145C2a910F4e83C12',
      totalUsd: 28400,
      cashUsd: 8200,
      chains: ['Ethereum', 'Solana', 'Base', 'HyperEVM'],
      walletId: 'p-active_multi_chain',
      tagline: 'Balanced trader active across Ethereum, Solana, Base, and HyperEVM.',
      rowOrder: ['home:popular', 'home:whale', 'home:ptoks', 'home:trios', 'home:blue', 'home:bubbles', 'home:memes'],
      holdings: [
        { id: 'ethereum', usd: 9200 },
        { id: 'solana', usd: 7400 },
        { id: 'hyperliquid', usd: 6200 },
        { id: 'uniswap', usd: 5600 },
      ],
      unowned: ['aave', 'ondo-finance', 'ethena', 'dogwifcoin'],
      pack: {
        title: 'Multi-Chain DeFi 3-Pack',
        subtitle: 'Add AAVE, ONDO, and ENA in a single unified cart.',
        coins: ['aave', 'ondo-finance', 'ethena'],
        usdEach: 50,
      },
      perpPitch: {
        coinId: 'pt-bull',
        title: 'Try BULL (2× long BTC+ETH+SOL)',
        body: 'Multi-asset 2× long Perp Token on HyperEVM. 0.25% shop fee · 2× LOL on buys, 1× on sells.',
        page: 'perp-tokens',
      },
    },
    newcomer: {
      id: 'newcomer',
      name: 'Fresh $250 Newcomer',
      shortName: 'Newcomer · $250',
      badge: 'Newcomer · $250',
      handle: 'new_shopper.demo',
      addr: '0xDEMO19C208Ab714eF5D289cA301B449fE62D8a90',
      totalUsd: 250,
      cashUsd: 250,
      chains: ['Base'],
      walletId: 'p-newcomer',
      tagline: 'First $250 on Base USDC — wants simple 3-packs, major coins, and zero bridging headaches.',
      rowOrder: ['home:trios', 'home:blue', 'home:popular', 'home:whale', 'home:ptoks', 'home:bubbles', 'home:memes'],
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
      perpPitch: null,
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
      supplyShare: 2.8,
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
      addr: '0xDEMO88e6A0c2dDD26FEEb64F039a2c41296FcB3f',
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
      addr: '0xDEMO28C6c06298d514Db089934071355E5743bf2',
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
      addr: '0xDEMOde0B295669a9FD93d5F28D9Ec85E40f4cb69',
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

  function mirrorToShopStore(state) {
    try {
      const raw = JSON.parse(localStorage.getItem('world-lol-demo-r4') || '{}') || {};
      raw.cart = (state.cart || []).filter((i) => (i.side || 'buy') === 'buy').map((i) => ({ id: i.id, usd: i.usd }));
      localStorage.setItem('world-lol-demo-r4', JSON.stringify(raw));
    } catch (_) {}
  }

  function saveState(state) {
    try {
      const cartsByPersona = { ...(state.cartsByPersona || {}), [state.personaId]: state.cart || [] };
      const payload = {
        personaId: state.personaId,
        cart: state.cart || [],
        cartsByPersona,
        balances: state.balances || {},
        orders: state.orders || [],
        lolEarned: state.lolEarned || 0,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      mirrorToShopStore(payload);
    } catch (_) {}
  }

  function roundCents(n) {
    return Math.round((Number(n) || 0) * 100) / 100;
  }

  function getPersonaCash(state, personaId) {
    const p = PERSONAS[personaId || state.personaId] || PERSONAS.guest;
    if (p.id === 'guest') return 0;
    if (state.balances && typeof state.balances[p.id] === 'number') return state.balances[p.id];
    return typeof p.cashUsd === 'number' ? p.cashUsd : p.totalUsd;
  }

  function getPersonaHoldingUsd(personaId, coinId) {
    const p = PERSONAS[personaId] || PERSONAS.guest;
    const h = (p.holdings || []).find((x) => x.id === coinId);
    return h ? h.usd : 0;
  }

  function calcItemEconomics(item) {
    const usd = Math.max(0, Number(item.usd) || 0);
    const coin = resolveCoin(item.id) || {};
    const isPerp = Boolean(item.isPerp || coin.isPerp);
    const isMeme = !isPerp && Boolean(coin.isMeme || item.sector === 'meme' || coin.sector === 'meme');
    const side = item.side === 'sell' ? 'sell' : 'buy';
    if (isPerp) {
      const rawFeeUsd = usd * 0.0025;
      const netBridge = 0.38;
      const reserve = side === 'buy' ? 0.50 : 0;
      const lol = roundCents((usd / 100) * (side === 'sell' ? 25 : 50));
      return { feeRate: 0.0025, rawFeeUsd, feeUsd: roundCents(rawFeeUsd), extraRouteUsd: roundCents(netBridge + reserve), lol };
    }
    if (isMeme) {
      const rawFeeUsd = usd * 0.01;
      const lol = roundCents((usd / 100) * 100);
      return { feeRate: 0.01, rawFeeUsd, feeUsd: roundCents(rawFeeUsd), extraRouteUsd: 0, lol };
    }
    const rawFeeUsd = usd * 0.0025;
    const lol = roundCents((usd / 100) * 25);
    return { feeRate: 0.0025, rawFeeUsd, feeUsd: roundCents(rawFeeUsd), extraRouteUsd: 0, lol };
  }

  function calcLolForItem(item) {
    return calcItemEconomics(item).lol;
  }

  function enforceVaultCap(coin, nextUsd, personaId) {
    if (!coin || !coin.isPerp || !coin.vaultUsd) return { usd: roundCents(nextUsd), capped: false, maxUsd: Infinity };
    const tenPctCap = Math.floor(coin.vaultUsd * 0.10 * 100) / 100;
    const freeCashCap = typeof coin.freeCashUsd === 'number' ? coin.freeCashUsd : tenPctCap;
    const totalVaultMax = Math.min(tenPctCap, freeCashCap);
    const alreadyHeld = personaId ? getPersonaHoldingUsd(personaId, coin.id) : 0;
    const remainingMax = Math.max(0, roundCents(totalVaultMax - alreadyHeld));
    if (nextUsd > remainingMax) return { usd: remainingMax, capped: true, maxUsd: remainingMax, totalVaultMax, alreadyHeld };
    return { usd: roundCents(nextUsd), capped: false, maxUsd: remainingMax, totalVaultMax, alreadyHeld };
  }

  function confirmPerpTokenRisk(coin, onConfirm) {
    const existing = document.querySelector('.p34-risk-backdrop');
    if (existing) existing.remove();
    const back = document.createElement('div');
    back.className = 'p34-risk-backdrop';
    back.innerHTML =
      '<div class="p34-risk-modal" role="dialog" aria-modal="true" aria-labelledby="p34-risk-title">' +
        '<h3 id="p34-risk-title">Before you add ' + esc(coin.sym) + ' (' + esc(coin.leverageLabel || 'Perp Token') + ')</h3>' +
        '<div class="p34-risk-modal__warn">Made for days, not weeks. It can go to zero.</div>' +
        '<p>Ensemble Perp Tokens reset leverage on-chain and can lose value fast in choppy markets. 0.25% shop fee each way · 2× LOL on buys, 1× on sells.</p>' +
        '<div class="p34-risk-modal__actions">' +
          '<button type="button" class="p29-btn" data-p34-risk-cancel>Cancel</button>' +
          '<button type="button" class="p29-btn p29-btn--primary" data-p34-risk-ok>I understand · Add ' + esc(coin.sym) + '</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(back);
    back.querySelector('[data-p34-risk-cancel]').addEventListener('click', () => back.remove());
    back.querySelector('[data-p34-risk-ok]').addEventListener('click', () => {
      back.remove();
      onConfirm();
    });
  }

  function commitAddToCart(coin, usd, side) {
    const state = loadState();
    const p = PERSONAS[state.personaId] || PERSONAS.guest;

    if (side === 'sell') {
      const heldUsd = getPersonaHoldingUsd(p.id, coin.id);
      if (heldUsd <= 0) {
        showToast('You do not hold ' + coin.sym + ' in this Demo wallet to sell');
        return false;
      }
      const existingSell = state.cart.find((c) => c.id === coin.id && c.side === 'sell');
      const nextSell = Math.min(heldUsd, roundCents((existingSell ? existingSell.usd : 0) + usd));
      if (existingSell) existingSell.usd = nextSell;
      else state.cart.push({ id: coin.id, sym: coin.sym, name: coin.name, chain: coin.chain, logo: coin.logo, isPerp: !!coin.isPerp, sector: coin.sector || 'defi', side: 'sell', usd: nextSell });
      saveState(state);
      syncAll();
      const econ = calcItemEconomics({ id: coin.id, usd: nextSell, isPerp: !!coin.isPerp, sector: coin.sector, side: 'sell' });
      showToast('Queued Sell ' + coin.sym + ' ($' + nextSell.toLocaleString() + ') · +' + econ.lol.toFixed(2).replace(/\.00$/, '') + ' LOL');
      return true;
    }

    const existing = state.cart.find((c) => c.id === coin.id && (c.side || 'buy') === 'buy');
    const targetUsd = roundCents((existing ? existing.usd : 0) + usd);
    const capRes = enforceVaultCap(coin, targetUsd, p.id);
    if (coin.isPerp && capRes.usd <= 0) {
      showToast(coin.sym + ' is already at the 10% vault cap ($' + capRes.totalVaultMax.toLocaleString() + ')');
      return false;
    }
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
        side: 'buy',
        usd: capRes.usd,
      });
    }
    saveState(state);
    syncAll();
    const econ = calcItemEconomics({ id: coin.id, usd: capRes.usd, isPerp: !!coin.isPerp, sector: coin.sector, side: 'buy' });
    const capNote = capRes.capped ? ' (capped at $' + capRes.maxUsd.toLocaleString() + ' max)' : '';
    showToast('Added ' + coin.sym + ' ($' + capRes.usd.toLocaleString() + ')' + capNote + ' · +' + econ.lol.toFixed(2).replace(/\.00$/, '') + ' LOL');
    return true;
  }

  function addToCart(coinId, usd = 25, side = 'buy', skipRiskCheck = false) {
    const coin = resolveCoin(coinId);
    if (!coin) {
      showToast('Coin not found in catalog: ' + coinId);
      return;
    }
    const cleanUsd = Math.max(1, roundCents(usd));
    if (coin.isPerp && side === 'buy' && !skipRiskCheck) {
      confirmPerpTokenRisk(coin, () => commitAddToCart(coin, cleanUsd, 'buy'));
      return;
    }
    commitAddToCart(coin, cleanUsd, side);
  }

  function addPackToCart(coinIds, usdEach) {
    const state = loadState();
    const p = PERSONAS[state.personaId] || PERSONAS.guest;
    let totalAdded = 0;
    let count = 0;
    coinIds.forEach((cid) => {
      const coin = resolveCoin(cid);
      if (!coin) return;
      const existing = state.cart.find((c) => c.id === coin.id && (c.side || 'buy') === 'buy');
      const capRes = enforceVaultCap(coin, (existing ? existing.usd : 0) + usdEach, p.id);
      if (existing) existing.usd = capRes.usd;
      else state.cart.push({ id: coin.id, sym: coin.sym, name: coin.name, chain: coin.chain, logo: coin.logo, isPerp: !!coin.isPerp, sector: coin.sector || 'defi', side: 'buy', usd: capRes.usd });
      totalAdded += usdEach;
      count++;
    });
    saveState(state);
    syncAll();
    showToast('Added ' + count + '-coin pack ($' + totalAdded + ') to Demo cart');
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
      showToast('Disconnected Demo wallet · Guest view');
    } else {
      showToast(p.shortName + ' · Home updated');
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
      const label = p.id === 'guest' ? 'Demo ' : 'Demo · ' + esc(p.shortName.split('·')[0].trim()) + ' ';
      demoBtn.innerHTML = label + '<svg class="w-i" aria-hidden="true" focusable="false"><use href="#i-dn"></use></svg>';
    });

    document.querySelectorAll('.w-head button, .w-head span, .w-bal, [data-field*="bal"]').forEach((el) => {
      if (el.children.length === 0 && /\$(5,868|8,868|5,867)/.test(el.textContent || '')) {
        el.textContent = p.id === 'guest' ? 'Demo' : '$' + getPersonaCash(state, p.id).toLocaleString();
      }
    });

    const count = state.cart.length;
    const total = roundCents(state.cart.reduce((s, i) => s + i.usd, 0));
    document.querySelectorAll('.w-cartbtn, [data-p29-cart-link], .w-tabs a[href*="cart"], .p34-phone-nav a[href*="cart"]').forEach((cartLink) => {
      cartLink.querySelectorAll('b, small, em, span').forEach((ch) => {
        if (/\$101\.28|\$\d+\.\d{2}/.test(ch.textContent || '') && !ch.classList.contains('p29-cart-badge')) {
          if (ch.tagName === 'SPAN' && /cart/i.test(ch.textContent)) ch.textContent = 'Cart';
          else ch.remove();
        }
      });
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
    const perpDest = (cid) => {
      if (cid === 'pt-vol') return '../vol/' + vf;
      if (cid === 'pt-ivol') return '../ivol/' + vf;
      if (cid === 'pt-bear') return '../bear/' + vf;
      if (cid === 'pt-ibear') return '../perp-tokens/' + vf + '?pt=pt-ibear';
      if (cid === 'pt-bull') return '../perp-tokens/' + vf + '?pt=pt-bull';
      if (cid === 'pt-ibull') return '../perp-tokens/' + vf + '?pt=pt-ibull';
      return '../perp-tokens/' + vf + '?pt=' + encodeURIComponent(cid);
    };
    const unownedHtml = p.unowned.map((cid) => {
      const c = resolveCoin(cid);
      if (!c) return '';
      const up = c.move24h >= 0;
      const dest = c.isPerp ? perpDest(cid) : '../coin/' + vf + '?coin=' + encodeURIComponent(cid);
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
      const c = resolveCoin(h.id);
      if (!c) return '';
      const dest = c.isPerp ? perpDest(h.id) : '../coin/' + vf + '?coin=' + encodeURIComponent(h.id);
      return '<a class="p29-owned-chip" href="' + dest + '">' +
        esc(c.sym) + ' · $' + h.usd.toLocaleString() +
      '</a>';
    }).join('');

    const packTotal = p.pack ? p.pack.coins.length * p.pack.usdEach : 75;
    const packCoins = p.pack ? p.pack.coins.map((id) => resolveCoin(id)?.sym || id).join(' + ') : '';
    const perpCoin = p.perpPitch ? resolveCoin(p.perpPitch.coinId) : null;
    const topupTarget = (p.holdings || []).find((h) => h.id !== 'usd-coin' && h.id !== 'tether') || { id: p.unowned[0] || 'bitcoin' };
    const topupCoin = resolveCoin(topupTarget.id);

    const phone = isPhone();
    bar.classList.toggle('p29-bar--phone', phone);
    if (phone) {
      renderPhonePersonalizationBar(bar, p, { vf, unownedHtml, ownedHtml, packTotal, packCoins, perpCoin, perpDest });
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
          '<div class="p29-subbox">' +
            (p.pack
              ? '<div class="p29-subbox__head"><h3>' + esc(p.pack.title) + '</h3><span class="p29-pill">3-Pack · $' + packTotal + '</span></div>' +
                '<p style="margin:0 0 8px;font-size:12.5px;color:var(--p29-muted);">' + esc(p.pack.subtitle || (packCoins + ' in one cross-chain checkout.')) + '</p>' +
                '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">' +
                  '<button type="button" class="p29-btn p29-btn--primary p29-btn--sm" data-p29-add-pack="' + esc(p.pack.coins.join(',')) + '" data-p29-usd="' + p.pack.usdEach + '">Buy 3-Pack · $' + packTotal + '</button>' +
                  (topupCoin ? '<button type="button" class="p29-btn p29-btn--sm" data-p29-add="' + esc(topupCoin.id) + '" data-p29-usd="25">Buy ' + esc(topupCoin.sym) + ' +$25</button>' : '') +
                '</div>'
              : '') +
            (p.perpPitch && perpCoin
              ? '<div style="border-top:1px solid var(--p29-rule,#e8e3d9);padding-top:8px;">' +
                  '<div style="font-weight:800;font-size:13px;margin-bottom:3px;">' + esc(p.perpPitch.title) + '</div>' +
                  '<p style="margin:0 0 7px;font-size:12px;color:var(--p29-muted);">' + esc(p.perpPitch.body) + '</p>' +
                  '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
                    '<button type="button" class="p29-btn p29-btn--ink p29-btn--sm" data-p29-add="' + esc(perpCoin.id) + '" data-p29-usd="25">Add ' + esc(perpCoin.sym) + ' $25</button>' +
                    '<a class="p29-btn p29-btn--sm" href="' + perpDest(perpCoin.id) + '">Inspect ' + esc(perpCoin.sym) + ' →</a>' +
                  '</div>' +
                '</div>'
              : '<div style="border-top:1px solid var(--p29-rule,#e8e3d9);padding-top:8px;font-size:12px;color:var(--p29-muted);">Start with simple liquid spot coins first — leveraged Perp Tokens are always in the Perp Tokens aisle.</div>') +
          '</div>' +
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
      { tab: 'whales', av: 'DF', name: 'Demo Flow Desk', handle: '@demo_flow_desk', at: 'Demo feed', sentiment: 'Accumulating', likes: '1.4k', reposts: '312', replies: '84', walletId: 'w-smart-1', body: '[Demo] Smart Money #1 (0xDEMO…8B21) added $420K of ' + coin.sym + ' in this scenario snapshot.' },
      { tab: 'builders', av: 'DB', name: 'Demo Builder Notes', handle: '@demo_builders', at: 'Demo feed', sentiment: 'Builder update', likes: '980', reposts: '219', replies: '67', walletId: null, body: '[Demo] Routing solver update for ' + coin.sym + ' pools on ' + coin.chain + ' via ' + (coin.dex || 'DEX') + '.' },
      { tab: 'drama', av: 'DW', name: 'Demo Tape Watch', handle: '@demo_tape_watch', at: 'Demo feed', sentiment: 'Discussion', likes: '2.1k', reposts: '445', replies: '390', walletId: 'w-whale-1', body: '[Demo] Community discussion around ' + coin.sym + ' LP fee splits while Whale #1 held steady.' },
      { tab: 'whales', av: 'FR', name: 'Demo Fresh Radar', handle: '@demo_fresh_radar', at: 'Demo feed', sentiment: 'Inflow spike', likes: '642', reposts: '128', replies: '41', walletId: 'w-fresh-1', body: '[Demo] Two fresh Demo wallets swept ' + coin.sym + ' across ' + coin.chain + '.' },
    ];
  }

  function fixBlueChipBuyBadge(coinId) {
    const coin = resolveCoin(coinId);
    const check = document.querySelector('.w-buy__check');
    if (!check) return;
    if (coin) {
      check.innerHTML = '<span class="w-tag w-tag--ok"><svg class="w-i" aria-hidden="true" focusable="false"><use href="#i-check"></use></svg><span>' + esc(coin.sellStatus || 'Demo · swap-sim verified') + '</span></span>';
    } else {
      check.innerHTML = '<span class="w-tag w-tag--none"><svg class="w-i" aria-hidden="true" focusable="false"><use href="#i-clock"></use></svg><span>Not checked yet</span></span>';
    }
  }

  function initCoinDeepPage() {
    const pageId = document.documentElement.dataset.page;
    if (pageId !== 'coin') return;
    const qs = new URLSearchParams(location.search);
    const at = document.documentElement.dataset.at || '';
    const slug = qs.get('coin') || (at.startsWith('coin/') ? at.slice(5) : 'ethereum');
    const coin = resolveCoin(slug) || COINS.ethereum;
    fixBlueChipBuyBadge(coin.id);

    document.title = 'world.lol · ' + coin.name + ' (' + coin.sym + ')';
    const h1 = document.querySelector('h1');
    if (h1) h1.textContent = coin.name;

    const fp = document.querySelector('[data-testid="fact-price"], .w-price, [data-field="coin.w-chart__p.1"]');
    if (fp) fp.textContent = formatPrice(coin.price);

    const mvStr = (coin.move24h >= 0 ? '+' : '') + coin.move24h.toFixed(1) + '%';
    const hiPx = formatPrice(coin.price * (1 + Math.max(0.03, Math.abs(coin.move24h) / 100 + 0.025)));
    const loPx = formatPrice(coin.price * (1 - Math.max(0.03, Math.abs(coin.move24h) / 100 + 0.02)));

    if (coin.id !== 'ethereum') {
      document.querySelectorAll('img[src*="logos/ethereum.webp"]').forEach((img) => {
        if (img.closest('.w-chart, .w-coin, main')) img.src = rootPrefix() + 'logos/' + coin.logo;
      });
      document.querySelectorAll('.w-crumbs, [data-field*="crumbs"]').forEach((cr) => {
        const sectorLabel = coin.sector === 'meme' ? 'Memes' : coin.sector === 'defi' ? 'DeFi' : coin.sector === 'ai' ? 'AI' : 'Layer 1';
        cr.innerHTML = '<a href="../home/' + viewFile() + '">Home</a> / <a href="../category/' + viewFile() + '">' + esc(sectorLabel) + '</a> / <span>' + esc(coin.name) + '</span>';
      });
      const mainEl = document.querySelector('main');
      if (mainEl) {
        const walker = document.createTreeWalker(mainEl, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
          const txt = node.nodeValue || '';
          if (!txt.trim()) continue;
          let next = txt;
          if (/\$1,57[678]/.test(next)) next = next.replace(/\$1,57[678](\.\d+)?/g, hiPx);
          if (/\$1,45[890]/.test(next)) next = next.replace(/\$1,45[890](\.\d+)?/g, loPx);
          if (/\$183\.4\d?B/.test(next)) next = next.replace(/\$183\.4\d?B/g, coin.mcap || '—');
          if (/\+2\.1%/.test(next)) next = next.replace(/\+2\.1%/g, mvStr);
          if (/ETH on Ethereum/.test(next)) next = next.replace(/ETH on Ethereum/g, coin.sym + ' on ' + coin.chain);
          if (/\bBuy ETH\b/.test(next)) next = next.replace(/\bBuy ETH\b/g, 'Buy ' + coin.sym);
          if (/\bUniswap\b/.test(next) && coin.dex && coin.dex !== 'Uniswap') next = next.replace(/\bUniswap\b/g, coin.dex);
          if (/^Ethereum$/.test(next.trim())) next = coin.chain;
          if (next !== txt) node.nodeValue = next;
        }
      }
      document.querySelectorAll('span').forEach((el) => {
        if (el.textContent.trim() === 'Lands on' && el.nextElementSibling) {
          el.nextElementSibling.textContent = coin.chain;
        }
      });
    }

    let orderAmt = 25;
    let activeSide = 'buy';
    const addBtn = document.querySelector('button[data-act="coin.add"]');
    const buyNowBtn = document.querySelector('button[data-act="direct"]');

    const syncCoinOrderBox = () => {
      const qty = orderAmt / Math.max(1e-9, coin.price);
      const qtyStr = qty >= 100 ? Math.round(qty).toLocaleString() : qty.toFixed(qty >= 1 ? 3 : 5);
      document.querySelectorAll('dd').forEach((dd) => {
        if (new RegExp('\\b(ETH|' + coin.sym.replace(/[.*+?^$()|[\]\\]/g, '\\$&') + ')\\b').test(dd.textContent)) {
          dd.textContent = qtyStr + ' ' + coin.sym;
        }
      });
      if (addBtn) {
        addBtn.dataset.a = coin.id + ':' + orderAmt;
        const sp = addBtn.querySelector('span');
        if (sp) sp.textContent = 'Add ' + coin.sym + ' ($' + orderAmt + ') to cart';
      }
      if (buyNowBtn) {
        buyNowBtn.dataset.a = coin.id + ':' + orderAmt;
        buyNowBtn.dataset.p33Side = activeSide;
        buyNowBtn.textContent = (activeSide === 'sell' ? 'Sell ' : 'Buy ') + coin.sym + ' now · $' + orderAmt;
      }
    };

    const buyBox = document.querySelector('.w-buy, aside, form');
    if (buyBox) {
      buyBox.addEventListener('click', (ev) => {
        const preset = ev.target.closest('button[data-act*="amt"], button[data-amt], .w-amts button, .amt-pills button');
        if (!preset) return;
        const parsed = Number(preset.dataset.amt || String(preset.dataset.a || '').replace(/[^0-9.]/g, '') || preset.textContent.replace(/[^0-9.]/g, ''));
        if (parsed > 0) {
          ev.preventDefault();
          ev.stopPropagation();
          orderAmt = roundCents(parsed);
          const customInp = buyBox.querySelector('input[type="number"], input[inputmode="decimal"]');
          if (customInp) customInp.value = String(orderAmt);
          syncCoinOrderBox();
        }
      }, true);
      buyBox.addEventListener('input', (ev) => {
        const inp = ev.target.closest('input[type="number"], input[inputmode="decimal"]');
        if (!inp) return;
        const v = Number(inp.value);
        if (v > 0) {
          orderAmt = roundCents(v);
          syncCoinOrderBox();
        }
      });
    }

    if (addBtn) {
      addBtn.classList.remove('w-btn--main');
      addBtn.classList.add('w-btn--line', 'p33-cta-secondary');
    }
    if (buyNowBtn) {
      buyNowBtn.classList.add('p33-cta-primary');
      if (addBtn && buyNowBtn.parentElement === addBtn.parentElement) {
        addBtn.parentElement.insertBefore(buyNowBtn, addBtn);
      }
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
          activeSide = b.dataset.p33Side;
          seg.querySelectorAll('button').forEach((x) => x.classList.toggle('is-active', x === b));
          syncCoinOrderBox();
        });
      }
    }
    syncCoinOrderBox();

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
    let mapExpanded = false;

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
                '<div class="p33-bubble-wrap' + (mapExpanded ? ' is-expanded' : '') + '"><div style="display:flex;justify-content:flex-end;margin-bottom:6px;"><button type="button" class="p29-btn p29-btn--sm" data-p33-expand-map>' + (mapExpanded ? 'Close map' : 'Expand map') + '</button></div><svg class="p29-bm-svg" viewBox="0 0 640 330" role="img" aria-label="Interactive holder cluster bubble map">' +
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
            '<div class="p29-kpi"><div class="p29-kpi__label">Active chains</div><div class="p29-kpi__val" style="color:var(--p29-up);font-size:16px;">' + esc((w.chains || ['Ethereum']).join(', ')) + '</div><div class="p29-kpi__note">Historical wallet estimate only — not a projection of returns.</div></div>' +
            '<div class="p29-kpi"><div class="p29-kpi__label">Profile type</div><div class="p29-kpi__val" style="font-size:16px;">' + 'Demo wallet' + '</div><div class="p29-kpi__note">Closed swaps</div></div>' +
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

    document.body.classList.add('p34-live-cart');
    main.querySelectorAll('section[data-unified], .w-ck, .w-cart, .w-cobar').forEach((el) => {
      if (!el.closest('#p29-cart-live')) el.style.display = 'none';
    });
    document.querySelectorAll('.w-cobar').forEach((el) => {
      if (!el.closest('#p29-cart-live')) el.style.display = 'none';
    });

    let box = document.getElementById('p29-cart-live');
    if (!box) {
      box = document.createElement('section');
      box.id = 'p29-cart-live';
      box.className = 'p29-cart-live';
      main.insertBefore(box, main.firstChild);
    }

    const buys = state.cart.filter((i) => (i.side || 'buy') !== 'sell');
    const sells = state.cart.filter((i) => i.side === 'sell');
    const buySubtotal = roundCents(buys.reduce((s, i) => s + i.usd, 0));
    const buyRawFees = buys.reduce((s, i) => s + calcItemEconomics(i).rawFeeUsd, 0);
    const buyExtra = roundCents(buys.reduce((s, i) => s + calcItemEconomics(i).extraRouteUsd, 0));
    const buyFee = roundCents(buyRawFees);
    const buyLeaves = roundCents(buySubtotal + buyFee + buyExtra);

    const sellSubtotal = roundCents(sells.reduce((s, i) => s + i.usd, 0));
    const sellRawFees = sells.reduce((s, i) => s + calcItemEconomics(i).rawFeeUsd, 0);
    const sellFee = roundCents(sellRawFees);
    const sellArrives = roundCents(Math.max(0, sellSubtotal - sellFee));

    const totalLol = roundCents(state.cart.reduce((s, i) => s + calcItemEconomics(i).lol, 0));
    const netCashNeeded = roundCents(Math.max(0, buyLeaves - sellArrives));
    const availCash = getPersonaCash(state, p.id);
    const insufficient = p.id !== 'guest' && netCashNeeded > availCash;

    const crumbHtml = '<nav class="p34-cart-crumb" aria-label="Breadcrumb"><a href="../home/' + vf + '">Home</a> / <span>' + (page === 'checkout' ? 'Checkout' : 'Cart') + '</span></nav>';

    if (!state.cart.length) {
      box.innerHTML = crumbHtml +
        '<div class="p29-card">' +
          '<div class="p29-card__head">' +
            '<div><h2 class="p29-card__title">' + esc(p.name) + ' · Live Demo ' + (page === 'checkout' ? 'Checkout' : 'Cart') + '</h2>' +
            '<p class="p29-card__sub">' + (p.id === 'guest' ? 'Connect a Demo wallet to place orders.' : 'Available balance: <strong>$' + availCash.toLocaleString() + '</strong>') + ' · Your cart is empty.</p></div>' +
            '<a class="p29-btn p29-btn--primary p29-btn--sm" href="../home/' + vf + '">Browse coins →</a>' +
          '</div>' +
        '</div>';
      return;
    }

    box.innerHTML = crumbHtml +
      '<div class="p29-card">' +
        '<div class="p29-card__head">' +
          '<div><h2 class="p29-card__title">' + (page === 'checkout' ? 'Demo Checkout' : 'Your Live Demo Cart') + ' (' + state.cart.length + ')</h2>' +
          '<p class="p29-card__sub">Active wallet: <strong>' + esc(p.name) + '</strong>' + (p.id !== 'guest' ? ' · Available cash: <strong>$' + availCash.toLocaleString() + '</strong>' : ' · Connect wallet to check out') + '</p></div>' +
          '<button type="button" class="p29-btn p29-btn--sm" data-p29-clear-cart>Clear cart</button>' +
        '</div>' +
        '<div class="p29-evidence__rows">' +
          state.cart.map((item) => {
            const econ = calcItemEconomics(item);
            const isSell = item.side === 'sell';
            const feePct = (econ.feeRate * 100).toFixed(2).replace(/\.00$/, '') + '% fee';
            return '<div class="p29-ev-row">' +
              '<div style="display:flex;align-items:center;gap:8px;">' +
                '<img src="' + rPrefix + 'logos/' + esc(item.logo) + '" alt="" width="24" height="24" style="border-radius:50%;">' +
                '<div>' + (isSell ? '<span class="p34-sell-tag">SELL</span>' : '') + '<strong>' + esc(item.sym) + '</strong> <span style="color:var(--p29-muted);">· ' + esc(item.chain) + ' · ' + feePct + ' · +' + econ.lol.toFixed(2).replace(/\.00$/, '') + ' LOL</span></div>' +
              '</div>' +
              '<div style="display:flex;align-items:center;gap:6px;">' +
                '<strong>' + (isSell ? '+$' + roundCents(item.usd - econ.feeUsd).toFixed(2) + ' proceeds' : '$' + item.usd.toLocaleString()) + '</strong>' +
                '<button type="button" class="p29-btn p29-btn--sm" data-p29-cart-inc="' + esc(item.id) + '" data-p29-side="' + (isSell ? 'sell' : 'buy') + '">+$25</button>' +
                '<button type="button" class="p29-btn p29-btn--sm" data-p29-cart-rem="' + esc(item.id) + '" data-p29-side="' + (isSell ? 'sell' : 'buy') + '">✕</button>' +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>' +
        '<div class="p29-evidence__rows" style="margin-top:10px;border-top:1px solid var(--p29-rule,#e8e3d9);padding-top:10px;">' +
          (buys.length ? '<div class="p29-ev-row"><span>Buy subtotal</span><strong>$' + buySubtotal.toFixed(2) + '</strong></div>' +
            '<div class="p29-ev-row"><span>Shop fees' + (buyExtra > 0 ? ' + route/reserve ($' + buyExtra.toFixed(2) + ')' : '') + '</span><strong>$' + roundCents(buyFee + buyExtra).toFixed(2) + '</strong></div>' +
            '<div class="p29-ev-row"><span>Leaves wallet (Buys)</span><strong>$' + buyLeaves.toFixed(2) + '</strong></div>' : '') +
          (sells.length ? '<div class="p29-ev-row"><span>Sell proceeds arriving in wallet (after $' + sellFee.toFixed(2) + ' fee)</span><strong style="color:#0f766e;">+$' + sellArrives.toFixed(2) + '</strong></div>' : '') +
          '<div class="p29-ev-row"><span>LOL reward rebate</span><strong style="color:#6f4bd7;">+' + totalLol.toFixed(2).replace(/\.00$/, '') + ' LOL</strong></div>' +
        '</div>' +
        (insufficient ? '<div class="p34-balance-err">Order requires $' + netCashNeeded.toFixed(2) + ', which exceeds your $' + availCash.toFixed(2) + ' Demo wallet balance. Reduce order size or remove an item.</div>' : '') +
        '<div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px;">' +
          (p.id === 'guest'
            ? '<button type="button" class="p29-btn p29-btn--primary" data-p29-open-personas>Connect Demo wallet to check out</button>'
            : (page === 'cart'
                ? '<a class="p29-btn p29-btn--primary" href="../checkout/' + vf + '">Proceed to Demo checkout · $' + (buys.length ? buyLeaves.toFixed(2) : sellArrives.toFixed(2)) + '</a>'
                : '<button type="button" class="p29-btn p29-btn--primary" data-p33-submit-demo-order' + (insufficient ? ' disabled style="opacity:.45;cursor:not-allowed;"' : '') + '>Place Demo order' + (buys.length ? ' · $' + buyLeaves.toFixed(2) : ' · +$' + sellArrives.toFixed(2) + ' proceeds') + '</button>')) +
        '</div>' +
      '</div>';
  }

  // --- Global Delegated Click Handlers (Pass 29/34) ---
  document.addEventListener('click', (ev) => {
    const t = ev.target;
    if (!t || !t.closest) return;

    // 1. Open persona modal
    const openPersona = t.closest('[data-p29-open-personas], [data-act="demo.people"], .w-walletbtn[data-act="wal.open"], .wallet-choice');
    if (openPersona) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      openPersonaModal();
      return;
    }

    // 2. Disconnect wallet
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

    // 5. Cart controls (immediate syncAll + preserve buy/sell side)
    const clearBtn = t.closest('[data-p29-clear-cart]');
    if (clearBtn) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      const st = loadState();
      st.cart = [];
      saveState(st);
      syncAll();
      showToast('Cleared Demo cart');
      return;
    }
    const incBtn = t.closest('[data-p29-cart-inc]');
    if (incBtn) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      const side = incBtn.dataset.p29Side === 'sell' ? 'sell' : 'buy';
      addToCart(incBtn.dataset.p29CartInc, 25, side, true);
      return;
    }
    const remBtn = t.closest('[data-p29-cart-rem]');
    if (remBtn) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      const side = remBtn.dataset.p29Side === 'sell' ? 'sell' : 'buy';
      const st = loadState();
      st.cart = st.cart.filter((x) => !(x.id === remBtn.dataset.p29CartRem && (x.side || 'buy') === side));
      saveState(st);
      syncAll();
      showToast('Removed item from Demo cart');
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
      const p = PERSONAS[st.personaId] || PERSONAS.guest;
      if (p.id === 'guest') {
        openPersonaModal();
        showToast('Connect a Demo wallet before placing an order');
        return;
      }
      const buys = st.cart.filter((i) => (i.side || 'buy') !== 'sell');
      const sells = st.cart.filter((i) => i.side === 'sell');
      const buyLeaves = roundCents(buys.reduce((s, i) => s + i.usd + calcItemEconomics(i).extraRouteUsd, 0) + roundCents(buys.reduce((s, i) => s + calcItemEconomics(i).rawFeeUsd, 0)));
      const sellArrives = roundCents(sells.reduce((s, i) => s + i.usd, 0) - roundCents(sells.reduce((s, i) => s + calcItemEconomics(i).rawFeeUsd, 0)));
      const avail = getPersonaCash(st, p.id);
      const netNeeded = roundCents(Math.max(0, buyLeaves - sellArrives));
      if (netNeeded > avail) {
        showToast('Insufficient Demo balance ($' + avail.toFixed(2) + ' available vs $' + netNeeded.toFixed(2) + ' needed)');
        return;
      }
      const lolGain = roundCents(st.cart.reduce((s, i) => s + calcItemEconomics(i).lol, 0));
      const count = st.cart.length;
      st.balances = st.balances || {};
      st.balances[p.id] = roundCents(avail - buyLeaves + sellArrives);
      st.lolEarned = roundCents((st.lolEarned || 0) + lolGain);
      st.orders = st.orders || [];
      st.orders.unshift({ at: new Date().toISOString(), persona: p.id, items: st.cart, buyLeaves, sellArrives, lolGain });
      st.cart = [];
      saveState(st);
      syncAll();
      showToast('Demo order settled (' + count + ' item' + (count === 1 ? '' : 's') + ') · +' + lolGain + ' LOL');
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

  function fixHonestPerpTiles() {
    document.querySelectorAll('article[data-coin="pt-vol"]').forEach((card) => {
      card.querySelectorAll('*').forEach((el) => {
        if (el.children.length === 0 && /\+1\.9%/.test(el.textContent || '')) {
          el.textContent = el.textContent.replace(/\+1\.9%/g, '−7.2%');
        }
      });
    });
    document.querySelectorAll('article[data-coin="pt-ivol"]').forEach((card) => {
      card.querySelectorAll('.nav-mark').forEach((m) => {
        if (/Since Sep 30/i.test(m.textContent || '') && !m.textContent.includes('99.2%')) {
          m.innerHTML = 'Since Sep 30<b>$2.90 (−99.2%)</b>';
        }
      });
    });
  }

  function resolvePerpMarket() {
    const m = location.pathname.match(/\/perps-([a-z0-9]+)\//i);
    const qs = new URLSearchParams(location.search);
    const sym = (qs.get('market') || (m ? m[1] : 'BTC')).toUpperCase();
    const rec = (CATALOG.perps || {})[sym] || { sym, mark: sym === 'ETH' ? 1502.12 : sym === 'SOL' ? 58.71 : sym === 'DOGE' ? 0.04883 : sym === 'HYPE' ? 66.72 : sym === 'XRP' ? 0.7629 : 46789.2, d1: 2.3, maxLev: 20 };
    return rec;
  }

  function initPerpsPage() {
    if (!location.pathname.includes('/perps')) return;
    const vf = viewFile();
    const phone = isPhone();
    const st = loadState();
    const p = PERSONAS[st.personaId] || PERSONAS.guest;
    const market = resolvePerpMarket();

    const top = document.querySelector('header.top48');
    if (top) {
      top.className = 'p34-perps-header';
      const personaText = p.id === 'guest' ? 'Connect wallet' : (p.shortName || p.name);
      top.innerHTML =
        '<a class="p34-perps-header__brand" href="../home/' + vf + '">' +
          '<img src="../../assets/brand/world-lol-wordmark-dark.svg" alt="world.lol" height="22">' +
          '<span class="p34-perps-header__pill" style="padding:2px 8px;font-size:11px;">Demo</span>' +
        '</a>' +
        '<div class="p34-perps-header__nav">' +
          '<a class="p34-perps-header__pill" href="../search/' + vf + '">Search</a>' +
          '<button type="button" class="p34-perps-header__pill p34-perps-header__pill--solid" data-p29-open-personas>' + esc(personaText) + '</button>' +
          '<a class="p34-perps-header__pill" href="../cart/' + vf + '" data-p29-cart-link>Cart' + (st.cart.length ? ' <span class="p34-perps-header__badge">' + st.cart.length + '</span>' : '') + '</a>' +
        '</div>';
    }

    if (phone && !document.querySelector('.p34-phone-nav')) {
      const nav = document.createElement('nav');
      nav.className = 'p34-phone-nav';
      nav.setAttribute('aria-label', 'Main pages');
      nav.innerHTML =
        '<a href="../home/phone.html">Home</a>' +
        '<a href="../all-coins/phone.html">Shop</a>' +
        '<a href="../perps/phone.html" class="is-active">Perps</a>' +
        '<a href="../cart/phone.html" data-p29-cart-link>Cart</a>' +
        '<a href="../lol/phone.html">LOL</a>';
      document.body.appendChild(nav);
      document.body.style.paddingBottom = '64px';
    }

    const lev = document.querySelector('section.lev48');
    if (lev && !document.getElementById('p33-perps-controls')) {
      let side = 'long';
      let collateral = 100;
      const range = lev.querySelector('input[type="range"]');
      if (range && market.maxLev) range.max = String(market.maxLev);
      const getLev = () => (range ? Number(range.value || 5) : 5);
      const availUsd = p.id === 'guest' ? 4140 : getPersonaCash(st, p.id);

      const cashStrongs = document.querySelectorAll('.cash48 strong');
      if (cashStrongs.length >= 2 && p.id !== 'guest') {
        cashStrongs[0].textContent = '$' + availUsd.toLocaleString() + '.00';
        cashStrongs[1].textContent = '$' + p.totalUsd.toLocaleString() + '.00';
      }

      const wrap = document.createElement('div');
      wrap.id = 'p33-perps-controls';
      wrap.innerHTML =
        '<div class="p33-side-seg" role="group" aria-label="Trade direction">' +
          '<button type="button" class="p33-side-btn is-long is-active" data-p33-pside="long">Long ' + esc(market.sym) + '</button>' +
          '<button type="button" class="p33-side-btn is-short" data-p33-pside="short">Short ' + esc(market.sym) + '</button>' +
        '</div>' +
        '<div class="p33-collat-box">' +
          '<div class="p33-collat-row"><label for="p33-collat-in"><b>Collateral (USD)</b></label><input id="p33-collat-in" class="p33-collat-input" type="number" min="10" step="10" value="100"></div>' +
          '<div class="p33-quick-pills">' +
            '<button type="button" class="p33-quick-pill" data-p33-q="50">$50</button>' +
            '<button type="button" class="p33-quick-pill is-active" data-p33-q="100">$100</button>' +
            '<button type="button" class="p33-quick-pill" data-p33-q="250">$250</button>' +
            '<button type="button" class="p33-quick-pill" data-p33-q="half">50% ($' + Math.round(availUsd * 0.5).toLocaleString() + ')</button>' +
          '</div>' +
          '<div class="p33-order-preview" id="p33-perps-preview"></div>' +
        '</div>';
      lev.parentElement.insertBefore(wrap, lev);

      const input = wrap.querySelector('#p33-collat-in');
      const prevEl = wrap.querySelector('#p33-perps-preview');
      const updatePreview = () => {
        const L = getLev();
        const notional = roundCents(collateral * L);
        const builderFee = roundCents(notional * 0.001);
        const lol = roundCents((notional / 100) * 10);
        prevEl.innerHTML =
          '<span>' + (side === 'long' ? 'Long ' : 'Short ') + esc(market.sym) + ' <strong>$' + notional.toLocaleString() + '</strong> (' + L + '×)</span>' +
          '<span>Mark <strong>' + formatPrice(market.mark) + '</strong> · 0.10% fee ($' + builderFee.toFixed(2) + ') · <strong>+' + lol + ' LOL</strong></span>';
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

  function initPerpTokenReceipt() {
    const p = location.pathname;
    const isIvol = p.includes('/ivol/');
    const isVol = p.includes('/vol/');
    const isBear = p.includes('/bear/');
    if (!isIvol && !isVol && !isBear) return;
    const coinId = isIvol ? 'pt-ivol' : isVol ? 'pt-vol' : 'pt-bear';
    const prefix = isIvol ? 'ivol' : isVol ? 'vol' : 'bear';
    const coin = resolveCoin(coinId);
    if (!coin) return;

    const largestBuyEl = document.querySelector('[data-field="' + prefix + '.w-bill.7"]');
    if (largestBuyEl) largestBuyEl.textContent = '$' + coin.capUsd.toLocaleString() + ' (10% vault cap)';

    const recalc = (rawAmt) => {
      const st = loadState();
      const cap = enforceVaultCap(coin, Math.max(10, Number(rawAmt) || 25), st.personaId);
      const amt = cap.usd;
      const econ = calcItemEconomics({ id: coinId, usd: amt, isPerp: true, side: 'buy' });
      const leaves = roundCents(amt + econ.feeUsd + econ.extraRouteUsd);
      const shares = Math.round(amt / coin.price);
      const minShares = Math.round(shares * 0.985);

      const setField = (sel, txt) => { const el = document.querySelector(sel); if (el) el.textContent = txt; };
      setField('[data-field="' + prefix + '.is-sum.1"]', shares.toLocaleString() + ' ' + coin.sym);
      setField('[data-field="' + prefix + '.w-bill.11"]', minShares.toLocaleString());
      setField('[data-field="' + prefix + '.w-bill.17"]', '$' + econ.rawFeeUsd.toFixed(4));
      setField('[data-field="' + prefix + '.w-bill.19"]', '+' + econ.lol.toFixed(2).replace(/\.00$/, ''));
      setField('[data-field="' + prefix + '.w-bill.20"]', '$' + leaves.toFixed(2));
      document.querySelectorAll('[data-act="pt.buy"], [data-act="addUsd"]').forEach((b) => {
        if (String(b.dataset.a || '').startsWith(coinId)) b.dataset.a = coinId + ':' + amt;
      });
    };

    recalc(25);
    document.addEventListener('input', (ev) => {
      if (ev.target.closest('.sim14')) return;
      const inp = ev.target.closest('input[type="number"], input[inputmode="decimal"], input[data-on="amt"]');
      if (inp) recalc(inp.value);
    });
    document.addEventListener('click', (ev) => {
      if (ev.target.closest('.sim14')) return;
      const preset = ev.target.closest('button[data-act="pt.amt"], button[data-act="pt.usd"], button[data-amt]');
      if (preset) {
        ev.preventDefault();
        ev.stopPropagation();
        const val = Number(preset.dataset.amt || String(preset.dataset.a || '').replace(/[^0-9.]/g, '') || preset.textContent.replace(/[^0-9.]/g, ''));
        if (val > 0) recalc(val);
      }
    }, true);
  }

  function initCategoryDedupe() {
    if (!location.pathname.includes('/category/')) return;
    const rows = [...document.querySelectorAll('section.w-row, section.p-picks')];
    const seenAbove = new Set();
    for (const sec of rows) {
      const h = (sec.querySelector('h2,h3')?.textContent || '').trim();
      const cards = [...sec.querySelectorAll('article.w-tile[data-coin], article.p-tile[data-coin]')];
      if (!cards.length) continue;
      if (/Deep pools/i.test(h) || (/One-day pool leaders/i.test(h) && seenAbove.size > 0)) {
        let removed = 0;
        cards.forEach((c) => {
          if (seenAbove.has(c.dataset.coin) && cards.length - removed > 1) {
            c.remove();
            removed++;
          } else {
            seenAbove.add(c.dataset.coin);
          }
        });
      } else {
        cards.forEach((c) => seenAbove.add(c.dataset.coin));
      }
    }
  }

  window.addEventListener('pageshow', () => { syncAll(); if (location.pathname.includes('/home/')) applyPass31HomeOrder(); fixHonestPerpTiles(); });
  window.addEventListener('hashchange', () => setTimeout(() => { syncAll(); fixHonestPerpTiles(); }, 40));

  // Run Home Order synchronously once (no 180ms/600ms flicker timers!) + Pass 33 page initializers
  const runPass33Boot = () => {
    syncHeader(loadState());
    if (location.pathname.includes('/home/')) applyPass31HomeOrder();
    initPerpsPage();
    initPerpTokenReceipt();
    initCategoryDedupe();
    fixHonestPerpTiles();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', runPass33Boot);
  else runPass33Boot();
  window.addEventListener('load', () => syncHeader(loadState()));
})();
