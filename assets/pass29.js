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
    ethereum: { id: 'ethereum', sym: 'ETH', name: 'Ethereum', chain: 'Ethereum', dex: 'Uniswap', price: 1592.7, move24h: 2.12, logo: 'ethereum.webp', isPerp: false, isMeme: false, feeRate: 0.0025, sector: 'blue_chip', vol24h: '$11.6B', pool: '$245.3M', mcap: '$183.45B', rank: 2, sellStatus: 'Demo · swap-sim verified' },
    bitcoin: { id: 'bitcoin', sym: 'BTC', name: 'Bitcoin', chain: 'Ethereum', dex: 'Uniswap', price: 50042.00, move24h: 3.29, logo: 'bitcoin.webp', isPerp: false, isMeme: false, feeRate: 0.0025, sector: 'blue_chip', vol24h: '$34.3B', pool: '$207.7M', mcap: '$941.09B', rank: 1, sellStatus: 'Demo · swap-sim verified' },
    solana: { id: 'solana', sym: 'SOL', name: 'Solana', chain: 'Solana', dex: 'Jupiter', price: 61.472, move24h: 2.32, logo: 'solana.webp', isPerp: false, isMeme: false, feeRate: 0.0025, sector: 'blue_chip', vol24h: '$5.82B', pool: '$48.0M', mcap: '$34.94B', rank: 3, sellStatus: 'Demo · swap-sim verified' },
    'pt-ivol': { id: 'pt-ivol', sym: 'iVOL', name: '6× long BTC · iVOL', leverageLabel: '6× long BTC', chain: 'HyperEVM', chains: ['HyperEVM'], dex: 'Ensemble Vault', price: 0.02246825, move24h: 3.8, move7d: 64.5, move30d: -89.35, sinceSep30Pct: -99.22, sinceSep30Start: 2.90, logo: 'bitcoin.webp', isPerp: true, isMeme: false, feeRate: 0.0025, redeemFeeRate: 0.003, depositFeeRate: 0.001, sector: 'perp_token', vaultUsd: 28900, freeCashUsd: 11200, capUsd: 2890, vol24h: '$420K', pool: '$28.9K vault', mcap: '$28.9K vault', rank: 101, sale: 1, hp: 0, sellTested: true, dest: 'ivol', sellStatus: 'Demo · Ensemble ERC-4626' },
    'pt-vol': { id: 'pt-vol', sym: 'VOL', name: '6× short BTC · VOL', leverageLabel: '6× short BTC', chain: 'HyperEVM', chains: ['HyperEVM'], dex: 'Ensemble Vault', price: 8.13605868, move24h: -7.23, move7d: -52.95, move30d: -14.6, sinceSep30Pct: 180.72, navStart24h: 8.77, logo: 'bitcoin.webp', isPerp: true, isMeme: false, feeRate: 0.0025, redeemFeeRate: 0.003, depositFeeRate: 0.001, sector: 'perp_token', vaultUsd: 76400, freeCashUsd: 24500, capUsd: 7640, vol24h: '$310K', pool: '$76.4K vault', mcap: '$76.4K vault', rank: 102, sale: 1, hp: 0, sellTested: true, dest: 'vol', sellStatus: 'Demo · Ensemble ERC-4626' },
    'pt-bull': { id: 'pt-bull', sym: 'BULL', name: '3× long BTC+HYPE · BULL', leverageLabel: '3× long BTC+HYPE', chain: 'HyperEVM', chains: ['HyperEVM'], dex: 'Ensemble Vault', price: 0.67499576, move24h: 0.78, move7d: 29.6, move30d: -9.8, sinceSep30Pct: -76.71, logo: 'bitcoin.webp', isPerp: true, isMeme: false, feeRate: 0.0025, redeemFeeRate: 0.003, depositFeeRate: 0.001, sector: 'perp_token', vaultUsd: 38800, freeCashUsd: 14500, capUsd: 3880, vol24h: '$380K', pool: '$38.8K vault', mcap: '$38.8K vault', rank: 103, sale: 1, hp: 0, sellTested: true, dest: 'perp-tokens', sellStatus: 'Demo · Ensemble ERC-4626' },
    'pt-bear': { id: 'pt-bear', sym: 'BEAR', name: '2× short BTC+ETH+SOL · BEAR', leverageLabel: '2× short BTC+ETH+SOL', chain: 'HyperEVM', chains: ['HyperEVM'], dex: 'Ensemble Vault', price: 6.84680183, move24h: -1.03, move7d: -18.85, move30d: 3.35, sinceSep30Pct: 136.24, logo: 'bitcoin.webp', isPerp: true, isMeme: false, feeRate: 0.0025, redeemFeeRate: 0.003, depositFeeRate: 0.001, sector: 'perp_token', vaultUsd: 22100, freeCashUsd: 8200, capUsd: 2210, vol24h: '$240K', pool: '$22.1K vault', mcap: '$22.1K vault', rank: 104, sale: 1, hp: 0, sellTested: true, dest: 'bear', sellStatus: 'Demo · Ensemble ERC-4626' },
    'pt-ibear': { id: 'pt-ibear', sym: 'iBEAR', name: '2× long BTC+ETH+SOL · iBEAR', leverageLabel: '2× long BTC+ETH+SOL', chain: 'HyperEVM', chains: ['HyperEVM'], dex: 'Ensemble Vault', price: 0.836529, move24h: 0.67, logo: 'bitcoin.webp', isPerp: true, isMeme: false, feeRate: 0.0025, redeemFeeRate: 0.003, depositFeeRate: 0.001, sector: 'perp_token', vaultUsd: 25100, freeCashUsd: 9400, capUsd: 2510, vol24h: '$190K', pool: '$25.1K vault', mcap: '$25.1K vault', rank: 105, sale: 1, hp: 0, sellTested: true, dest: 'perp-tokens', sellStatus: 'Demo · Ensemble ERC-4626' },
    'pt-ibull': { id: 'pt-ibull', sym: 'iBULL', name: '3× short BTC+HYPE · iBULL', leverageLabel: '3× short BTC+HYPE', chain: 'HyperEVM', chains: ['HyperEVM'], dex: 'Ensemble Vault', price: 4.41154568, move24h: -1.3, logo: 'bitcoin.webp', isPerp: true, isMeme: false, feeRate: 0.0025, redeemFeeRate: 0.003, depositFeeRate: 0.001, sector: 'perp_token', vaultUsd: 53100, freeCashUsd: 18600, capUsd: 5310, vol24h: '$275K', pool: '$53.1K vault', mcap: '$53.1K vault', rank: 106, sale: 1, hp: 0, sellTested: true, dest: 'perp-tokens', sellStatus: 'Demo · Ensemble ERC-4626' },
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
      unowned: ['aave', 'uniswap', 'ethena', 'pt-vol'],
      pack: {
        title: 'Whale DeFi 3-Pack',
        subtitle: 'Add AAVE, UNI, and ENA across your wallet chains in one cart.',
        coins: ['aave', 'uniswap', 'ethena'],
        usdEach: 100,
      },
      perpPitch: {
        coinId: 'pt-vol',
        page: 'vol',
        title: 'Partial spot hedge with VOL (6× short BTC)',
        body: '6× short BTC Perp Token · 10% vault cap ($7,640 max on $76.4K vault). 0.25% shop fee · 2× LOL on buys, 1× on sells.',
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
      unowned: ['venice-token', 'aero', 'raydium', 'chainlink'],
      pack: {
        title: 'Solana & Base Momentum 3-Pack',
        subtitle: '3 popping Solana & Base coins above the $5M liquidity floor — one checkout.',
        coins: ['venice-token', 'aero', 'raydium'],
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
      unowned: ['ondo-finance', 'ethena', 'uniswap', 'virtual-protocol'],
      pack: {
        title: 'DeFi & RWA Expansion 3-Pack',
        subtitle: 'Add ONDO, ENA, and UNI on Ethereum & Base alongside your BTC/ETH core.',
        coins: ['ondo-finance', 'ethena', 'uniswap'],
        usdEach: 50,
      },
      perpPitch: {
        coinId: 'pt-vol',
        title: 'Hedge BTC drawdowns with VOL (6× short BTC)',
        body: 'VOL is a 6× short BTC Perp Token (10% vault cap $7,640 on $76.4K vault). 0.25% shop fee · 2× LOL on buys, 1× on sells.',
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
        { id: 'pt-ivol', usd: 1890 },
        { id: 'pt-vol', usd: 4800 },
        { id: 'solana', usd: 10560 },
        { id: 'ethereum', usd: 7500 },
        { id: 'ethena', usd: 6500 },
      ],
      unowned: ['pt-ibear', 'pt-bull', 'pump-fun', 'hyperliquid'],
      pack: {
        title: 'Active Trader 3-Pack',
        subtitle: 'Pair PUMP, HYPE, and SOL momentum across Solana & HyperEVM in one order.',
        coins: ['pump-fun', 'hyperliquid', 'solana'],
        usdEach: 50,
      },
      perpPitch: {
        coinId: 'pt-ivol',
        title: 'Top up iVOL or rotate into iBEAR / BULL',
        body: 'You hold $1,890 in iVOL (10% vault cap $2,890 — $1,000 room left). 0.25% shop fee · 2× LOL on buys, 1× on sells.',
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
      unowned: ['bitcoin', 'ethereum', 'chainlink', 'ondo-finance'],
      pack: {
        title: 'Deploy Cash Blue-Chip 3-Pack',
        subtitle: 'Deploy $150 across BTC, ETH, and LINK on Ethereum & Base in one checkout.',
        coins: ['bitcoin', 'ethereum', 'chainlink'],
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
        title: 'Try BULL (3× long BTC+HYPE)',
        body: 'Multi-asset 3× long BTC+HYPE Perp Token on HyperEVM. 0.25% shop fee · 2× LOL on buys, 1× on sells.',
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
      unowned: ['virtual-protocol', 'venice-token', 'morpho', 'aerodrome-finance'],
      pack: {
        title: 'Starter Base 3-Pack',
        subtitle: 'Split $75 evenly across VIRTUAL, VVV, and MORPHO on Base in a single tap.',
        coins: ['virtual-protocol', 'venice-token', 'morpho'],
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
      addr: '0xDEMO71C9a4E8f02B3D61c9E412A8b7F30d195a48',
      cluster: 'smart',
      clusterName: 'Smart Money Cluster',
      color: '#19c37d',
      chains: ['Ethereum', 'HyperEVM'],
      supplyShare: 2.8,
      totalUsd: 17222400,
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
      addr: '0xDEMO94D2b1C7e3A50F8812d4C6B9e1A03F7c228E',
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
      addr: '0xDEMO52F8e3A1c90D4B72a1E638C5d40B9f21A7c6',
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
      addr: '0xDEMO1A4c88F2b70E9d3315C4a6E2b8F01D77c94E',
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
      addr: '0xDEMO4E91d0A6c82B3f5590E1a7C4d2B80F11a63C',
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
      addr: '0xDEMO6B2e90F4a1C38d772E5a19B0c44D8e21F3b9',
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
      addr: '0xDEMOA7C310E8b49D2f610C8e52A9d31B7c44E8a2',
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

  // --- Shared State helpers (Pass 36: Funding-Asset Ledger, Per-Wallet LOL & Unified Reactive Cart) ---
  const FUNDING_IDS = new Set(['usd-coin', 'tether']);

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
        const balances = parsed.balances && typeof parsed.balances === 'object' ? parsed.balances : {};
        const holdingsByPersona = parsed.holdingsByPersona && typeof parsed.holdingsByPersona === 'object' ? parsed.holdingsByPersona : {};
        const orders = Array.isArray(parsed.orders) ? parsed.orders : [];
        const lolByPersona = parsed.lolByPersona && typeof parsed.lolByPersona === 'object' ? parsed.lolByPersona : {};
        const lolEarned = typeof lolByPersona[personaId] === 'number' ? lolByPersona[personaId] : 0;
        return { personaId, cart, cartsByPersona: { ...cartsByPersona, [personaId]: cart }, balances, holdingsByPersona, orders, lolByPersona, lolEarned };
      }
    } catch (_) {}
    return { personaId: 'guest', cart: [], cartsByPersona: { guest: [] }, balances: {}, holdingsByPersona: {}, orders: [], lolByPersona: {}, lolEarned: 0 };
  }

  function mirrorToShopStore(state) {
    try {
      const p = PERSONAS[state.personaId] || PERSONAS.guest;
      const mapped = (state.cart || []).map((i) => ({ id: i.id, usd: i.usd, side: i.side || 'buy', chain: i.chain }));
      const raw = JSON.parse(localStorage.getItem('world-lol-demo-r4') || '{}') || {};
      raw.cart = mapped;
      raw.personaId = state.personaId;
      raw.p38Wallet = p.id === 'guest' ? null : { id: p.id, name: p.name, cash: getPersonaCash(state, p.id), total: getPersonaTotalPortfolio(state, p.id) };
      raw.orders = state.orders || [];
      raw.lolEarned = getPersonaLol(state, p.id);
      localStorage.setItem('world-lol-demo-r4', JSON.stringify(raw));
      if (window.W && window.W.S) {
        window.W.S.cart = mapped.map((x) => ({ ...x }));
        window.W.S.personaId = state.personaId;
      }
      try {
        window.dispatchEvent(new CustomEvent('wl:cart-sync', { detail: { cart: mapped, personaId: state.personaId } }));
      } catch (_) {}
    } catch (_) {}
  }

  function saveState(state) {
    try {
      const cartsByPersona = { ...(state.cartsByPersona || {}), [state.personaId]: state.cart || [] };
      const lolByPersona = { ...(state.lolByPersona || {}) };
      const payload = {
        personaId: state.personaId,
        cart: state.cart || [],
        cartsByPersona,
        balances: state.balances || {},
        holdingsByPersona: state.holdingsByPersona || {},
        orders: state.orders || [],
        lolByPersona,
        lolEarned: lolByPersona[state.personaId] || 0,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      mirrorToShopStore(payload);
    } catch (_) {}
  }

  function roundCents(n) { return Math.round((Number(n) || 0) * 100) / 100; }

  function isCoinTradable(coin) {
    if (!coin) return false;
    if (coin.sale === 0 || coin.hp === 1 || coin.sellTested === false) return false;
    return true;
  }

  // Pass 37: positions persist chain + contract, so a coin bought on Base stays a Base position when sold.
  let ADDR_MAP = null;
  let addrLoading = null;
  function chainKey(ch) {
    const map = { ethereum: 'Ethereum', solana: 'Solana', base: 'Base', hyperevm: 'HyperEVM', arbitrum: 'Arbitrum', bnb: 'BNB Chain', 'bnb chain': 'BNB Chain', robinhood: 'Robinhood' };
    const k = String(ch || '').toLowerCase();
    return map[k] || ch || '';
  }
  function contractFor(coinId, chain) {
    const coin = resolveCoin(coinId);
    if (!coin) return '';
    if (coin.isPerp) return coin.addr || ('ensemble:' + coinId);
    if (coinId === 'ethereum' && chainKey(chain) !== 'Solana') return 'native:eth:' + String(chainKey(chain)).toLowerCase();
    const list = ADDR_MAP && ADDR_MAP[coinId];
    const chains = Array.isArray(coin.chains) ? coin.chains : [coin.chain];
    if (Array.isArray(list) && list.length) {
      const idx = chains.findIndex((c) => chainKey(c) === chainKey(chain));
      if (idx >= 0 && list[idx]) return list[idx];
      if (list.length === 1 && chains.length === 1) return list[0];
    }
    return 'demo:' + coinId + ':' + String(chainKey(chain)).toLowerCase();
  }
  function loadAddrMap() {
    if (ADDR_MAP || addrLoading) return addrLoading;
    const p29tag = document.querySelector('script[src*="pass29.js"]');
    const url = (p29tag ? new URL(p29tag.src, location.href).href.replace(/assets\/pass29\.js.*$/, '') : '../../') + 'store/data/addr.js';
    addrLoading = fetch(url).then((r) => r.text()).then((txt) => {
      const w = { WD: {} };
      try { new Function('window', 'WD', txt)(w, w.WD); } catch (_) {}
      ADDR_MAP = w.WD.addr || {};
      try {
        const st = loadState();
        let changed = false;
        Object.keys(st.holdingsByPersona || {}).forEach((pid) => {
          (st.holdingsByPersona[pid] || []).forEach((h) => {
            const c = contractFor(h.id, h.chain);
            if (h.contract !== c && String(c).indexOf('demo:') !== 0) { h.contract = c; changed = true; }
          });
        });
        if (changed) saveState(st);
      } catch (_) {}
      syncAll();
    }).catch(() => { ADDR_MAP = {}; });
    return addrLoading;
  }
  function defaultChainForHolding(coin, persona) {
    if (!coin) return 'Ethereum';
    if (coin.isPerp) return 'HyperEVM';
    return resolveChainForPersona(coin, persona);
  }
  function normalizeHolding(h, persona) {
    const coin = resolveCoin(h.id);
    const chain = chainKey(h.chain || defaultChainForHolding(coin, persona));
    return { ...h, chain, contract: h.contract || contractFor(h.id, chain) };
  }
  function getPersonaHoldings(state, personaId) {
    const pid = personaId || (state && state.personaId) || 'guest';
    const p = PERSONAS[pid] || PERSONAS.guest;
    if (state && state.holdingsByPersona && Array.isArray(state.holdingsByPersona[pid])) {
      return state.holdingsByPersona[pid].map((h) => normalizeHolding(h, p));
    }
    return (p.holdings || []).map((h) => normalizeHolding({ id: h.id, usd: h.usd, chain: h.chain }, p));
  }
  function samePosition(h, id, chain) {
    if (h.id !== id) return false;
    if (!chain) return true;
    return chainKey(h.chain) === chainKey(chain);
  }

  function getPersonaCashReserve(state, personaId) {
    const pid = personaId || (state && state.personaId) || 'guest';
    const p = PERSONAS[pid] || PERSONAS.guest;
    if (p.id === 'guest') return 0;
    if (state && state.balances && typeof state.balances[pid] === 'number') return roundCents(state.balances[pid]);
    const initStable = (p.holdings || []).filter((h) => FUNDING_IDS.has(h.id)).reduce((s, h) => s + (Number(h.usd) || 0), 0);
    const targetCash = typeof p.cashUsd === 'number' ? p.cashUsd : p.totalUsd;
    return roundCents(Math.max(0, targetCash - initStable));
  }

  function getPersonaCash(state, personaId) {
    const pid = personaId || (state && state.personaId) || 'guest';
    const p = PERSONAS[pid] || PERSONAS.guest;
    if (p.id === 'guest') return 0;
    const holdings = getPersonaHoldings(state, pid);
    const stableUsd = holdings.filter((h) => FUNDING_IDS.has(h.id)).reduce((s, h) => s + (Number(h.usd) || 0), 0);
    return roundCents(stableUsd + getPersonaCashReserve(state, pid));
  }

  function getPersonaTotalPortfolio(state, personaId) {
    const pid = personaId || (state && state.personaId) || 'guest';
    const p = PERSONAS[pid] || PERSONAS.guest;
    if (p.id === 'guest') return 0;
    const holdings = getPersonaHoldings(state, pid);
    const holdingsUsd = holdings.reduce((s, h) => s + (Number(h.usd) || 0), 0);
    const initHoldingsUsd = (p.holdings || []).reduce((s, h) => s + (Number(h.usd) || 0), 0);
    const initReserve = getPersonaCashReserve({ balances: {} }, pid);
    const curReserve = getPersonaCashReserve(state, pid);
    if (state && state.holdingsByPersona && Array.isArray(state.holdingsByPersona[pid])) {
      const reserveDelta = curReserve - initReserve;
      if (initHoldingsUsd === p.totalUsd && initReserve > 0) {
        return roundCents(Math.max(0, holdingsUsd + reserveDelta));
      }
      return roundCents(Math.max(0, holdingsUsd + curReserve));
    }
    return roundCents(p.totalUsd || holdingsUsd);
  }

  function getPersonaLol(state, personaId) {
    const pid = personaId || (state && state.personaId) || 'guest';
    if (pid === 'guest') return 0;
    return roundCents((state && state.lolByPersona && state.lolByPersona[pid]) || 0);
  }

  function resolveChainForPersona(coin, persona, explicitChain) {
    if (explicitChain) {
      const map = { ethereum: 'Ethereum', solana: 'Solana', base: 'Base', hyperevm: 'HyperEVM', arbitrum: 'Arbitrum', bnb: 'BNB Chain' };
      return map[String(explicitChain).toLowerCase()] || explicitChain;
    }
    if (!coin) return 'Ethereum';
    if (coin.isPerp) return 'HyperEVM';
    const pChains = (persona && Array.isArray(persona.chains)) ? persona.chains : [];
    const cChains = Array.isArray(coin.chains) && coin.chains.length ? coin.chains : [coin.chain];
    for (const pc of pChains) {
      if (cChains.includes(pc)) return pc;
    }
    return coin.chain || 'Ethereum';
  }

  function getPersonaHoldingUsd(personaId, coinId, stateOpt) {
    const st = stateOpt || loadState();
    const list = getPersonaHoldings(st, personaId);
    const h = list.find((x) => x.id === coinId);
    return h ? roundCents(h.usd) : 0;
  }

  // Pass 37: ONE side-aware economics function shared by the storefront cart, checkout, receipts and the shop engine.
  // Locked: spot memes 1% (1x LOL), other spot 0.25% (1x LOL). Ensemble Perp Tokens 0.25% shop fee each way,
  // 2x LOL on buys ($100 buy = $0.25 fee + 50 LOL), 1x LOL on sells ($100 sell = $0.25 fee + 25 LOL).
  // Ensemble's own 0.10% deposit fee is deducted INSIDE the vault from principal (fewer shares), never added on top.
  const CHAIN_NET_BRIDGE_FEE = { Solana: 0.01, Base: 0.02, Arbitrum: 0.03, HyperEVM: 0.04, 'BNB Chain': 0.05, Ethereum: 0.14 };
  function networkBridgeFeeFor(coin, explicitChain) {
    const ch = chainKey(explicitChain || (coin && coin.chain) || 'Ethereum');
    return CHAIN_NET_BRIDGE_FEE[ch] != null ? CHAIN_NET_BRIDGE_FEE[ch] : 0.04;
  }

  function calcItemEconomics(item) {
    const usd = Math.max(0, Number(item.usd) || 0);
    const coin = resolveCoin(item.id) || {};
    const isPerp = Boolean(item.isPerp || coin.isPerp);
    const isMeme = !isPerp && Boolean(coin.isMeme || item.sector === 'meme' || coin.sector === 'meme');
    const side = item.side === 'sell' ? 'sell' : 'buy';
    const feeRate = isMeme ? 0.01 : 0.0025;
    const rawFeeUsd = usd * feeRate;
    const feeUsd = roundCents(rawFeeUsd);
    const networkBridgeFeeUsd = usd > 0 ? networkBridgeFeeFor(coin, item.chain) : 0;
    const lolMult = isPerp ? (side === 'buy' ? 2 : 1) : (isMeme ? 4 : 1);
    const lol = roundCents((usd / 100) * 25 * lolMult);
    const net = roundCents(Math.max(0, usd - rawFeeUsd - networkBridgeFeeUsd));
    const leaves = roundCents(usd + rawFeeUsd + networkBridgeFeeUsd);
    const depositFeeUsd = isPerp && side === 'buy' ? usd * 0.001 : 0;
    return {
      side, isPerp, isMeme, feeRate, rawFeeUsd, feeUsd,
      networkBridgeFeeUsd,
      depositFeeUsd, redeemFeeUsd: 0, redeemFeeRounded: 0, extraRouteUsd: networkBridgeFeeUsd,
      buyLeaves: leaves, sellNetBeforeRoute: roundCents(Math.max(0, usd - rawFeeUsd)), sellArrives: net, lol,
      vaultCreditUsd: isPerp ? roundCents(usd * (1 - (coin.depositFeeRate || 0.001))) : roundCents(usd),
    };
  }

  function calcLolForItem(item) { return calcItemEconomics(item).lol; }

  function enforceVaultCap(coin, nextUsd, personaId, stateOpt) {
    if (!coin || !coin.isPerp || !coin.vaultUsd) return { usd: roundCents(nextUsd), capped: false, maxUsd: Infinity, totalVaultMax: Infinity, alreadyHeld: 0 };
    const capPct = (window.WL_FORMULA_V21 && window.WL_FORMULA_V21.ensembleCapPct) || 0.10;
    const tenPctCap = Math.floor(coin.vaultUsd * capPct * 100) / 100;
    const freeCashCap = typeof coin.freeCashUsd === 'number' ? coin.freeCashUsd : tenPctCap;
    const totalVaultMax = Math.min(tenPctCap, freeCashCap);
    const alreadyHeld = personaId ? getPersonaHoldingUsd(personaId, coin.id, stateOpt) : 0;
    const remainingMax = Math.max(0, roundCents(totalVaultMax - alreadyHeld));
    if (nextUsd > remainingMax) return { usd: remainingMax, capped: true, maxUsd: remainingMax, totalVaultMax, alreadyHeld };
    return { usd: roundCents(nextUsd), capped: false, maxUsd: remainingMax, totalVaultMax, alreadyHeld };
  }

  function confirmPerpTokenRisk(coinOrList, onConfirm) {
    const list = Array.isArray(coinOrList) ? coinOrList : [coinOrList];
    const titleSyms = list.map((c) => c.sym + ' (' + (c.leverageLabel || 'Perp Token') + ')').join(', ');
    const btnSyms = list.map((c) => c.sym).join(' + ');
    const existing = document.querySelector('.p34-risk-backdrop');
    if (existing) existing.remove();
    const back = document.createElement('div');
    back.className = 'p34-risk-backdrop';
    back.innerHTML =
      '<div class="p34-risk-modal" role="dialog" aria-modal="true" aria-labelledby="p34-risk-title">' +
        '<h3 id="p34-risk-title">Before you add ' + esc(titleSyms) + '</h3>' +
        '<div class="p34-risk-modal__warn">Made for days, not weeks. It can go to zero.</div>' +
        '<p>Ensemble Perp Tokens reset leverage on-chain and can lose value fast in choppy markets. 0.25% shop fee each way · 2× LOL on buys, 1× on sells.</p>' +
        '<div class="p34-risk-modal__actions">' +
          '<button type="button" class="p29-btn" data-p34-risk-cancel>Cancel</button>' +
          '<button type="button" class="p29-btn p29-btn--primary" data-p34-risk-ok>I understand · Add ' + esc(btnSyms) + '</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(back);
    back.querySelector('[data-p34-risk-cancel]').addEventListener('click', () => back.remove());
    back.querySelector('[data-p34-risk-ok]').addEventListener('click', () => { back.remove(); onConfirm(); });
  }

  function commitAddToCart(coin, usd, side, onDone) {
    if (!isCoinTradable(coin)) { showToast(coin.sym + ' is blocked — failed or missing live sell-test (sale=0)'); return false; }
    const state = loadState();
    const p = PERSONAS[state.personaId] || PERSONAS.guest;
    if (side === 'sell') {
      // Sell from the actual funded position: use the chain/contract recorded on the holding.
      const positions = getPersonaHoldings(state, p.id).filter((x) => x.id === coin.id && x.usd > 0.005).sort((a, b) => b.usd - a.usd);
      const pos = positions[0] || null;
      const heldUsd = pos ? roundCents(positions.reduce((acc, x) => acc + x.usd, 0)) : 0;
      if (heldUsd <= 0) { showToast('You do not hold ' + coin.sym + ' in this Demo wallet to sell'); return false; }
      const existingSell = state.cart.find((c) => c.id === coin.id && c.side === 'sell');
      const nextSell = Math.min(heldUsd, roundCents((existingSell ? existingSell.usd : 0) + usd));
      if (existingSell) { existingSell.usd = nextSell; existingSell.chain = pos.chain; existingSell.contract = pos.contract; }
      else state.cart.push({ id: coin.id, sym: coin.sym, name: coin.name, chain: pos.chain, contract: pos.contract, logo: coin.logo, isPerp: !!coin.isPerp, sector: coin.sector || 'defi', side: 'sell', usd: nextSell });
      saveState(state);
      syncAll();
      const econ = calcItemEconomics({ id: coin.id, usd: nextSell, isPerp: !!coin.isPerp, sector: coin.sector, side: 'sell' });
      showToast('Queued Sell ' + coin.sym + ' ($' + nextSell.toLocaleString() + ' → $' + econ.sellArrives.toFixed(2) + ' net) · +' + econ.lol.toFixed(2).replace(/\.00$/, '') + ' LOL');
      if (typeof onDone === 'function') onDone(true);
      return true;
    }
    const existing = state.cart.find((c) => c.id === coin.id && (c.side || 'buy') === 'buy');
    const targetUsd = roundCents((existing ? existing.usd : 0) + usd);
    const capRes = enforceVaultCap(coin, targetUsd, p.id, state);
    if (coin.isPerp && capRes.usd <= 0) { showToast(coin.sym + ' is already at the 10% vault cap ($' + capRes.totalVaultMax.toLocaleString() + ')'); return false; }
    if (existing) existing.usd = capRes.usd;
    else { const buyChain = chainKey(resolveChainForPersona(coin, p)); state.cart.push({ id: coin.id, sym: coin.sym, name: coin.name, chain: buyChain, contract: contractFor(coin.id, buyChain), logo: coin.logo, isPerp: !!coin.isPerp, sector: coin.sector || 'defi', side: 'buy', usd: capRes.usd }); }
    saveState(state);
    syncAll();
    const econ = calcItemEconomics({ id: coin.id, usd: capRes.usd, isPerp: !!coin.isPerp, sector: coin.sector, side: 'buy' });
    const capNote = capRes.capped ? ' (capped at $' + capRes.maxUsd.toLocaleString() + ' max)' : '';
    showToast('Added ' + coin.sym + ' ($' + capRes.usd.toLocaleString() + ')' + capNote + ' · +' + econ.lol.toFixed(2).replace(/\.00$/, '') + ' LOL');
    if (typeof onDone === 'function') onDone(true);
    return true;
  }

  function addToCart(coinId, usd = 25, side = 'buy', skipRiskCheck = false, onDone = null) {
    const coin = resolveCoin(coinId);
    if (!coin) { showToast('Coin not found in catalog: ' + coinId); return; }
    if (!isCoinTradable(coin)) { showToast(coin.sym + ' is blocked — failed or missing live sell-test (sale=0)'); return; }
    const cleanUsd = Math.max(1, roundCents(usd));
    if (coin.isPerp && side === 'buy' && !skipRiskCheck) {
      confirmPerpTokenRisk(coin, () => commitAddToCart(coin, cleanUsd, 'buy', onDone));
      return;
    }
    commitAddToCart(coin, cleanUsd, side, onDone);
  }

  function addPackToCart(coinIds, usdEach) {
    const state = loadState();
    const p = PERSONAS[state.personaId] || PERSONAS.guest;
    const each = Math.max(1, roundCents(usdEach || 25));
    const normalizedLegs = (Array.isArray(coinIds) ? coinIds : []).map((entry) => {
      if (entry && typeof entry === 'object') {
        return { id: entry.id || entry.coin || entry.sym, usd: roundCents(Math.max(1, Number(entry.usd) || each)), chain: entry.chain || '' };
      }
      return { id: String(entry), usd: each, chain: '' };
    }).filter((x) => x.id);
    const validLegs = [];
    const skipped = [];
    normalizedLegs.forEach((legSpec) => {
      const coin = resolveCoin(legSpec.id);
      if (!coin || !isCoinTradable(coin)) { skipped.push((coin ? coin.sym : legSpec.id) + ' (blocked)'); return; }
      const existing = state.cart.find((c) => c.id === coin.id && (c.side || 'buy') === 'buy');
      const existingUsd = existing ? existing.usd : 0;
      const capRes = enforceVaultCap(coin, existingUsd + legSpec.usd, p.id, state);
      const addableUsd = roundCents(capRes.usd - existingUsd);
      if (addableUsd <= 0) { skipped.push(coin.sym + ' (vault cap reached)'); return; }
      const legChain = resolveChainForPersona(coin, p, legSpec.chain);
      validLegs.push({ coin, nextUsd: capRes.usd, addedUsd: addableUsd, chain: legChain });
    });
    if (!validLegs.length) { showToast('Pack not added: ' + (skipped.join(', ') || 'no eligible legs')); return; }
    if (skipped.length || validLegs.length < normalizedLegs.length) {
      // Pass 37: packs never partially buy. Nothing is committed unless every leg fits.
      showToast('Pack not added — every coin must fit: ' + (skipped.join(', ') || 'a leg is unavailable') + '. Nothing was added to your cart.');
      return;
    }
    const totalAdded = roundCents(validLegs.reduce((acc, l) => acc + l.addedUsd, 0));
    const packAllIn = roundCents(validLegs.reduce((acc, l) => acc + l.addedUsd + calcItemEconomics({ id: l.coin.id, usd: l.addedUsd, isPerp: !!l.coin.isPerp, sector: l.coin.sector, side: 'buy' }).rawFeeUsd, 0));
    const availCash = getPersonaCash(state, p.id);
    if (p.id !== 'guest' && packAllIn > availCash + 0.001) {
      showToast('Pack not added: $' + packAllIn.toFixed(2) + ' with fees exceeds $' + availCash.toFixed(2) + ' available Demo balance');
      return;
    }
    const commitPack = () => {
      const st = loadState();
      validLegs.forEach((leg) => {
        const existing = st.cart.find((c) => c.id === leg.coin.id && (c.side || 'buy') === 'buy');
        if (existing) { existing.usd = leg.nextUsd; existing.chain = leg.chain; }
        else st.cart.push({ id: leg.coin.id, sym: leg.coin.sym, name: leg.coin.name, chain: chainKey(leg.chain), contract: contractFor(leg.coin.id, leg.chain), logo: leg.coin.logo, isPerp: !!leg.coin.isPerp, sector: leg.coin.sector || 'defi', side: 'buy', usd: leg.nextUsd });
      });
      saveState(st);
      syncAll();
      const skipNote = skipped.length ? ' (skipped: ' + skipped.join(', ') + ')' : '';
      showToast('Added ' + validLegs.length + '-coin pack ($' + totalAdded.toFixed(2).replace(/\.00$/, '') + ')' + skipNote);
    };
    const perpLegs = validLegs.filter((l) => l.coin.isPerp).map((l) => l.coin);
    if (perpLegs.length) confirmPerpTokenRisk(perpLegs, commitPack);
    else commitPack();
  }

  function setPersona(personaId) {
    const state = loadState();
    const prevId = state.personaId;
    const nextId = PERSONAS[personaId] ? personaId : 'guest';
    const cartsByPersona = { ...(state.cartsByPersona || {}), [prevId]: state.cart || [] };
    let nextCart = Array.isArray(cartsByPersona[nextId]) ? [...cartsByPersona[nextId]] : [];
    let migrated = 0;
    if (prevId === 'guest' && nextId !== 'guest' && (state.cart || []).length > 0) {
      for (const item of state.cart) {
        const coin = resolveCoin(item.id);
        if (!coin || !isCoinTradable(coin)) continue;
        const side = item.side === 'sell' ? 'sell' : 'buy';
        if (side === 'sell' && getPersonaHoldingUsd(nextId, coin.id, state) <= 0) continue;
        const existing = nextCart.find((c) => c.id === coin.id && (c.side || 'buy') === side);
        const capRes = side === 'buy' ? enforceVaultCap(coin, (existing ? existing.usd : 0) + item.usd, nextId, state) : { usd: (existing ? existing.usd : 0) + item.usd };
        if (capRes.usd <= 0) continue;
        if (existing) existing.usd = capRes.usd;
        else nextCart.push({ ...item, usd: capRes.usd, side });
        migrated++;
      }
      cartsByPersona.guest = [];
    }
    state.personaId = nextId;
    cartsByPersona[nextId] = nextCart;
    state.cartsByPersona = cartsByPersona;
    state.cart = nextCart;
    saveState(state);
    syncAll();
    const p = PERSONAS[nextId];
    if (nextId === 'guest') showToast('Disconnected Demo wallet · Guest view');
    else showToast(p.shortName + ' · Home updated' + (migrated ? ' (' + migrated + ' guest cart item' + (migrated === 1 ? '' : 's') + ' kept)' : ''));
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
    const phone = isPhone();
    const totalEquity = getPersonaTotalPortfolio(state, p.id);
    const shortNameOnly = p.id === 'guest' ? 'Connect' : p.shortName.split('·')[0].trim();
    const shortPersona = p.id === 'guest' ? 'Connect wallet' : (shortNameOnly + ' · ' + compactUsd(totalEquity));

    document.querySelectorAll('.w-walletbtn, [data-p29-wallet-btn]').forEach((wbtn) => {
      wbtn.setAttribute('data-act', 'wal.open');
      wbtn.setAttribute('data-p29-open-personas', '1');
      const b = wbtn.querySelector('b');
      if (b) b.textContent = shortPersona;
      else wbtn.textContent = shortPersona;
    });

    document.querySelectorAll('.p34-perps-header__pill--solid').forEach((btn) => {
      btn.textContent = shortPersona;
    });

    document.querySelectorAll('.wallet-choice, [data-act="demo.people"]').forEach((demoBtn) => {
      const hasSvg = !!demoBtn.querySelector('svg');
      const label = phone
        ? (p.id === 'guest' ? 'Demo · Connect' : ('Demo · ' + esc(shortNameOnly)))
        : 'Demo';
      demoBtn.innerHTML = label + (hasSvg ? ' <svg class="w-i" aria-hidden="true" focusable="false"><use href="#i-dn"></use></svg>' : '');
    });

    document.querySelectorAll('header *, .w-head *, .w-bal, [data-field*="bal"], [data-field*="walletbtn"]').forEach((el) => {
      if (el.children.length === 0 && /\$(5,868|8,868|5,867)/.test(el.textContent || '')) el.textContent = shortPersona;
    });

    document.querySelectorAll('.w-tabs a:last-child, .p34-phone-nav a:last-child').forEach((a) => {
      const sp = a.querySelector('span');
      if (sp && sp.textContent.trim() === 'LOL') sp.textContent = 'Your coins';
      else if (!sp && a.textContent.trim() === 'LOL') a.textContent = 'Your coins';
    });

    const count = state.cart.length;
    const total = roundCents(state.cart.reduce((s, i) => s + i.usd, 0));
    document.querySelectorAll('.w-cartbtn, [data-p29-cart-link], .w-tabs a[href*="cart"], .p34-phone-nav a[href*="cart"]').forEach((cartLink) => {
      cartLink.querySelectorAll('.cart-count, .w-cartbtn__n, .p34-perps-header__badge').forEach((oldB) => oldB.remove());
      cartLink.querySelectorAll('b, small, em, span').forEach((ch) => {
        if (/\$101\.28|\$\d+\.\d{2}/.test(ch.textContent || '') && !ch.classList.contains('p29-cart-badge')) {
          if (ch.tagName === 'SPAN') ch.textContent = 'Cart';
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

    // Formula v2.1 live shelf scoring & eligibility filter (using window.__wlSettings)
    const formulaCfg = window.__wlSettings || null;
    const parseNum = (v) => {
      if (typeof v === 'number') return v;
      const m = String(v || '').replace(/[$,]/g, '').match(/([\d.]+)\s*([KMBT]?)/i);
      if (!m) return 0;
      const mult = { '': 1, K: 1e3, M: 1e6, B: 1e9, T: 1e12 }[(m[2] || '').toUpperCase()] || 1;
      return parseFloat(m[1]) * mult;
    };
    const sigOf = (cid) => (window.WL_SIGNALS && window.WL_SIGNALS[cid]) || null;
    const shelfKeyFor = (rk) => {
      if (/meme/.test(rk)) return 'memes';
      if (/blue/.test(rk)) return 'blue_chips';
      if (/defi/.test(rk)) return 'defi';
      if (/ai/.test(rk)) return 'ai';
      if (/popular|hot/.test(rk)) return 'popular';
      if (/week|spike/.test(rk)) return 'volume_spike';
      return 'popular';
    };
    const WEIGHTS = {
      market_hero: { wV: 0.35, wP: 0.20, wL: 0.25, wM: 0.05, wH: 0.07, wS: 0.08 },
      volume_spike: { wV: 0.25, wP: 0.35, wL: 0.10, wM: 0.12, wH: 0.08, wS: 0.10 },
      memes: { wV: 0.20, wP: 0.35, wL: 0.10, wM: 0.15, wH: 0.10, wS: 0.10 },
      blue_chips: { wV: 0.35, wP: 0.12, wL: 0.33, wM: 0.05, wH: 0.07, wS: 0.08 },
      defi: { wV: 0.35, wP: 0.20, wL: 0.25, wM: 0.05, wH: 0.05, wS: 0.10 },
      ai: { wV: 0.30, wP: 0.30, wL: 0.15, wM: 0.10, wH: 0.05, wS: 0.10 },
      popular: { wV: 0.30, wP: 0.25, wL: 0.20, wM: 0.08, wH: 0.09, wS: 0.08 },
    };
    const metricsOf = (cid) => {
      const c = resolveCoin(cid) || {};
      const sig = sigOf(cid);
      const dexVol = sig && sig[0] != null ? Number(sig[0]) : (Number(c.vol24hUsd) || parseNum(c.vol24h));
      const pool = Number(c.poolUsd) || parseNum(c.pool);
      const holders = sig && sig[2] != null ? Number(sig[2]) : 0;
      const buys = sig && sig[3] != null ? Number(sig[3]) : 0;
      const sells = sig && sig[4] != null ? Number(sig[4]) : 0;
      const smart = sig && sig[5] != null ? Number(sig[5]) : 0;
      // Token-specific pace proxy: 24h DEX trades relative to holder base, clamped like v2.1 pace.
      const pace = Math.min(6, Math.max(0.25, holders > 0 ? ((buys + sells) / Math.max(1, holders)) * 40 : 1));
      return { c, dexVol, pool, holders: Math.min(50, Math.max(-5, Math.log10(Math.max(1, holders)) * 6)), pace, smart, buys, sells };
    };
    const scoreShelf = (ids, shelfKey) => {
      const w = WEIGHTS[shelfKey] || WEIGHTS.popular;
      const ms = ids.map(metricsOf);
      const logV = ms.map((m) => Math.log10(Math.max(1, m.dexVol)));
      const logP = ms.map((m) => Math.log10(Math.max(1, m.pool)));
      const paces = ms.map((m) => m.pace);
      const holds = ms.map((m) => m.holders);
      const smarts = ms.map((m) => Math.min(25000000, Math.max(-5000000, m.smart)));
      const norm = (arr, i) => { const mn = Math.min(...arr), mx = Math.max(...arr); return mx === mn ? 0.5 : (arr[i] - mn) / (mx - mn); };
      return ids.map((cid, i) => {
        const c = ms[i].c;
        const mv = Number(c.move24h) || 0;
        const moveScore = Math.min(1, Math.max(0, (mv + 30) / 130));
        const chainMatch = (p.id !== 'guest' && Array.isArray(p.chains))
          ? ((Array.isArray(c.chains) ? c.chains : [c.chain]).some((ch) => p.chains.includes(ch)) ? 1.08 : 1.0)
          : 1.0;
        const score = (w.wV * norm(logV, i) + w.wP * norm(paces, i) + w.wL * norm(logP, i) + w.wM * moveScore + w.wH * norm(holds, i) + w.wS * norm(smarts, i)) * chainMatch;
        const eligible = isCoinTradable(c);
        return { cid, score: eligible ? score : -1e9 };
      });
    };
    rows.forEach((row) => {
      row.setAttribute('data-formula-v21', (formulaCfg && formulaCfg.version) || '2.1');
      const rk = row.dataset.k || '';
      if (rk.includes('ptoks') || rk.includes('trios') || rk.includes('bubbles')) return;
      const tiles = Array.from(row.querySelectorAll('article[data-coin]'));
      if (tiles.length < 2) return;
      const container = tiles[0].parentElement;
      if (!container) return;
      const ids = tiles.map((el) => el.dataset.coin);
      const scores = scoreShelf(ids, shelfKeyFor(rk));
      const scored = tiles.map((el, idx) => ({ el, idx, score: scores[idx].score }));
      scored.sort((a, b) => (b.score - a.score) || (a.idx - b.idx));
      const f = document.createDocumentFragment();
      scored.forEach((x) => f.appendChild(x.el));
      container.appendChild(f);
      row.setAttribute('data-formula-v21', (formulaCfg && formulaCfg.version) || '2.1');
    });

    const heroSec = document.querySelector('section.p-picks');
    if (heroSec) {
      const heroTiles = Array.from(heroSec.querySelectorAll('article[data-coin]'));
      if (heroTiles.length > 1) {
        const container = heroTiles[0].parentElement;
        const ids = heroTiles.map((el) => el.dataset.coin);
        const scores = scoreShelf(ids, 'market_hero');
        const scored = heroTiles.map((el, idx) => ({ el, idx, score: scores[idx].score }));
        scored.sort((a, b) => (b.score - a.score) || (a.idx - b.idx));
        scored.forEach((x) => container.appendChild(x.el));
        heroSec.setAttribute('data-formula-v21', '2.1');
        heroSec.setAttribute('data-p37-hero-ranked', scored.map((x) => x.el.dataset.coin).join(','));
      }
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
    const st = loadState();
    const liveHoldings = getPersonaHoldings(st, p.id);
    const liveTotalUsd = getPersonaTotalPortfolio(st, p.id);
    const liveLol = getPersonaLol(st, p.id);
    const ownedSet = new Set(liveHoldings.filter((h) => h.usd > 0.01).map((h) => h.id));
    const chainMatchesPersona = (c) => {
      if (!c || !isCoinTradable(c) || c.isPerp || FUNDING_IDS.has(c.id)) return false;
      const pChains = Array.isArray(p.chains) ? p.chains : [];
      if (!pChains.length) return true;
      const cChains = Array.isArray(c.chains) && c.chains.length ? c.chains : [c.chain];
      return cChains.some((ch) => pChains.includes(ch));
    };
    // Pass 37: Formula v2.1 eligibility gates for packs — sell-test passed, pool >= $500K, 24h volume >= $5M.
    const packEligible = (cid) => {
      const c = resolveCoin(cid);
      if (!c || !chainMatchesPersona(c)) return false;
      const vol = Number(c.vol24hUsd) || 0;
      const pool = Number(c.poolUsd) || 0;
      if (c.sector === 'stable' || c.aisle === 'stable' || FUNDING_IDS.has(c.id)) return false;
      return vol >= 5000000 && pool >= 500000;
    };
    const rankByFormula = (ids) => {
      const list = ids.filter((id, i) => ids.indexOf(id) === i);
      if (list.length < 2) return list;
      const scored = list.map((cid) => {
        const c = resolveCoin(cid) || {};
        return { cid, v: Math.log10(Math.max(1, Number(c.vol24hUsd) || 1)) + Math.log10(Math.max(1, Number(c.poolUsd) || 1)) * 0.6 };
      });
      scored.sort((a, b) => b.v - a.v || a.cid.localeCompare(b.cid));
      return scored.map((x) => x.cid);
    };
    const dynamicUnowned = rankByFormula((p.unowned || []).filter((cid) => !ownedSet.has(cid) && packEligible(cid)));
    if (dynamicUnowned.length < 4) {
      const pool = rankByFormula(Object.values(COINS).filter((c) => !ownedSet.has(c.id) && !dynamicUnowned.includes(c.id) && packEligible(c.id)).map((c) => c.id));
      for (const cid of pool) {
        if (dynamicUnowned.length >= 4) break;
        dynamicUnowned.push(cid);
      }
    }
    const dynamicPackCoins = p.pack ? p.pack.coins.filter((cid) => !ownedSet.has(cid) && packEligible(cid)) : [];
    if (p.pack && dynamicPackCoins.length < 3) {
      for (const cid of dynamicUnowned) {
        if (dynamicPackCoins.length >= 3) break;
        if (!dynamicPackCoins.includes(cid) && packEligible(cid)) dynamicPackCoins.push(cid);
      }
    }
    if (p.pack && dynamicPackCoins.length < 3) {
      const pool = rankByFormula(Object.values(COINS).filter((c) => !ownedSet.has(c.id) && packEligible(c.id)).map((c) => c.id));
      for (const cid of pool) {
        if (dynamicPackCoins.length >= 3) break;
        if (!dynamicPackCoins.includes(cid)) dynamicPackCoins.push(cid);
      }
    }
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
    const unownedHtml = dynamicUnowned.slice(0, 4).map((cid) => {
      const c = resolveCoin(cid);
      if (!c) return '';
      const up = c.move24h >= 0;
      const dispChain = resolveChainForPersona(c, p);
      const dest = c.isPerp ? perpDest(cid) : '../coin/' + vf + '?coin=' + encodeURIComponent(cid);
      return '<div class="p29-mini-coin" data-p36-unowned="' + esc(cid) + '">' +
        '<a class="p29-mini-coin__top" href="' + dest + '">' +
          '<img src="' + rPrefix + 'logos/' + c.logo + '" alt="" width="22" height="22">' +
          '<div><div class="p29-mini-coin__sym">' + esc(c.sym) + '</div>' +
          '<div class="p29-mini-coin__mv ' + (up ? 'is-up' : 'is-dn') + '">' + (up ? '+' : '') + c.move24h.toFixed(1) + '%</div></div>' +
        '</a>' +
        '<div class="p29-mini-coin__foot">' +
          '<span style="font-size:10.5px;color:var(--p29-muted);font-weight:700;">' + esc(dispChain) + '</span>' +
          '<button type="button" class="p29-btn p29-btn--primary p29-btn--sm" data-p29-add="' + esc(cid) + '" data-p29-usd="25">+$25</button>' +
        '</div>' +
      '</div>';
    }).join('');

    const ownedHtml = liveHoldings.map((h) => {
      const c = resolveCoin(h.id);
      if (!c) return '';
      const dest = c.isPerp ? perpDest(h.id) : '../coin/' + vf + '?coin=' + encodeURIComponent(h.id);
      return '<a class="p29-owned-chip" href="' + dest + '">' +
        esc(c.sym) + ' · $' + h.usd.toLocaleString() +
      '</a>';
    }).join('');

    const effPackCoins = dynamicPackCoins.length ? dynamicPackCoins : (p.pack ? p.pack.coins : []);
    const packTotal = p.pack ? effPackCoins.length * p.pack.usdEach : 75;
    const packCoins = p.pack ? effPackCoins.map((id) => resolveCoin(id)?.sym || id).join(' + ') : '';
    const packReplaced = !!(p.pack && effPackCoins.join(',') !== p.pack.coins.join(','));
    const packSubtitle = p.pack ? (packReplaced
      ? ('Updated for this wallet: ' + effPackCoins.map((id) => { const c = resolveCoin(id); return (c ? c.sym : id) + ' on ' + resolveChainForPersona(c, p); }).join(', ') + '. Every coin passed the sell check and clears the $5M volume floor.')
      : (p.pack.subtitle || (packCoins + ' in one cross-chain checkout.'))) : '';
    const perpCoin = p.perpPitch ? resolveCoin(p.perpPitch.coinId) : null;
    const topupTarget = liveHoldings.find((h) => !FUNDING_IDS.has(h.id)) || { id: dynamicUnowned[0] || 'bitcoin' };
    const topupCoin = resolveCoin(topupTarget.id);

    const phone = isPhone();
    bar.classList.toggle('p29-bar--phone', phone);
    if (phone) {
      renderPhonePersonalizationBar(bar, p, { vf, unownedHtml, ownedHtml, packTotal, packCoins, effPackCoins, perpCoin, perpDest, packSubtitle });
      return;
    }
    bar.innerHTML =
      '<div class="p29-bar__card">' +
        '<div class="p29-bar__top">' +
          '<div class="p29-bar__who">' +
            '<span class="p29-dot" aria-hidden="true"></span>' +
            '<strong>Personalized for ' + esc(p.name) + '</strong>' +
            '<span class="p29-pill">$' + liveTotalUsd.toLocaleString() + ' across ' + p.chains.length + (p.chains.length === 1 ? ' chain' : ' chains') + '</span>' +
            (liveLol > 0 ? '<span class="p29-pill p29-pill--up">+' + liveLol + ' LOL</span>' : '') +
            '<span class="p29-pill p29-pill--violet">Formula v2.1</span>' +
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
                '<p style="margin:0 0 8px;font-size:12.5px;color:var(--p29-muted);">' + esc(packSubtitle) + '</p>' +
                '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">' +
                  '<button type="button" class="p29-btn p29-btn--primary p29-btn--sm" data-p29-add-pack="' + esc(effPackCoins.join(',')) + '" data-p29-usd="' + p.pack.usdEach + '">Buy 3-Pack (' + esc(packCoins) + ') · $' + packTotal + '</button>' +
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
        '<p class="p29-pitch-copy">' + esc(bits.packSubtitle || p.pack.subtitle) + '</p>' +
        '<div class="p29-pitch-row">' +
          '<button type="button" class="p29-btn p29-btn--primary p29-btn--sm" data-p29-add-pack="' + esc((bits.effPackCoins || p.pack.coins).join(',')) + '" data-p29-usd="' + p.pack.usdEach + '">Add ' + esc(bits.packCoins) + ' ($' + bits.packTotal + ')</button>' +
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
    const rawSlug = qs.get('coin');
    const slug = rawSlug || (at.startsWith('coin/') ? at.slice(5) : 'ethereum');
    const resolved = resolveCoin(slug);
    if (rawSlug && !resolved) {
      document.title = 'world.lol · Token not found';
      const h1 = document.querySelector('h1');
      if (h1) h1.textContent = 'Token not found (' + rawSlug + ')';
      const mainEl = document.querySelector('main');
      if (mainEl && !document.getElementById('p35-unknown-coin')) {
        const ban = document.createElement('div');
        ban.id = 'p35-unknown-coin';
        ban.className = 'p35-blocked-banner';
        ban.innerHTML = 'Unknown token ID <code>' + esc(rawSlug) + '</code>. Trading is disabled — <a href="../home/' + viewFile() + '" style="color:#991b1b;text-decoration:underline;">return to Home storefront</a>.';
        mainEl.insertBefore(ban, mainEl.firstChild);
      }
      document.querySelectorAll('button[data-act="coin.add"], button[data-act="direct"]').forEach((b) => { b.disabled = true; b.style.opacity = '0.45'; });
      return;
    }
    const coin = resolved || COINS.ethereum;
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
          if (/\$1,57[678]/.test(next)) next = next.replace(/\$1,57[678](\.\d+)?/g, () => hiPx);
          if (/\$1,45[890]/.test(next)) next = next.replace(/\$1,45[890](\.\d+)?/g, () => loPx);
          if (/\$183\.4\d?B/.test(next)) next = next.replace(/\$183\.4\d?B/g, () => coin.mcap || '—');
          if (/\+2\.1%/.test(next)) next = next.replace(/\+2\.1%/g, () => mvStr);
          if (/ETH on Ethereum/.test(next)) next = next.replace(/ETH on Ethereum/g, () => coin.sym + ' on ' + coin.chain);
          if (/\bBuy ETH\b/.test(next)) next = next.replace(/\bBuy ETH\b/g, () => 'Buy ' + coin.sym);
          if (/\bUniswap\b/.test(next) && coin.dex && coin.dex !== 'Uniswap') next = next.replace(/\bUniswap\b/g, () => coin.dex);
          if (/^Ethereum$/.test(next.trim())) next = coin.chain;
          if (next !== txt) node.nodeValue = next;
        }
      }
    }
      const fmtPct = (v) => (Number(v) >= 0 ? '+' : '−') + (Math.round(Math.abs(Number(v) || 0) * 100) / 100).toFixed(2).replace(/\.00$/, '.0') + '%';
      const syncChangePill = (sel, val) => {
        const b = document.querySelector(sel);
        if (!b) return;
        const num = Number(val) || 0;
        const isUp = num >= 0;
        b.textContent = fmtPct(num);
        const pill = b.closest('.w-pill');
        if (pill) {
          pill.classList.toggle('w-pill--up', isUp);
          pill.classList.toggle('w-pill--down', !isUp);
          const useEl = pill.querySelector('svg use');
          if (useEl) useEl.setAttribute('href', isUp ? '#i-up' : '#i-down');
        }
      };
      syncChangePill('[data-field="coin.w-pill.1"]', coin.move24h);
      syncChangePill('[data-field="coin.w-pill.3"]', coin.move7d);
      syncChangePill('[data-field="coin.w-pill.5"]', coin.move30d);
      const chartSvg = document.querySelector('.w-chart__plot svg.w-spark--big, .w-plot svg.w-spark, svg.w-spark--big');
      if (chartSvg) {
        // Pass 37: draw the recorded Demo price history for the selected timeframe (same encoded
        // series the Home tiles use) and pin the last point + dot to the displayed current price.
        const LINE_ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
        const decodeLine = (entry) => {
          if (!entry || !entry[2]) return null;
          const lo = Number(entry[0]), hi = Number(entry[1]), str = String(entry[2]);
          const out = [];
          for (const ch of str) {
            const v = LINE_ALPHABET.indexOf(ch);
            if (v < 0) continue;
            out.push(lo + (v / 63) * (hi - lo));
          }
          return out.length >= 2 ? out : null;
        };
        const seriesFor = (tfKey) => {
          const WD = window.WD || {};
          let entry = null;
          if (tfKey === 'm' || tfKey === 'y') entry = WD[tfKey] && WD[tfKey][coin.id];
          else {
            const pair = (WD.l0 && WD.l0[coin.id]) || (WD.l1 && WD.l1[coin.id]);
            if (pair) entry = pair[tfKey === 'd' ? 0 : 1];
          }
          return decodeLine(entry);
        };
        const TF_LABEL = { d: '24H', w: '7D', m: '30D', y: '1Y' };
        const tfMoveOf = (tfKey) => tfKey === 'w' ? Number(coin.move7d) : tfKey === 'm' ? Number(coin.move30d) : tfKey === 'y' ? Number(coin.sinceSep30Pct ?? coin.move30d) : Number(coin.move24h);
        let activeTf = 'd';
        const renderCoinChart = (tfKey) => {
          activeTf = tfKey;
          const recorded = seriesFor(tfKey);
          const endPx = Math.max(1e-12, Number(coin.price) || 1);
          let prices;
          let source;
          if (recorded) {
            prices = recorded.slice();
            prices[prices.length - 1] = endPx;
            source = 'recorded';
          } else {
            const mv = Number(tfMoveOf(tfKey)) || 0;
            const startPx = endPx / Math.max(0.05, 1 + mv / 100);
            const steps = 36;
            const seed = coin.id.split('').reduce((acc, ch, idx) => acc + ch.charCodeAt(0) * (idx + 7), 11) + tfKey.charCodeAt(0);
            const amp = Math.max(Math.abs(endPx - startPx) * 0.35, endPx * 0.012);
            prices = [];
            for (let i = 0; i <= steps; i++) {
              const t = i / steps;
              const base = startPx + (endPx - startPx) * t;
              const wobble = Math.sin(t * Math.PI * 3 + seed % 7) * 0.6 + Math.sin(t * Math.PI * 7 + (seed % 13)) * 0.4;
              prices.push(base + wobble * amp * Math.sin(t * Math.PI));
            }
            prices[prices.length - 1] = endPx;
            source = 'demo-curve';
          }
          const minP = Math.min(...prices);
          const maxP = Math.max(...prices);
          const pad = Math.max((maxP - minP) * 0.06, maxP * 0.0005);
          const lo = minP - pad, hi = maxP + pad;
          const rng = Math.max(1e-12, hi - lo);
          const vb = (chartSvg.getAttribute('viewBox') || '0 0 100 100').split(/\s+/).map(Number);
          const W = vb[2] || 100, H = vb[3] || 100;
          const n = prices.length;
          const lineCmds = [];
          let lastX = '100', lastY = '50';
          for (let i = 0; i < n; i++) {
            const x = ((i / (n - 1)) * W).toFixed(2);
            const y = (92 - ((prices[i] - lo) / rng) * 84).toFixed(2);
            lineCmds.push((i === 0 ? 'M' : 'L') + x + ' ' + y);
            lastX = x; lastY = y;
          }
          const lineD = lineCmds.join('');
          const areaD = lineD + 'L' + W.toFixed(2) + ' ' + H.toFixed(2) + 'L0 ' + H.toFixed(2) + 'Z';
          const up = prices[n - 1] >= prices[0];
          chartSvg.innerHTML =
            '<path class="w-spark__a" d="' + areaD + '"></path>' +
            '<path class="w-spark__l" d="' + lineD + '"></path>' +
            '<circle class="w-spark__dot" cx="' + lastX + '" cy="' + lastY + '" r="2.2" fill="currentColor"></circle>';
          chartSvg.classList.toggle('is-up', up);
          chartSvg.classList.toggle('is-down', !up);
          chartSvg.setAttribute('data-p37-coin-series', coin.id);
          chartSvg.setAttribute('data-p35-coin-series', coin.id);
          chartSvg.setAttribute('data-p37-tf', tfKey);
          chartSvg.setAttribute('data-p37-points', String(n));
          chartSvg.setAttribute('data-p37-source', source);
          chartSvg.setAttribute('data-p37-end-price', String(endPx));
          chartSvg.setAttribute('data-p37-min', String(minP));
          chartSvg.setAttribute('data-p37-max', String(maxP));
          const hiEl = document.querySelector('.w-chart__plot .w-plot__hi, .w-plot__hi');
          const loEl = document.querySelector('.w-chart__plot .w-plot__lo, .w-plot__lo');
          const fmtAxis = (v) => v >= 1 ? formatPrice(v) : '$' + Number(v).toPrecision(4).replace(/\.?0+$/, '');
          if (hiEl) hiEl.textContent = fmtAxis(maxP);
          if (loEl) loEl.textContent = fmtAxis(minP);
          const plotIn = chartSvg.closest('.w-plot__in');
          if (plotIn) {
            plotIn.setAttribute('data-read', tfKey);
            plotIn.setAttribute('aria-label', coin.name + ', ' + (TF_LABEL[tfKey] || '24H') + ': ' + fmtPct(tfMoveOf(tfKey)) + ', ends at ' + formatPrice(endPx));
          }
          const plot = chartSvg.closest('.w-plot');
          if (plot) plot.setAttribute('data-span', tfKey);
        };
        let candleMode = false;
        const renderCoinChartOrCandles = (tfKey) => {
          renderCoinChart(tfKey);
          if (!candleMode) return;
          const recorded = seriesFor(tfKey);
          const endPx = Math.max(1e-12, Number(coin.price) || 1);
          const pts = recorded ? recorded.slice() : [];
          if (!pts.length) {
            const mv = Number(tfMoveOf(tfKey)) || 0;
            const startPx = endPx / Math.max(0.05, 1 + mv / 100);
            for (let i = 0; i <= 24; i++) pts.push(startPx + (endPx - startPx) * (i / 24) + Math.sin(i * 1.1) * Math.abs(endPx - startPx) * 0.15);
          }
          pts[pts.length - 1] = endPx;
          const minP = Math.min(...pts), maxP = Math.max(...pts);
          const pad = Math.max((maxP - minP) * 0.08, maxP * 0.001);
          const lo = minP - pad, hi = maxP + pad, rng = Math.max(1e-12, hi - lo);
          const yOf = (v) => 92 - ((v - lo) / rng) * 84;
          const bars = Math.min(24, Math.max(8, Math.floor(pts.length / 2)));
          const step = pts.length / bars;
          const wBar = (100 / bars) * 0.56;
          let svgStr = '';
          for (let i = 0; i < bars; i++) {
            const slice = pts.slice(Math.floor(i * step), Math.max(Math.floor((i + 1) * step), Math.floor(i * step) + 1));
            const o = slice[0], c = slice[slice.length - 1], h = Math.max(...slice), l = Math.min(...slice);
            const cx = ((i + 0.5) / bars) * 100;
            const up = c >= o;
            const col = up ? '#0d7a5f' : '#c0262d';
            const top = Math.min(yOf(o), yOf(c)), bot = Math.max(yOf(o), yOf(c));
            svgStr += '<line x1="' + cx.toFixed(2) + '" y1="' + yOf(h).toFixed(2) + '" x2="' + cx.toFixed(2) + '" y2="' + yOf(l).toFixed(2) + '" stroke="' + col + '" stroke-width="0.9"></line>' +
              '<rect x="' + (cx - wBar / 2).toFixed(2) + '" y="' + top.toFixed(2) + '" width="' + wBar.toFixed(2) + '" height="' + Math.max(1.2, bot - top).toFixed(2) + '" fill="' + col + '" rx="0.4"></rect>';
          }
          chartSvg.innerHTML = svgStr;
          chartSvg.setAttribute('data-p38-candles', '1');
        };
        const syncTfButtons = (tfKey) => {
          document.querySelectorAll('button[data-act="coin.span"]').forEach((btn) => {
            if (btn.dataset.a === 'k') btn.setAttribute('aria-pressed', candleMode ? 'true' : 'false');
            else btn.setAttribute('aria-pressed', btn.dataset.a === tfKey ? 'true' : 'false');
          });
        };
        const loadSeriesData = () => {
          const tag = document.querySelector('script[src*="pass29.js"]');
          const root = tag ? new URL(tag.src, location.href).href.replace(/assets\/pass29\.js.*$/, '') : '../../';
          const keys = { 'lines-0': 'l0', 'lines-1': 'l1', 'lines-m': 'm', 'lines-y': 'y' };
          const need = Object.keys(keys).filter((f) => !(window.WD && window.WD[keys[f]]));
          return Promise.all(need.map((f) => new Promise((res) => {
            const sc = document.createElement('script');
            sc.src = root + 'store/data/' + f + '.js';
            sc.onload = res; sc.onerror = res;
            document.head.appendChild(sc);
          })));
        };
        renderCoinChart('d');
        loadSeriesData().then(() => renderCoinChart(activeTf));
        document.addEventListener('click', (ev) => {
          const tab = ev.target.closest && ev.target.closest('button[data-act="coin.span"], button[data-span], button[data-act="span"]');
          if (!tab) return;
          const raw = String(tab.dataset.a || tab.dataset.span || '').toLowerCase();
          ev.preventDefault();
          ev.stopPropagation();
          ev.stopImmediatePropagation();
          if (raw === 'k') {
            candleMode = !candleMode;
            renderCoinChartOrCandles(activeTf);
            syncTfButtons(activeTf);
            return;
          }
          const tfKey = ['d', 'w', 'm', 'y'].includes(raw) ? raw : 'd';
          renderCoinChartOrCandles(tfKey);
          syncTfButtons(tfKey);
        }, true);
      }
    if (coin.id !== 'ethereum') {
      document.querySelectorAll('span').forEach((el) => {
        if (el.textContent.trim() === 'Lands on' && el.nextElementSibling) {
          el.nextElementSibling.textContent = coin.chain;
        }
      });
    }

    if (!isCoinTradable(coin)) {
      const mainEl3 = document.querySelector('main');
      if (mainEl3 && !document.getElementById('p35-sale0-banner')) {
        const ban = document.createElement('div');
        ban.id = 'p35-sale0-banner';
        ban.className = 'p35-blocked-banner';
        ban.textContent = coin.sym + ' cannot be bought right now: ' + (coin.sellStatus || 'Not sell-tested yet') + ' (sale=0 quality gate).';
        mainEl3.insertBefore(ban, mainEl3.firstChild);
      }
    }

    let orderAmt = 25;
    let activeSide = 'buy';
    const addBtn = document.querySelector('button[data-act="coin.add"]');
    const buyNowBtn = document.querySelector('button[data-act="direct"]');

    const buyBox = document.querySelector('.w-buy, .w-cp__side, [data-buy-box], [data-is="buy"]');

    const syncCoinOrderBox = () => {
      const qty = orderAmt / Math.max(1e-9, coin.price);
      const minQty = qty * 0.997;
      const fmtQty = (q) => q >= 100 ? Math.round(q).toLocaleString() : q.toFixed(q >= 1 ? 3 : 5);
      const econ = calcItemEconomics({ id: coin.id, usd: orderAmt, isPerp: !!coin.isPerp, isMeme: !!coin.isMeme, side: activeSide });
      const feePctStr = coin.isMeme ? '1%' : '0.25%';
      const scope = buyBox || document;
      const summaryEl = scope.querySelector('[data-field="coin.s-more.1"], details.s-more summary');
      const feeDisp = econ.rawFeeUsd >= 0.01 ? '$' + econ.rawFeeUsd.toFixed(2) : '$' + econ.rawFeeUsd.toFixed(4);
      if (summaryEl) {
        summaryEl.textContent = (activeSide === 'sell' ? ('You get $' + econ.sellArrives.toFixed(2) + ' USDC') : ('You pay $' + econ.buyLeaves.toFixed(2))) + ' · fee ' + feePctStr + ' (' + feeDisp + ') + $' + econ.networkBridgeFeeUsd.toFixed(2) + ' net · +' + econ.lol.toFixed(2).replace(/\.00$/, '') + ' LOL';
      }
      const feeBill = scope.querySelector('[data-field="coin.w-bill.3"]');
      if (feeBill) feeBill.textContent = 'world.lol fee ' + feePctStr;
      const feeAmt = scope.querySelector('[data-field="coin.w-bill.4"]');
      if (feeAmt) feeAmt.textContent = feeDisp;
      scope.querySelectorAll('dt, span, div').forEach((el) => {
        if (el.children.length === 0 && /^world\.lol fee (0\.25%|1%)$/.test((el.textContent || '').trim())) el.textContent = 'world.lol fee ' + feePctStr;
      });
      const earnEl = scope.querySelector('[data-field="coin.w-earn.1"]');
      if (earnEl) earnEl.textContent = '+' + econ.lol.toFixed(2).replace(/\.00$/, '') + ' LOL';
      const getAboutEl = scope.querySelector('[data-field="coin.w-bill.1"]');
      if (getAboutEl) getAboutEl.textContent = activeSide === 'sell' ? ('$' + econ.sellArrives.toFixed(2) + ' USDC') : (fmtQty(qty) + ' ' + coin.sym);
      const minEl = scope.querySelector('[data-field="coin.w-bill.2"]');
      if (minEl) minEl.textContent = activeSide === 'sell' ? ('$' + roundCents(econ.sellArrives * 0.997).toFixed(2) + ' USDC') : (fmtQty(minQty) + ' ' + coin.sym);
      scope.querySelectorAll('dd').forEach((dd) => {
        if (dd === getAboutEl || dd === minEl) return;
        if (/0\.42684\s*SOL/i.test(dd.textContent || '') || new RegExp('\\b(ETH|' + coin.sym.replace(/[.*+?^$()|[\]\\]/g, '\\$&') + ')\\b').test(dd.textContent || '')) {
          dd.textContent = activeSide === 'sell' ? ('$' + econ.sellArrives.toFixed(2) + ' USDC') : (fmtQty(qty) + ' ' + coin.sym);
        }
      });
      let allInRow = scope.querySelector('[data-p38-allin-row]');
      const billList = scope.querySelector('.w-bill, dl');
      if (billList && !allInRow) {
        allInRow = document.createElement('div');
        allInRow.setAttribute('data-p38-allin-row', '1');
        allInRow.innerHTML = '<dt>You pay (all-in)</dt><dd data-p38-you-pay></dd>';
        billList.appendChild(allInRow);
      }
      const ypEl = scope.querySelector('[data-p38-you-pay]');
      if (ypEl) ypEl.textContent = activeSide === 'sell' ? ('$' + econ.sellArrives.toFixed(2) + ' arrives') : ('$' + econ.buyLeaves.toFixed(2));
      scope.querySelectorAll('.w-buy__amt button, button[data-act="coin.amt"]').forEach((b) => {
        const bv = Number(String(b.dataset.a || b.textContent || '').replace(/[^0-9.]/g, ''));
        b.setAttribute('aria-pressed', bv === orderAmt ? 'true' : 'false');
      });
      const blocked = !isCoinTradable(coin);
      if (addBtn) {
        addBtn.dataset.a = coin.id + ':' + orderAmt;
        addBtn.dataset.p33Side = activeSide;
        addBtn.disabled = blocked;
        if (blocked) addBtn.style.opacity = '0.45';
        const sp = addBtn.querySelector('span');
        const lbl = blocked ? 'Trading paused (sell-test)' : (activeSide === 'sell' ? 'Add Sell ' : 'Add ') + coin.sym + ' ($' + orderAmt + ') to cart';
        if (sp) sp.textContent = lbl;
        else addBtn.textContent = lbl;
      }
      if (buyNowBtn) {
        buyNowBtn.dataset.a = coin.id + ':' + orderAmt;
        buyNowBtn.dataset.p33Side = activeSide;
        buyNowBtn.disabled = blocked;
        if (blocked) buyNowBtn.style.opacity = '0.45';
        buyNowBtn.textContent = blocked ? 'Blocked (sale=0)' : (activeSide === 'sell' ? 'Sell ' : 'Buy ') + coin.sym + ' now · $' + orderAmt;
      }
    };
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
        const heldUsd = getPersonaHoldingUsd(st.personaId, coin.id, st);
        const held = heldUsd >= 10 ? { id: coin.id, usd: heldUsd } : null;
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
      suite.querySelectorAll('[data-p33-expand-map]').forEach((eb) => {
        eb.addEventListener('click', (ev) => {
          ev.preventDefault(); ev.stopPropagation();
          mapExpanded = !mapExpanded;
          const wrap = eb.closest('.p33-bubble-wrap');
          if (wrap) wrap.classList.toggle('is-expanded', mapExpanded);
          eb.textContent = mapExpanded ? 'Close map' : 'Expand map';
        });
      });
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
    let fromCoin = qs.get('from') || qs.get('coin') || '';
    if (!fromCoin && document.referrer) {
      try { const refUrl = new URL(document.referrer); fromCoin = refUrl.searchParams.get('coin') || ''; } catch (_) {}
    }
    if (!fromCoin || !resolveCoin(fromCoin)) fromCoin = 'ethereum';
    const fromCoinObj = resolveCoin(fromCoin) || COINS.ethereum;

    function renderWallet() {
      const w = WALLETS[currentId] || WALLETS['w-smart-1'];
      const vf = viewFile();
      const rPrefix = rootPrefix();
      document.title = 'world.lol · Wallet · ' + w.shortLabel;

      const walletState = loadState();
      const matchedPersona = w.id ? Object.values(PERSONAS).find((pp) => pp.id !== 'guest' && pp.walletId && pp.walletId === w.id) : null;
      const liveWalletHoldings = matchedPersona ? getPersonaHoldings(walletState, matchedPersona.id) : w.holdings;
      const copyPackIds = liveWalletHoldings.slice(0, 3).map((h) => h.id);
      const totalHold = roundCents(liveWalletHoldings.reduce((s, h) => s + h.usd, 0));
      const reconciledTotal = matchedPersona ? getPersonaTotalPortfolio(walletState, matchedPersona.id) : (totalHold > 0 ? totalHold : w.totalUsd);
      const chainSet = new Set();
      liveWalletHoldings.forEach((h) => { const hc = resolveCoin(h.id); if (hc && hc.chain) chainSet.add(matchedPersona ? resolveChainForPersona(hc, matchedPersona) : hc.chain); });
      (w.swaps || []).forEach((sw) => { const m = String(sw.via || '').split('·').pop(); if (m && m.trim()) chainSet.add(m.trim()); });
      const activeChains = chainSet.size ? [...chainSet] : (w.chains || ['Ethereum']);

      const holdingsRows = liveWalletHoldings.map((h) => {
        const c = COINS[h.id] || COINS.ethereum;
        const pct = Math.round((h.usd / totalHold) * 100);
        const up = c.move24h >= 0;
        const dest = c.isPerp ? '../' + (c.dest || 'ivol') + '/' + vf : '../coin/' + vf + '?coin=' + encodeURIComponent(c.id);
        return '<tr>' +
          '<td><a class="p29-coin-cell" href="' + dest + '"><img src="' + rPrefix + 'logos/' + c.logo + '" alt="" width="26" height="26"><span>' + esc(c.sym) + ' <small style="color:var(--p29-muted);font-weight:600;">' + esc(h.chain || c.chain) + '</small></span></a></td>' +
          '<td data-p37-chain="' + esc(h.chain || c.chain) + '">' + esc(h.chain || c.chain) + '</td>' +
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
          '<a class="p29-btn p29-btn--sm" href="../coin/' + vf + '?coin=' + encodeURIComponent(fromCoinObj.id) + '">← Back to ' + esc(fromCoinObj.sym) + ' deep page</a>' +
          '<a class="p29-btn p29-btn--sm" href="../home/' + vf + '">Home storefront</a>' +
        '</div>' +

        '<section class="p29-wallet-hero">' +
          '<div class="p29-wallet-hero__top">' +
            '<div>' +
              '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">' +
                '<span class="p29-pill p29-pill--violet">' + esc(w.clusterName) + '</span>' +
                activeChains.map((ch) => '<span class="p29-pill">' + esc(ch) + '</span>').join('') +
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
            '<div class="p29-kpi"><div class="p29-kpi__label">Total portfolio</div><div class="p29-kpi__val">$' + reconciledTotal.toLocaleString() + '</div><div class="p29-kpi__note">Across ' + activeChains.length + ' chains · sum of holdings</div></div>' +
            '<div class="p29-kpi"><div class="p29-kpi__label">Active chains</div><div class="p29-kpi__val" style="color:var(--p29-up);font-size:16px;">' + esc(activeChains.join(', ')) + '</div><div class="p29-kpi__note">Historical wallet estimate only — not a projection of returns.</div></div>' +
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
    const sellShopFee = roundCents(sells.reduce((s, i) => s + calcItemEconomics(i).rawFeeUsd, 0));
    const sellRedeemFee = roundCents(sells.reduce((s, i) => s + calcItemEconomics(i).redeemFeeUsd, 0));
    const sellRouteFee = roundCents(sells.reduce((s, i) => s + calcItemEconomics(i).extraRouteUsd, 0));
    const sellFee = roundCents(sellShopFee + sellRedeemFee + sellRouteFee);
    const sellArrives = roundCents(sells.reduce((s, i) => s + calcItemEconomics(i).sellArrives, 0));

    const totalLol = roundCents(state.cart.reduce((s, i) => s + calcItemEconomics(i).lol, 0));
    const netCashNeeded = roundCents(Math.max(0, buyLeaves - sellArrives));
    const availCash = getPersonaCash(state, p.id);
    const insufficient = p.id !== 'guest' && netCashNeeded > availCash;

    const crumbHtml = '<nav class="p34-cart-crumb" aria-label="Breadcrumb"><a href="../home/' + vf + '">Home</a> / <span>' + (page === 'checkout' ? 'Checkout' : 'Cart') + '</span></nav>';

    document.querySelectorAll('.w-lolchip, [data-field*="w-lolchip"]').forEach((el) => {
      el.textContent = totalLol > 0 ? ('+' + totalLol.toFixed(2).replace(/\.00$/, '') + ' LOL in this cart') : '0 LOL in this cart';
    });
    document.querySelectorAll('p, span, div').forEach((el) => {
      if (el.children.length === 0 && /\+31\.25\s*LOL/i.test(el.textContent || '')) {
        el.textContent = totalLol > 0 ? ('+' + totalLol.toFixed(2).replace(/\.00$/, '') + ' LOL in this cart') : '0 LOL in this cart';
      }
    });

    const lastOrder = (state.orders || []).find((o) => o.persona === p.id);
    const receiptHtml = lastOrder ? (
      '<div id="p38-order-receipt" class="p29-card" style="margin-top:14px;border-color:#0d7a5f;background:#f0fdf4;">' +
        '<div class="p29-card__head">' +
          '<div><h2 class="p29-card__title" style="color:#0d7a5f;">Demo Order Receipt · ' + esc(lastOrder.id || 'W-1053') + '</h2>' +
          '<p class="p29-card__sub">Wallet: <strong>' + esc(lastOrder.personaName || p.name) + '</strong> · Remaining cash: <strong>$' + roundCents(availCash).toFixed(2) + '</strong></p></div>' +
          '<a class="p29-btn p29-btn--sm" href="../your-coins/' + vf + '">View Portfolio →</a>' +
        '</div>' +
        '<div class="p29-evidence__rows">' +
          (lastOrder.items || []).map((it) => '<div class="p29-ev-row"><span>' + ((it.side === 'sell') ? 'SELL ' : 'BUY ') + esc(it.sym || it.id) + ' (' + esc(it.chain || '') + ')</span><strong>$' + Number(it.usd || 0).toFixed(2) + '</strong></div>').join('') +
          '<div class="p29-ev-row"><span>You paid (all-in, incl. shop + network &amp; bridge fees)</span><strong>$' + Number(lastOrder.buyLeaves || 0).toFixed(2) + '</strong></div>' +
          (lastOrder.sellArrives > 0 ? '<div class="p29-ev-row"><span>Sell proceeds credited</span><strong style="color:#0d7a5f;">+$' + Number(lastOrder.sellArrives).toFixed(2) + '</strong></div>' : '') +
          '<div class="p29-ev-row"><span>LOL earned</span><strong style="color:#6f4bd7;">+' + Number(lastOrder.lolGain || 0).toFixed(2).replace(/\.00$/, '') + ' LOL</strong></div>' +
          '<div class="p29-ev-row"><span>Total portfolio (Before → After)</span><strong>$' + Number(lastOrder.beforeTotal || 0).toFixed(2) + ' → $' + Number(lastOrder.afterTotal || 0).toFixed(2) + '</strong></div>' +
        '</div>' +
      '</div>'
    ) : '';

    if (!state.cart.length) {
      box.innerHTML = crumbHtml +
        '<div class="p29-card">' +
          '<div class="p29-card__head">' +
            '<div><h2 class="p29-card__title">' + esc(p.name) + ' · Live Demo ' + (page === 'checkout' ? 'Checkout' : 'Cart') + '</h2>' +
            '<p class="p29-card__sub">' + (p.id === 'guest' ? 'Connect a Demo wallet to place orders.' : 'Available balance: <strong>$' + availCash.toLocaleString() + '</strong>') + ' · Your cart is empty.</p></div>' +
            '<a class="p29-btn p29-btn--primary p29-btn--sm" href="../home/' + vf + '">Browse coins →</a>' +
          '</div>' +
        '</div>' + receiptHtml;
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
                '<strong>' + (isSell ? '+$' + econ.sellArrives.toFixed(2) + ' net' : '$' + item.usd.toLocaleString()) + '</strong>' +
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
          (sells.length ? '<div class="p29-ev-row"><span>Sell proceeds arriving in wallet (after $' + sellShopFee.toFixed(2) + ' shop' + (sellRedeemFee > 0 ? ' + $' + sellRedeemFee.toFixed(2) + ' Ensemble 0.30% redeem' : '') + (sellRouteFee > 0 ? ' + $' + sellRouteFee.toFixed(2) + ' route' : '') + ')</span><strong style="color:#0f766e;">+$' + sellArrives.toFixed(2) + '</strong></div>' : '') +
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

    const toggleForYou = t.closest('[data-p29-toggle-foryou]');
    if (toggleForYou) {
      ev.preventDefault(); ev.stopImmediatePropagation();
      phoneForYouOpen = !phoneForYouOpen;
      syncHomePage(loadState());
      return;
    }

    const tilePlus = t.closest('button[data-act="addUsd"][data-a]');
    if (tilePlus) {
      ev.preventDefault(); ev.stopImmediatePropagation();
      const parts = String(tilePlus.dataset.a).split(':');
      const cid = parts[0];
      const onPerpTokenPage = /\/(ivol|vol|bear)\//.test(location.pathname);
      const selAmt = !onPerpTokenPage ? document.querySelector('select[data-on="amt"]') : null;
      const usd = (selAmt && Number(selAmt.value) > 0) ? Number(selAmt.value) : Number(parts[1] || 25);
      addToCart(cid, usd);
      return;
    }

    const packBtn = t.closest('[data-p29-add-pack], button[data-act="trio"], button[data-act="pack.add"]');
    if (packBtn) {
      ev.preventDefault(); ev.stopImmediatePropagation();
      const rawIds = String(packBtn.dataset.p29AddPack || packBtn.dataset.a || '').trim();
      const usdEach = Number(packBtn.dataset.p29Usd || packBtn.dataset.usd || 25);
      let legs = null;
      if (rawIds.startsWith('[')) {
        try {
          const parsed = JSON.parse(rawIds);
          if (Array.isArray(parsed)) legs = parsed;
        } catch (_) {}
      }
      if (!legs) {
        legs = rawIds.split(/[,:\s]+/).filter((x) => x && !/^\d+$/.test(x));
      }
      addPackToCart(legs, usdEach);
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
    if (typeof perpsRefreshFn === 'function') perpsRefreshFn();
    syncHomePackPrices();
  }

  window.addEventListener('wl:state', syncAll);
  window.addEventListener('storage', (e) => { if (e.key === STORAGE_KEY) syncAll(); });

  function loadFormulaSignals() {
    if (window.WL_SIGNALS || !location.pathname.includes('/home/')) return;
    const tag = document.querySelector('script[src*="pass29.js"]');
    const root = tag ? new URL(tag.src, location.href).href.replace(/assets\/pass29\.js.*$/, '') : '../../';
    const sc = document.createElement('script');
    sc.src = root + 'assets/formula-signals.js';
    sc.onload = () => syncAll();
    document.head.appendChild(sc);
  }

  const boot = () => {
    ensureCss();
    loadAddrMap();
    loadFormulaSignals();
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
    // Pass 37: Formula v2.1 ranking owns shelf order. The old hardcoded hero/shelf order is no longer applied.
    return;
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

    const sellBtn = t.closest('[data-p33-sell]');
    if (sellBtn) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      addToCart(sellBtn.dataset.p33Sell, Number(sellBtn.dataset.p33Usd || 25), 'sell');
      return;
    }

    const submitOrder = t.closest('[data-p33-submit-demo-order]');
    if (submitOrder) {
      ev.preventDefault(); ev.stopImmediatePropagation();
      const st = loadState();
      const p = PERSONAS[st.personaId] || PERSONAS.guest;
      if (p.id === 'guest') { openPersonaModal(); showToast('Connect a Demo wallet before placing an order'); return; }
      for (const item of st.cart) {
        const coin = resolveCoin(item.id);
        if (!isCoinTradable(coin)) { showToast('Order blocked: ' + (coin ? coin.sym : item.id) + ' failed sell-test (sale=0)'); return; }
        if ((item.side || 'buy') === 'buy' && coin.isPerp) {
          const cap = enforceVaultCap(coin, item.usd, p.id, st);
          if (item.usd > cap.maxUsd + 0.001) { showToast('Order blocked: ' + coin.sym + ' exceeds remaining 10% vault cap ($' + cap.maxUsd.toFixed(2) + ' left)'); return; }
        }
      }
      const buys = st.cart.filter((i) => (i.side || 'buy') !== 'sell');
      const sells = st.cart.filter((i) => i.side === 'sell');
      const nextHoldings = getPersonaHoldings(st, p.id).map((h) => ({ ...h }));
      let reserve = getPersonaCashReserve(st, p.id);
      const beforeTotal = roundCents(nextHoldings.reduce((acc, h) => acc + (Number(h.usd) || 0), 0) + reserve);
      const findPos = (item) => {
        let idx = nextHoldings.findIndex((h) => samePosition(h, item.id, item.chain));
        if (idx < 0 && !item.chain) idx = nextHoldings.findIndex((h) => h.id === item.id);
        return idx;
      };
      // 1) Reserve every sold quantity FIRST, from the exact funded position (wallet + chain + contract).
      for (const sItem of sells) {
        const idx = findPos(sItem);
        const heldUsd = idx >= 0 ? roundCents(nextHoldings[idx].usd) : 0;
        if (sItem.usd > heldUsd + 0.001) {
          showToast('Order blocked: cannot sell $' + sItem.usd.toFixed(2) + ' ' + sItem.sym + (sItem.chain ? ' on ' + sItem.chain : '') + ' ($' + heldUsd.toFixed(2) + ' held)');
          return;
        }
      }
      for (const sItem of sells) {
        const idx = findPos(sItem);
        nextHoldings[idx].usd = roundCents(nextHoldings[idx].usd - sItem.usd);
        if (nextHoldings[idx].usd <= 0.005) nextHoldings.splice(idx, 1);
      }
      // 2) Compute net funding exactly once from the shared side-aware all-in economics (shop + network & bridge).
      const buyLeaves = roundCents(buys.reduce((acc, i) => acc + calcItemEconomics(i).buyLeaves, 0));
      const sellArrives = roundCents(sells.reduce((acc, i) => acc + calcItemEconomics(i).sellArrives, 0));
      const cashAfterReserve = roundCents(nextHoldings.filter((h) => FUNDING_IDS.has(h.id)).reduce((acc, h) => acc + h.usd, 0) + reserve);
      const fundsAvailable = roundCents(cashAfterReserve + sellArrives);
      if (buyLeaves > fundsAvailable + 0.001) {
        showToast('Order blocked: $' + buyLeaves.toFixed(2) + ' needed, $' + fundsAvailable.toFixed(2) + ' available after sells. Nothing was changed.');
        return;
      }
      const lolGain = roundCents(st.cart.reduce((acc, i) => acc + calcItemEconomics(i).lol, 0));
      const count = st.cart.length;

      // 3) Settle cash once: start from cash after sells were reserved, add sell proceeds, debit buy cost.
      let cash = roundCents(fundsAvailable);
      // pull remaining funding holdings + reserve into the cash pool, then write back
      for (let k = nextHoldings.length - 1; k >= 0; k--) if (FUNDING_IDS.has(nextHoldings[k].id)) nextHoldings.splice(k, 1);
      reserve = 0;
      cash = roundCents(cash - buyLeaves);
      if (cash < -0.001) { showToast('Order blocked: outstanding debit of $' + Math.abs(cash).toFixed(2) + '. Nothing was changed.'); return; }
      if (cash > 0.004) {
        const soldStable = sells.find((x) => FUNDING_IDS.has(x.id));
        const creditId = soldStable ? soldStable.id : 'usd-coin';
        const chain = creditId === 'usd-coin' ? 'Base' : 'Ethereum';
        // keep the chain of an existing stable position when the wallet already holds one
        const prior = getPersonaHoldings(st, p.id).find((h) => h.id === creditId);
        const useChain = prior ? prior.chain : chain;
        nextHoldings.push({ id: creditId, usd: roundCents(cash), chain: useChain, contract: contractFor(creditId, useChain) });
      }

      // 4) Credit buys on the chain/contract of the order leg.
      let vaultHaircut = 0;
      for (const item of buys) {
        const coin = resolveCoin(item.id) || {};
        const creditUsd = coin.isPerp ? roundCents(item.usd * (1 - (coin.depositFeeRate || 0.001))) : roundCents(item.usd);
        if (coin.isPerp) vaultHaircut += item.usd - creditUsd;
        const chain = chainKey(item.chain || resolveChainForPersona(coin, p));
        const idx = nextHoldings.findIndex((h) => h.id === item.id && chainKey(h.chain) === chain);
        if (idx >= 0) nextHoldings[idx].usd = roundCents(nextHoldings[idx].usd + creditUsd);
        else nextHoldings.push({ id: item.id, usd: creditUsd, chain, contract: item.contract || contractFor(item.id, chain) });
      }

      // 5) Assert portfolio conservation before committing: value changes only by shop + network/bridge fees (+ vault deposit haircut).
      const fees = buys.reduce((acc, i) => { const e = calcItemEconomics(i); return acc + e.rawFeeUsd + e.networkBridgeFeeUsd; }, 0)
        + sells.reduce((acc, i) => { const e = calcItemEconomics(i); return acc + e.rawFeeUsd + e.networkBridgeFeeUsd; }, 0);
      const afterTotal = roundCents(nextHoldings.reduce((acc, h) => acc + (Number(h.usd) || 0), 0) + reserve);
      const expected = beforeTotal - fees - vaultHaircut;
      if (Math.abs(afterTotal - expected) > 0.05) {
        showToast('Order blocked: portfolio check failed ($' + afterTotal.toFixed(2) + ' vs expected $' + expected.toFixed(2) + '). Nothing was changed.');
        return;
      }

      st.balances = st.balances || {};
      st.balances[p.id] = reserve;
      st.holdingsByPersona = st.holdingsByPersona || {};
      st.holdingsByPersona[p.id] = nextHoldings;
      st.lolByPersona = st.lolByPersona || {};
      st.lolByPersona[p.id] = roundCents((st.lolByPersona[p.id] || 0) + lolGain);
      st.lolEarned = st.lolByPersona[p.id];
      st.orders = st.orders || [];
      const orderId = 'W-' + (1053 + st.orders.length);
      st.orders.unshift({ id: orderId, at: new Date().toISOString(), persona: p.id, personaName: p.name, items: st.cart.map((x) => ({ ...x })), buyLeaves, sellArrives, fees: roundCents(fees), lolGain, beforeTotal, afterTotal, remainingCash: getPersonaCash({ holdingsByPersona: st.holdingsByPersona, balances: st.balances }, p.id) });
      st.cart = [];
      saveState(st);
      syncAll();
      return;
    }

    const catAdd = t.closest('button[data-act="add"][data-a], button[data-act="coin.add"][data-a]');
    if (catAdd) {
      ev.preventDefault(); ev.stopImmediatePropagation();
      const parts = String(catAdd.dataset.a).split(':');
      const isTileAdd = catAdd.dataset.act === 'add';
      const selAmt = isTileAdd ? document.querySelector('select[data-on="amt"]') : null;
      const usd = (selAmt && Number(selAmt.value) > 0) ? Number(selAmt.value) : Number(parts[1] || 25);
      const side = catAdd.dataset.p33Side === 'sell' ? 'sell' : 'buy';
      addToCart(parts[0], usd, side);
      return;
    }

    const directBtn = t.closest('button[data-act="direct"][data-a], button[data-act="pt.buy"][data-a]');
    if (directBtn) {
      ev.preventDefault(); ev.stopImmediatePropagation();
      const parts = String(directBtn.dataset.a).split(':');
      const side = directBtn.dataset.p33Side === 'sell' ? 'sell' : 'buy';
      const isBuyNow = directBtn.dataset.act === 'direct' || directBtn.dataset.act === 'pt.buy';
      addToCart(parts[0], Number(parts[1] || 25), side, false, (ok) => {
        if (ok && isBuyNow) location.href = '../checkout/' + viewFile();
      });
      return;
    }
  }, true);

  function syncHomePackPrices() {
    // Pass 37: coin and category pack cards use the same trio buttons as Home.
    if (!document.querySelector('button[data-act="trio"]')) return;
    document.querySelectorAll('section.s-box button[data-act="trio"]').forEach((btn) => {
      let legs = null;
      try { legs = JSON.parse(btn.dataset.a || ''); } catch (_) {}
      if (!Array.isArray(legs) || !legs.length) return;
      const econs = legs.map((l) => calcItemEconomics({ id: l.id, usd: Number(l.usd) || 0, side: 'buy' }));
      const lol = econs.reduce((acc, e) => acc + e.lol, 0);
      const allIn = roundCents(econs.reduce((acc, e) => acc + e.buyLeaves, 0));
      const label = '$' + allIn.toFixed(2);
      btn.textContent = 'Add all 3 · ' + label;
      btn.setAttribute('data-p37-allin', allIn.toFixed(2));
      const box = btn.closest('section.s-box');
      const total = box && box.querySelector('.s-total');
      if (total) {
        const lolSpan = total.querySelector('span');
        total.childNodes.forEach((n) => { if (n.nodeType === 3) n.nodeValue = ''; });
        total.insertBefore(document.createTextNode(label + ' with fees '), lolSpan || null);
        if (lolSpan) lolSpan.textContent = '· +' + lol.toFixed(2).replace(/\.00$/, '') + ' LOL';
      }
    });
  }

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
    const rec = (CATALOG.perps || {})[sym];
    const spot = resolveCoin(rec && rec.coinId ? rec.coinId : sym);
    const mark = (spot && spot.price > 0) ? spot.price : (rec ? rec.mark : (sym === 'ETH' ? 1499.62 : sym === 'SOL' ? 58.57 : 46764));
    const d1 = (spot && typeof spot.move24h === 'number') ? spot.move24h : (rec ? rec.d1 : 2.12);
    return { sym, coinId: (spot && spot.id) || (rec && rec.coinId) || '', mark, d1, maxLev: (rec && rec.maxLev) || 20 };
  }

  var perpsRefreshFn = null;
  function initPerpsPage() {
    if (!location.pathname.includes('/perps')) return;
    const vf = viewFile();
    const phone = isPhone();
    const st = loadState();
    const p = PERSONAS[st.personaId] || PERSONAS.guest;
    const market = resolvePerpMarket();

    document.querySelectorAll('[data-field$=".15"], .price48 strong, figcaption strong').forEach((el) => {
      if (/\$[\d,]+\.\d{2}/.test(el.textContent || '')) el.textContent = formatPrice(market.mark);
    });

    const top = document.querySelector('header.top48');
    if (top) {
      top.className = 'p34-perps-header';
      const personaText = p.id === 'guest' ? 'Connect wallet' : (p.shortName.split('·')[0].trim() + ' · ' + compactUsd(getPersonaTotalPortfolio(st, p.id)));
      top.innerHTML =
        '<a class="p34-perps-header__brand" href="../home/' + vf + '">' +
          '<img src="../../assets/brand/world-lol-wordmark-dark.svg" alt="world.lol" height="22">' +
          '<span class="p34-perps-header__pill" style="padding:2px 8px;font-size:11px;">Demo</span>' +
        '</a>' +
        '<div class="p34-perps-header__nav">' +
          '<a class="p34-perps-header__pill" href="../search/' + vf + '">Search</a>' +
          '<button type="button" class="p34-perps-header__pill p34-perps-header__pill--solid" data-p29-open-personas>' + esc(personaText) + '</button>' +
          '<a class="p34-perps-header__pill" href="../cart/' + vf + '" data-p29-cart-link>Cart</a>' +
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
        '<a href="../your-coins/phone.html">Your coins</a>';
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
      const getAvail = () => {
        const cur = loadState();
        const cp = PERSONAS[cur.personaId] || PERSONAS.guest;
        return cp.id === 'guest' ? 4140 : getPersonaCash(cur, cp.id);
      };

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
            '<button type="button" class="p33-quick-pill" data-p33-q="half">50% ($' + Math.round(getAvail() * 0.5).toLocaleString() + ')</button>' +
          '</div>' +
          '<div class="p33-order-preview" id="p33-perps-preview"></div>' +
        '</div>';
      lev.parentElement.insertBefore(wrap, lev);

      const input = wrap.querySelector('#p33-collat-in');
      const prevEl = wrap.querySelector('#p33-perps-preview');
      const halfBtn = wrap.querySelector('[data-p33-q="half"]');
      const updatePreview = () => {
        const cur = loadState();
        const cp = PERSONAS[cur.personaId] || PERSONAS.guest;
        const availUsd = getAvail();
        const cashStrongs = document.querySelectorAll('.cash48 strong');
        if (cashStrongs.length >= 2) {
          cashStrongs[0].textContent = '$' + availUsd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
          cashStrongs[1].textContent = '$' + (cp.id === 'guest' ? 5867.59 : cp.totalUsd).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        }
        if (halfBtn) halfBtn.textContent = '50% ($' + Math.round(availUsd * 0.5).toLocaleString() + ')';
        const L = getLev();
        const notional = roundCents(collateral * L);
        const builderFee = roundCents(notional * 0.001);
        const lol = roundCents((notional / 100) * 10);
        prevEl.innerHTML =
          '<span>' + (side === 'long' ? 'Long ' : 'Short ') + esc(market.sym) + ' <strong>$' + notional.toLocaleString() + '</strong> (' + L + '×)</span>' +
          '<span>Mark <strong>' + formatPrice(market.mark) + '</strong> · 0.10% fee ($' + builderFee.toFixed(2) + ') · <strong>+' + lol + ' LOL</strong></span>';
        document.querySelectorAll('a.cta48[href*="partial-stop"]').forEach((a) => {
          a.href = '../../pages/partial-stop/' + vf + '?market=' + encodeURIComponent(market.sym) + '&side=' + encodeURIComponent(side) + '&lev=' + encodeURIComponent(String(L)) + '&collat=' + encodeURIComponent(String(collateral));
        });
      };
      perpsRefreshFn = updatePreview;
      wrap.addEventListener('click', (ev) => {
        const sb = ev.target.closest('[data-p33-pside]');
        if (sb) {
          ev.preventDefault(); ev.stopPropagation();
          side = sb.dataset.p33Pside;
          wrap.querySelectorAll('[data-p33-pside]').forEach((x) => x.classList.toggle('is-active', x === sb));
          updatePreview();
          return;
        }
        const qb = ev.target.closest('[data-p33-q]');
        if (qb) {
          ev.preventDefault(); ev.stopPropagation();
          collateral = qb.dataset.p33Q === 'half' ? Math.round(getAvail() * 0.5) : Number(qb.dataset.p33Q);
          input.value = String(collateral);
          wrap.querySelectorAll('[data-p33-q]').forEach((x) => x.classList.toggle('is-active', x === qb));
          updatePreview();
        }
      });
      input.addEventListener('input', () => { collateral = Math.max(10, Number(input.value) || 10); updatePreview(); });
      if (range) range.addEventListener('input', updatePreview);
      updatePreview();
    }
    syncHeader(loadState());
  }

  function initPartialStopPage() {
    if (!location.pathname.includes('/partial-stop/')) return;
    const qs = new URLSearchParams(location.search);
    const sym = (qs.get('market') || 'ETH').toUpperCase();
    const side = (qs.get('side') || 'long').toLowerCase() === 'short' ? 'Short' : 'Long';
    const lev = Math.max(1, Number(qs.get('lev') || 5));
    const collat = Math.max(10, Number(qs.get('collat') || 100));
    const notional = roundCents(collat * lev);
    const market = resolvePerpMarket();
    const st = loadState();
    const p = PERSONAS[st.personaId] || PERSONAS.guest;
    const availUsd = p.id === 'guest' ? 4140 : getPersonaCash(st, p.id);
    const equityUsd = p.id === 'guest' ? 5867.59 : getPersonaTotalPortfolio(st, p.id);
    const coinObj = resolveCoin(sym) || COINS.ethereum;
    const markPx = market.mark || coinObj.price || 1499.62;
    const stopPx = side === 'Short' ? roundCents(markPx * 1.03) : roundCents(markPx * 0.97);

    document.title = 'world.lol · ' + sym + ' ' + side + ' ' + lev + '× · Stop pending';

    // 1. Update ticker picker summary
    const pickSum = document.querySelector('.pick48 > summary');
    if (pickSum) {
      pickSum.innerHTML = '<img width="31" height="31" alt="" src="../../assets/logos/' + esc(coinObj.logo || 'ethereum.webp') + '">' + esc(sym) + ' <span>Perp</span> <span>⌄</span>';
    }
    const chgEl = document.querySelector('[data-field="partial-stop.11"]');
    if (chgEl && typeof coinObj.move24h === 'number') {
      chgEl.textContent = (coinObj.move24h >= 0 ? '+' : '−') + Math.abs(coinObj.move24h).toFixed(2) + '%';
      chgEl.className = coinObj.move24h >= 0 ? 'up48' : 'dn48';
    }

    // 2. Update stop-pending status banner with exact market, side, leverage & collateral
    const stopBanner = document.querySelector('aside.stop48');
    if (stopBanner) {
      const sm = stopBanner.querySelector('small');
      if (sm) sm.textContent = sym + ' · ' + side + ' ' + lev + '× · $' + collat.toLocaleString() + ' collateral · Partly filled';
      const pEl = stopBanner.querySelector('p');
      if (pEl) pEl.textContent = 'Part of your ' + sym + ' ' + side + ' ' + lev + '× ($' + notional.toLocaleString() + ' notional at ' + formatPrice(markPx) + ') filled. Attached stop (' + formatPrice(stopPx) + ') is not active on the filled slice yet.';
    }

    // 3. Re-anchor chart captions & candle tooltips to actual market price (NEVER $50,042 BTC replay!)
    const cap1m = document.querySelector('[data-field="partial-stop.15"]');
    if (cap1m) cap1m.textContent = formatPrice(markPx);
    const cap1h = document.querySelector('[data-field="partial-stop.26"]');
    if (cap1h) cap1h.textContent = formatPrice(roundCents(markPx * 0.9968));
    document.querySelectorAll('.chart48 svg').forEach((svg) => {
      svg.setAttribute('aria-label', sym + ' candles in UTC');
    });
    const levRange = document.querySelector('input[type="range"]');
    if (levRange && market.maxLev) {
      levRange.max = String(market.maxLev);
      if (Number(levRange.value) > market.maxLev) levRange.value = String(market.maxLev);
    }

    // Pass 37: load the selected market's own recorded candles, axes, volume, funding and leverage max.
    if (sym !== 'BTC') {
      const pageSlug = 'perps-' + sym.toLowerCase();
      const srcUrl = '../' + pageSlug + '/' + (location.pathname.includes('phone') ? 'phone.html' : 'desktop.html');
      fetch(srcUrl).then((r) => r.ok ? r.text() : '').then((html) => {
        if (!html) return;
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const srcFigs = [...doc.querySelectorAll('figure.chart48')];
        const dstFigs = [...document.querySelectorAll('figure.chart48')];
        srcFigs.forEach((sf, i) => {
          if (!dstFigs[i]) return;
          dstFigs[i].innerHTML = sf.innerHTML;
          // Keep this page's own field ids so later caption updates still find them.
          dstFigs[i].querySelectorAll('[data-field]').forEach((el) => {
            el.setAttribute('data-field', String(el.getAttribute('data-field')).replace(/^[a-z0-9-]+\./, 'partial-stop.'));
          });
        });
        const vol = doc.querySelector('[data-field$=".12"]');
        const fund = [...doc.querySelectorAll('small')].find((el) => /Funding/.test(el.textContent || ''));
        const volDst = document.querySelector('[data-field="partial-stop.12"]');
        const fundDst = document.querySelector('[data-field="partial-stop.13"]');
        const srcVol = [...doc.querySelectorAll('small')].find((el) => /Est\. volume/.test(el.textContent || ''));
        if (volDst && srcVol && srcVol.nextElementSibling) volDst.textContent = srcVol.nextElementSibling.textContent;
        if (fundDst && fund && fund.nextElementSibling) fundDst.textContent = fund.nextElementSibling.textContent;
        const srcMax = [...doc.querySelectorAll('small')].find((el) => /market max/.test(el.textContent || ''));
        const dstMax = document.querySelector('[data-field="partial-stop.44"]');
        if (dstMax && srcMax) dstMax.textContent = srcMax.textContent;
        else if (dstMax && market.maxLev) dstMax.textContent = market.maxLev + '× market max';
        document.querySelectorAll('figure.chart48').forEach((f) => f.setAttribute('data-p37-market', sym));
      }).catch(() => {});
    } else {
      const dstMax = document.querySelector('[data-field="partial-stop.44"]');
      if (dstMax) dstMax.textContent = (market.maxLev || 40) + '× market max';
    }

    // 4. Update Order preview ticket: side, leverage, collateral, notional, Available & Equity
    const ticket = document.querySelector('.ticket48');
    if (ticket) {
      ticket.querySelectorAll('.row48 span').forEach((sp) => {
        if (/BTC\s*·\s*Long|Long/i.test(sp.textContent || '')) {
          sp.textContent = sym + ' · ' + side + ' ' + lev + '×';
        }
      });
      const levOut = ticket.querySelector('[data-field="partial-stop.41"], .lev48 output');
      if (levOut) levOut.textContent = lev + '×';
      const levInp = ticket.querySelector('[data-field="partial-stop.42"], .lev48 input[type="range"]');
      if (levInp) {
        if (market.maxLev) levInp.max = String(market.maxLev);
        levInp.value = String(lev);
      }
      if (!document.getElementById('p36-partial-summary')) {
        const sumBox = document.createElement('div');
        sumBox.id = 'p36-partial-summary';
        sumBox.className = 'p33-order-preview';
        sumBox.style.margin = '8px 0';
        sumBox.innerHTML =
          '<span><strong>' + esc(sym) + ' ' + esc(side) + ' ' + lev + '×</strong> · $' + collat.toLocaleString() + ' collat ($' + notional.toLocaleString() + ' notional)</span>' +
          '<span>Mark <strong>' + formatPrice(markPx) + '</strong> · Pending stop <strong>' + formatPrice(stopPx) + '</strong></span>';
        const cashSec = ticket.querySelector('.cash48');
        if (cashSec && cashSec.parentElement) cashSec.parentElement.insertBefore(sumBox, cashSec.nextSibling);
      }
    }

    const availEl = document.querySelector('[data-field="partial-stop.39"]');
    if (availEl) availEl.textContent = '$' + availUsd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const eqEl = document.querySelector('[data-field="partial-stop.40"]');
    if (eqEl) eqEl.textContent = '$' + equityUsd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    syncHeader(st);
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

    const depDt = document.querySelector('[data-field="' + prefix + '.w-bill.13"]');
    const depDd = document.querySelector('[data-field="' + prefix + '.w-bill.14"]');
    let depNoteEl = document.getElementById('p35-dep-note');
    if (depDt && depDt.parentElement && !depNoteEl) {
      const row = depDt.parentElement;
      const dl = row.parentElement;
      depNoteEl = document.createElement('div');
      depNoteEl.id = 'p35-dep-note';
      depNoteEl.className = 'p35-vault-fee-note';
      depNoteEl.innerHTML = '<span data-p37-dep-note>Ensemble deposit · 0.10%: $0.025 (deducted inside vault from $25 principal)</span>';
      if (dl && dl.parentElement) dl.parentElement.insertBefore(depNoteEl, dl);
      row.style.display = 'none';
    }

    const recalc = (rawAmt) => {
      const st = loadState();
      const cap = enforceVaultCap(coin, Math.max(10, Number(rawAmt) || 25), st.personaId, st);
      const amt = cap.usd;
      const econ = calcItemEconomics({ id: coinId, usd: amt, isPerp: true, side: 'buy' });
      const leaves = roundCents(amt + econ.feeUsd + econ.extraRouteUsd);
      const netPrincipal = amt * (1 - 0.001);
      const shares = Math.round((netPrincipal / coin.price) * 100) / 100;
      const minShares = Math.round(shares * 0.985 * 100) / 100;

      const setField = (sel, txt) => { const el = document.querySelector(sel); if (el) el.textContent = txt; };
      setField('[data-field="' + prefix + '.is-sum.1"]', shares.toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' ' + coin.sym);
      setField('[data-field="' + prefix + '.w-bill.11"]', minShares.toLocaleString('en-US', { maximumFractionDigits: 2 }));
      const depNote = document.querySelector('[data-p37-dep-note]');
      if (depNote) depNote.textContent = 'Ensemble deposit · 0.10%: $' + (amt * 0.001).toFixed(3) + ' (deducted inside vault from $' + amt.toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' principal)';
      document.querySelectorAll('button[data-act="addUsd"]').forEach((b) => {
        if (!String(b.dataset.a || '').startsWith(coinId)) return;
        const label = 'Add $' + amt.toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' to the cart';
        const span = b.querySelector('span');
        if (span) span.textContent = label; else b.textContent = label;
      });
      const capNow = enforceVaultCap(coin, 0, st.personaId, st);
      const remain = Number.isFinite(capNow.maxUsd) ? Math.max(0, capNow.maxUsd) : null;
      if (remain != null) {
        document.querySelectorAll('small, span, p, div').forEach((el) => {
          if (el.children.length === 0 && /Up to \$[\d,.]+ more · 10% vault limit/.test(el.textContent || '')) {
            el.textContent = 'Up to $' + remain.toLocaleString('en-US', { maximumFractionDigits: 0 }) + ' more · 10% vault limit';
          }
        });
        document.querySelectorAll('input[type="number"], input[inputmode="decimal"]').forEach((inp) => {
          if (inp.closest('.sim14')) return;
          inp.max = String(remain);
        });
      }
      if (depDd) depDd.textContent = '$' + (amt * 0.001).toFixed(3);
      // Pass 37: locked Ensemble cart price is principal + 0.25% shop fee only.
      // Network/bridge and wallet reserve are not added to Leaves your wallet.
      [['15', 'Network and bridge · not charged in this Demo'], ['16', 'Wallet reserve · not charged in this Demo']].forEach(([n, label]) => {
        const dd = document.querySelector('[data-field="' + prefix + '.w-bill.' + n + '"]');
        if (!dd) return;
        dd.textContent = '$0.00';
        const dt = dd.parentElement && dd.parentElement.querySelector('dt');
        if (dt) dt.textContent = label;
      });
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
        ev.preventDefault(); ev.stopPropagation();
        const val = Number(preset.dataset.amt || String(preset.dataset.a || '').replace(/[^0-9.]/g, '') || preset.textContent.replace(/[^0-9.]/g, ''));
        if (val > 0) { const ti = document.querySelector('input[data-in="pt.type"]'); if (ti) ti.value = String(val); document.querySelectorAll('button[data-act="pt.usd"]').forEach((b) => b.setAttribute('aria-pressed', b === preset ? 'true' : 'false')); recalc(val); }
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

  window.addEventListener('pageshow', () => { syncAll(); if (location.pathname.includes('/home/')) applyPass31HomeOrder(); fixHonestPerpTiles(); syncHomePackPrices(); });
  window.addEventListener('hashchange', () => setTimeout(() => { syncAll(); fixHonestPerpTiles(); }, 40));

  // Run Home Order synchronously once (no 180ms/600ms flicker timers!) + Pass 33 page initializers
  const runPass33Boot = () => {
    syncHeader(loadState());
    if (location.pathname.includes('/home/')) applyPass31HomeOrder();
    initPerpsPage();
    initPartialStopPage();
    initPerpTokenReceipt();
    initCategoryDedupe();
    fixHonestPerpTiles();
    syncHomePackPrices();
    // Pass 37: Home hydration can rewrite pack buttons after boot. Re-apply shared pack totals.
    if (location.pathname.includes('/home/')) [150, 500, 1200, 2400].forEach((ms) => setTimeout(syncHomePackPrices, ms));
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', runPass33Boot);
  else runPass33Boot();
  window.addEventListener('load', () => syncHeader(loadState()));

  // =========================================================================
  // PASS 38 UNIFIED SHOP, RICH PORTFOLIO, MENUS/SEARCH, PERP TOKENS & HEADERS
  // =========================================================================

  function loadRulesJson() {
    if (window.WL_RULES) return;
    const tag = document.querySelector('script[src*="pass29.js"]');
    const root = tag ? new URL(tag.src, location.href).href.replace(/assets\/pass29\.js.*$/, '') : '../../';
    fetch(root + 'rules.json').then((r) => r.ok ? r.json() : null).then((rules) => {
      if (!rules) return;
      window.WL_RULES = rules;
      if (location.pathname.includes('/home/')) syncHomePage(loadState());
    }).catch(() => {});
  }

  function initOneShopBridge() {
    if (!location.pathname.includes('/home/')) return;
    const checkHash = () => {
      const h = (location.hash || '').replace(/^#\/?/, '');
      if (h === 'checkout' || h.startsWith('checkout/')) {
        location.href = '../checkout/' + viewFile();
      } else if (h === 'cart' || h.startsWith('cart/')) {
        location.href = '../cart/' + viewFile();
      } else if (h === 'your-coins' || h === 'wallet') {
        location.href = '../your-coins/' + viewFile();
      }
    };
    window.addEventListener('hashchange', checkHash);
    document.addEventListener('click', (ev) => {
      const a = ev.target && ev.target.closest && ev.target.closest('a[href="#/checkout"], a[href="#/cart"], a[href="#/your-coins"], [data-act="go"][data-a="checkout"], [data-act="go"][data-a="cart"]');
      if (!a) return;
      const href = a.getAttribute('href') || ('#/' + (a.dataset.a || ''));
      if (href.includes('checkout')) { ev.preventDefault(); ev.stopImmediatePropagation(); location.href = '../checkout/' + viewFile(); }
      else if (href.includes('cart')) { ev.preventDefault(); ev.stopImmediatePropagation(); location.href = '../cart/' + viewFile(); }
      else if (href.includes('your-coins')) { ev.preventDefault(); ev.stopImmediatePropagation(); location.href = '../your-coins/' + viewFile(); }
    }, true);
    let scrollTimer = null;
    window.addEventListener('scroll', () => {
      if (scrollTimer) return;
      scrollTimer = setTimeout(() => {
        scrollTimer = null;
        const st = loadState();
        if (st.personaId && st.personaId !== 'guest') syncHomePage(st);
      }, 120);
    }, { passive: true });
    // Pass 38.1: the runtime Home hero still renders the ONDO tile (then relabels it LINK).
    // Rewrite that whole tile with LINK's synced Dec 25 values so it matches LINK's coin page.
    const LINK_SPARK_A = 'M0 75.5L4 76.1L8.1 78L12.1 74.8L16.2 71.7L20.2 53.9L24.3 38L28.3 47.5L32.3 55.1L36.4 60.2L40.4 67.8L44.5 67.2L48.5 65.9L52.5 66.6L56.6 65.9L60.6 65.9L64.7 62.1L68.7 60.9L72.8 62.8L76.8 64.7L80.8 63.4L84.9 65.3L88.9 71.7L93 73.6L97 68.5H100V100H0Z';
    const LINK_SPARK_L = 'M0 75.5L4 76.1L8.1 78L12.1 74.8L16.2 71.7L20.2 53.9L24.3 38L28.3 47.5L32.3 55.1L36.4 60.2L40.4 67.8L44.5 67.2L48.5 65.9L52.5 66.6L56.6 65.9L60.6 65.9L64.7 62.1L68.7 60.9L72.8 62.8L76.8 64.7L80.8 63.4L84.9 65.3L88.9 71.7L93 73.6L97 68.5';
    const paintLinkHeroTile = (tile) => {
      if (!tile || tile.dataset.p381Link === '1') return;
      tile.dataset.p381Link = '1';
      tile.dataset.coin = 'chainlink';
      tile.dataset.k = 't-chainlink';
      tile.dataset.move = '1.325';
      tile.dataset.cue = '';
      if (tile.classList.contains('w-paint--blush') && !location.pathname.includes('/store/')) {
        tile.classList.remove('w-paint--blush');
        tile.classList.add('w-paint--cobalt');
      }
      const setD = (sel, d) => { const el = tile.querySelector(sel); if (el) el.setAttribute('d', d); };
      setD('.w-spark__a', LINK_SPARK_A);
      setD('.w-spark__l', LINK_SPARK_L);
      setD('.w-spark__e', 'M97 68.5h.01');
      const look = tile.querySelector('a.w-tile__look');
      if (look) {
        look.setAttribute('data-look', 'chainlink');
        look.setAttribute('href', '../coin/' + viewFile() + '?coin=chainlink');
        const label = 'Chainlink · $7.98 · 24H +1.3% · from ≈$7.87 · ethereum';
        look.setAttribute('title', label);
        look.setAttribute('aria-label', 'Learn more about ' + label);
        if (look.hasAttribute('data-preview-label')) look.setAttribute('data-preview-label', '/coin/chainlink');
      }
      const logo = tile.querySelector('.w-coin__f img');
      if (logo) {
        logo.classList.remove('w-coin__s');
        logo.removeAttribute('style');
        logo.setAttribute('width', '32');
        logo.setAttribute('height', '32');
        logo.src = '../../assets/logos/chainlink.webp';
      }
      const h3 = tile.querySelector('h3');
      if (h3) h3.textContent = 'LINK';
      const cap = tile.querySelector('.p-idtext .s-caption > span');
      if (cap) cap.textContent = 'Chainlink';
      tile.querySelectorAll('.s-cue').forEach((el) => el.remove());
      tile.querySelectorAll('[data-a="ondo-finance"]').forEach((el) => el.setAttribute('data-a', 'chainlink'));
      const buy = tile.querySelector('.p-buy');
      if (buy) buy.dataset.k = 'chainlink';
      tile.querySelectorAll('[title*="ONDO"], [aria-label*="ONDO"]').forEach((el) => {
        if (el.hasAttribute('title')) el.setAttribute('title', el.getAttribute('title').replace(/ONDO/g, 'LINK'));
        if (el.hasAttribute('aria-label')) el.setAttribute('aria-label', el.getAttribute('aria-label').replace(/ONDO/g, 'LINK'));
      });
      const price = tile.querySelector('[data-testid="tile-price"], .p-price');
      if (price) price.textContent = '$7.98';
      const ch = tile.querySelector('[data-testid="tile-change"], .p-change');
      if (ch) { ch.textContent = '+1.3%'; ch.classList.remove('down'); ch.classList.add('up'); }
      const from = tile.querySelector('.p-window small');
      if (from) from.textContent = 'from $7.87';
      tile.querySelectorAll('.p-stats > div').forEach((d) => {
        const dt = (d.querySelector('dt')?.textContent || '').trim();
        const dd = d.querySelector('dd');
        if (!dd) return;
        if (/Vol/i.test(dt)) dd.textContent = '$168M';
        else if (/Pool/i.test(dt)) dd.textContent = '~$24.1M';
        else if (/Pace/i.test(dt)) dd.textContent = '0.59×';
      });
    };
    const enforceHeroFloor = () => {
      const hero = document.querySelector('section.p-picks');
      if (!hero) return;
      hero.querySelectorAll('article[data-coin="ondo-finance"], article[data-k="t-ondo-finance"]').forEach(paintLinkHeroTile);
    };
    enforceHeroFloor();
    [200, 700, 1500, 3000].forEach((ms) => setTimeout(enforceHeroFloor, ms));
    const heroWatch = document.querySelector('main') || document.body;
    if (heroWatch && !heroWatch.dataset.p381HeroWatch) {
      heroWatch.dataset.p381HeroWatch = '1';
      new MutationObserver(() => enforceHeroFloor()).observe(heroWatch, { childList: true, subtree: true });
    }
  }

  function upgradeAllOldHeaders() {
    const top = document.querySelector('header.top48');
    if (!top) return;
    const vf = viewFile();
    const phone = isPhone();
    const st = loadState();
    const p = PERSONAS[st.personaId] || PERSONAS.guest;
    const totalEquity = getPersonaTotalPortfolio(st, p.id);
    const shortNameOnly = p.id === 'guest' ? 'Connect' : p.shortName.split('·')[0].trim();
    const personaText = p.id === 'guest' ? 'Connect wallet' : (shortNameOnly + ' · ' + compactUsd(totalEquity));
    top.className = 'p34-perps-header';
    top.innerHTML =
      '<a class="p34-perps-header__brand" href="../home/' + vf + '">' +
        '<span style="font-family:Bricolage,Figtree,system-ui,sans-serif;font-size:18px;font-weight:800;letter-spacing:-0.02em;color:#fff;">world.lol</span>' +
        '<span class="p34-perps-header__pill" style="padding:2px 8px;font-size:11px;">Demo</span>' +
      '</a>' +
      '<div class="p34-perps-header__nav">' +
        '<a class="p34-perps-header__pill" href="../home/' + vf + '">Shop</a>' +
        '<a class="p34-perps-header__pill" href="../perps/' + vf + '">Perps</a>' +
        '<a class="p34-perps-header__pill" href="../your-coins/' + vf + '">Your coins</a>' +
        '<button type="button" class="p34-perps-header__pill p34-perps-header__pill--solid" data-p29-open-personas>' + esc(personaText) + '</button>' +
        '<a class="p34-perps-header__pill" href="../cart/' + vf + '" data-p29-cart-link>Cart</a>' +
      '</div>';
    if (phone && !document.querySelector('.p34-phone-nav')) {
      const nav = document.createElement('nav');
      nav.className = 'p34-phone-nav';
      nav.setAttribute('aria-label', 'Main pages');
      const cur = location.pathname;
      nav.innerHTML =
        '<a href="../home/phone.html"' + (cur.includes('/home/') ? ' class="is-active"' : '') + '>Home</a>' +
        '<a href="../all-coins/phone.html"' + (cur.includes('/all-coins/') ? ' class="is-active"' : '') + '>Shop</a>' +
        '<a href="../perps/phone.html"' + (cur.includes('/perps') ? ' class="is-active"' : '') + '>Perps</a>' +
        '<a href="../cart/phone.html" data-p29-cart-link' + (cur.includes('/cart/') ? ' class="is-active"' : '') + '>Cart</a>' +
        '<a href="../your-coins/phone.html"' + (cur.includes('/your-coins/') ? ' class="is-active"' : '') + '>Your coins</a>';
      document.body.appendChild(nav);
      document.body.style.paddingBottom = '64px';
    }
  }

  function syncPortfolioAndSubpages() {
    const st = loadState();
    const p = PERSONAS[st.personaId] || PERSONAS.guest;
    const vf = viewFile();
    const cash = getPersonaCash(st, p.id);
    const holdings = getPersonaHoldings(st, p.id);
    const total = getPersonaTotalPortfolio(st, p.id);
    const lol = getPersonaLol(st, p.id);

    if (/\/(positions|swing|limit|explore|pack-cart|pack-checkout|wallet-pack)\//.test(location.pathname)) {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        const txt = node.nodeValue || '';
        if (/\$4,140(\.00)?/.test(txt)) node.nodeValue = txt.replace(/\$4,140(\.00)?/g, () => '$' + cash.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
        else if (/\$5,867\.59|\$5,868/.test(txt)) node.nodeValue = txt.replace(/\$5,867\.59|\$5,868/g, () => '$' + total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
      }
    }

    if (!location.pathname.includes('/your-coins/')) return;
    const main = document.querySelector('main') || document.body;
    Array.from(main.children).forEach((ch) => {
      if (ch.id !== 'p38-portfolio-root') ch.style.display = 'none';
    });
    let root = document.getElementById('p38-portfolio-root');
    if (!root) {
      root = document.createElement('section');
      root.id = 'p38-portfolio-root';
      main.insertBefore(root, main.firstChild);
    }

    const invested = roundCents(holdings.filter((h) => !FUNDING_IDS.has(h.id)).reduce((s, h) => s + (Number(h.usd) || 0), 0));
    const exactTotal = roundCents(holdings.reduce((s, h) => s + (Number(h.usd) || 0), 0) + getPersonaCashReserve(st, p.id));

    const wChange = (field) => {
      if (exactTotal <= 0) return 0;
      let weighted = 0;
      holdings.forEach((h) => {
        const c = resolveCoin(h.id) || {};
        const pct = Number(c[field]) || 0;
        weighted += ((Number(h.usd) || 0) / exactTotal) * pct;
      });
      return Math.round(weighted * 100) / 100;
    };
    const ch24 = wChange('move24h'), ch7 = wChange('move7d'), ch30 = wChange('move30d');
    const fmtChg = (v) => '<span class="' + (v >= 0 ? 'p38-up' : 'p38-dn') + '">' + (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(2) + '%</span>';

    const byChain = {};
    holdings.forEach((h) => {
      const ch = chainKey(h.chain) || 'Other';
      byChain[ch] = roundCents((byChain[ch] || 0) + (Number(h.usd) || 0));
    });
    const reserveCash = getPersonaCashReserve(st, p.id);
    if (reserveCash > 0.01) byChain['Cash Reserve'] = roundCents((byChain['Cash Reserve'] || 0) + reserveCash);
    const palette = ['#9e1b32', '#0d7a5f', '#2563eb', '#7c3aed', '#d97706', '#475569'];
    const chainEntries = Object.entries(byChain).sort((a, b) => b[1] - a[1]);

    const rowsHtml = holdings.map((h) => {
      const c = resolveCoin(h.id) || { id: h.id, sym: String(h.id).toUpperCase(), name: h.id, price: 1, logo: 'bitcoin.webp', move24h: 0, move7d: 0, move30d: 0 };
      const usd = roundCents(h.usd);
      const qty = c.price > 0 ? (usd / c.price) : 0;
      const weight = exactTotal > 0 ? (usd / exactTotal) * 100 : 0;
      const dest = c.isPerp ? ('../' + (c.dest || 'perp-tokens') + '/' + vf) : ('../coin/' + vf + '?coin=' + encodeURIComponent(c.id));
      const sellAmt = Math.min(25, usd);
      return '<tr>' +
        '<td><a href="' + dest + '" style="display:flex;align-items:center;gap:8px;text-decoration:none;color:inherit;font-weight:700;">' +
          '<img src="' + rootPrefix() + 'logos/' + esc(c.logo || 'bitcoin.webp') + '" width="26" height="26" style="border-radius:50%;" alt="">' +
          '<span>' + esc(c.name) + ' <small style="color:#6b6679;">' + esc(c.sym) + '</small>' + (c.isPerp ? ' <span class="p38-chip" style="background:#fef3c7;color:#92400e;">Perp Token</span>' : '') + '</span>' +
        '</a></td>' +
        '<td><span class="p38-chip">' + esc(chainKey(h.chain || c.chain)) + '</span><div style="font-size:11px;color:#6b6679;margin-top:2px;">' + esc(shortAddr(h.contract || contractFor(c.id, h.chain))) + '</div></td>' +
        '<td>' + formatPrice(c.price) + '</td>' +
        '<td>' + (qty >= 100 ? Math.round(qty).toLocaleString() : qty.toFixed(qty >= 1 ? 3 : 5)) + ' ' + esc(c.sym) + '</td>' +
        '<td><strong>$' + usd.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</strong></td>' +
        '<td>' + weight.toFixed(1) + '%</td>' +
        '<td>' + fmtChg(Number(c.move24h) || 0) + '</td>' +
        '<td>' + fmtChg(Number(c.move7d) || 0) + '</td>' +
        '<td>' + fmtChg(Number(c.move30d) || 0) + '</td>' +
        '<td style="white-space:nowrap;">' +
          (!FUNDING_IDS.has(c.id) ? '<button type="button" class="p38-act-btn p38-act-btn--buy" data-p29-add="' + esc(c.id) + '" data-p29-usd="25">Buy $25</button> ' +
          '<button type="button" class="p38-act-btn p38-act-btn--sell" data-p33-sell="' + esc(c.id) + '" data-p33-usd="' + sellAmt.toFixed(2) + '">Sell $' + sellAmt.toFixed(0) + '</button>' : '<span style="color:#6b6679;font-size:12px;">Funding</span>') +
        '</td>' +
      '</tr>';
    }).join('');

    const orders = (st.orders || []).filter((o) => o.persona === p.id);
    const ordersHtml = orders.length ? orders.slice(0, 10).map((o) =>
      '<tr>' +
        '<td><strong>' + esc(o.id || 'W-1053') + '</strong></td>' +
        '<td>' + (o.items || []).map((i) => ((i.side === 'sell') ? 'SELL ' : 'BUY ') + esc(i.sym || i.id) + ' $' + Number(i.usd || 0).toFixed(2)).join(', ') + '</td>' +
        '<td>$' + Number(o.buyLeaves || 0).toFixed(2) + '</td>' +
        '<td style="color:#6f4bd7;font-weight:700;">+' + Number(o.lolGain || 0).toFixed(2).replace(/\.00$/, '') + ' LOL</td>' +
        '<td>$' + Number(o.beforeTotal || 0).toFixed(2) + ' → $' + Number(o.afterTotal || 0).toFixed(2) + '</td>' +
      '</tr>'
    ).join('') : '<tr><td colspan="5" style="color:#6b6679;">No Demo orders placed yet in this wallet.</td></tr>';

    root.innerHTML =
      '<div class="p38-hero">' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">' +
          '<div><h1 style="margin:0;font-size:24px;font-weight:800;">' + esc(p.name) + ' · Portfolio Command Center</h1>' +
          '<p style="margin:4px 0 0;color:#6b6679;font-size:13px;">Live Demo portfolio · Historical NAV &amp; price changes shown factually (no return promises).</p></div>' +
          '<div style="display:flex;gap:8px;"><button type="button" class="p29-btn p29-btn--primary p29-btn--sm" data-p29-open-personas>Switch Demo wallet</button><a class="p29-btn p29-btn--sm" href="../home/' + vf + '">Browse Shop →</a></div>' +
        '</div>' +
        '<div class="p38-kpis">' +
          '<div class="p38-kpi"><small>Total portfolio · sum of holdings</small><strong data-p38-port-total>$' + exactTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</strong></div>' +
          '<div class="p38-kpi"><small>Available cash</small><strong data-p38-port-cash>$' + cash.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</strong></div>' +
          '<div class="p38-kpi"><small>Invested positions</small><strong>$' + invested.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</strong></div>' +
          '<div class="p38-kpi"><small>Historical 24H / 7D / 30D</small><strong style="font-size:15px;">' + fmtChg(ch24) + ' · ' + fmtChg(ch7) + ' · ' + fmtChg(ch30) + '</strong></div>' +
          '<div class="p38-kpi"><small>LOL earned (this wallet)</small><strong style="color:#6f4bd7;">' + lol.toFixed(2).replace(/\.00$/, '') + ' LOL</strong></div>' +
        '</div>' +
        '<div class="p38-alloc-bar">' +
          chainEntries.map(([ch, val], idx) => '<div title="' + esc(ch) + ': $' + val.toFixed(2) + '" style="width:' + (exactTotal > 0 ? ((val / exactTotal) * 100).toFixed(2) : 0) + '%;background:' + palette[idx % palette.length] + ';"></div>').join('') +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font-size:12px;color:#4a4558;">' +
          chainEntries.map(([ch, val], idx) => '<span><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:' + palette[idx % palette.length] + ';margin-right:4px;"></span><strong>' + esc(ch) + '</strong> $' + val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' (' + (exactTotal > 0 ? ((val / exactTotal) * 100).toFixed(1) : '0.0') + '%)</span>').join('') +
        '</div>' +
      '</div>' +
      '<div class="p38-table-wrap">' +
        '<div style="padding:14px 16px;border-bottom:1px solid #ebe5da;display:flex;justify-content:space-between;align-items:center;">' +
          '<h2 style="margin:0;font-size:16px;font-weight:800;">Holdings (' + holdings.length + ')</h2>' +
          '<span style="font-size:12px;color:#6b6679;">Sum of holdings + cash = <strong>$' + exactTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</strong></span>' +
        '</div>' +
        '<table><thead><tr><th>Asset</th><th>Chain &amp; Contract</th><th>Price</th><th>Quantity</th><th>Value</th><th>Weight</th><th>24H</th><th>7D</th><th>30D</th><th>Actions</th></tr></thead><tbody>' +
          (rowsHtml || '<tr><td colspan="10" style="color:#6b6679;">No holdings yet — browse the shop to add coins.</td></tr>') +
        '</tbody></table>' +
      '</div>' +
      '<div class="p38-table-wrap">' +
        '<div style="padding:14px 16px;border-bottom:1px solid #ebe5da;"><h2 style="margin:0;font-size:16px;font-weight:800;">Recent Demo Order Receipts (' + orders.length + ')</h2></div>' +
        '<table><thead><tr><th>Order ID</th><th>Legs</th><th>You Paid (All-In)</th><th>LOL Earned</th><th>Portfolio Before → After</th></tr></thead><tbody>' +
          ordersHtml +
        '</tbody></table>' +
      '</div>';
  }

  const CAT_SLUGS = {
    'blue chips': 'blue-chips', 'memes': 'memes', 'defi': 'defi', 'ai': 'ai', 'ai agents': 'ai-agents',
    'layer 1': 'layer-1', 'layer 2': 'layer-2', 'solana': 'solana', 'base': 'base', 'ethereum': 'ethereum',
    'bnb': 'bnb', 'bnb chain': 'bnb', 'hyperevm': 'hyperevm', 'gaming': 'gaming', 'rwa': 'rwa',
    'stablecoins': 'stablecoins', 'dex': 'dex', 'lending': 'lending', 'perp dexs': 'perp-dexs',
    'depin': 'depin', 'stocks': 'stocks', 'infrastructure': 'infrastructure', 'solana memes': 'solana-memes',
    'all coins': 'all', 'perp tokens': 'perp-tokens'
  };

  function initMenusAndSearch() {
    const vf = viewFile();
    document.querySelectorAll('a[href*="category/"], a[href^="#/cat/"], a[href^="#/category/"]').forEach((a) => {
      const label = (a.textContent || '').trim().toLowerCase().replace(/\s+/g, ' ');
      const slug = CAT_SLUGS[label] || (a.getAttribute('href') || '').split('/').pop().replace(/\.(html).*$/, '');
      if (slug === 'perp-tokens') {
        a.setAttribute('href', '../perp-tokens/' + vf);
      } else if (slug && slug !== 'desktop' && slug !== 'phone') {
        a.setAttribute('href', '../category/' + vf + '?cat=' + encodeURIComponent(slug));
      }
    });

    if (location.pathname.includes('/category/')) {
      const qs = new URLSearchParams(location.search);
      const catSlug = (qs.get('cat') || '').toLowerCase();
      if (catSlug) {
        const LABELS = {
          'blue-chips': 'Blue chips', 'memes': 'Memes', 'defi': 'DeFi', 'ai': 'AI', 'ai-agents': 'AI Agents',
          'layer-1': 'Layer 1', 'layer-2': 'Layer 2', 'solana': 'Solana', 'base': 'Base', 'ethereum': 'Ethereum',
          'bnb': 'BNB Chain', 'hyperevm': 'HyperEVM', 'gaming': 'Gaming', 'rwa': 'RWA', 'stablecoins': 'Stablecoins',
          'dex': 'DEX', 'lending': 'Lending', 'perp-dexs': 'Perp DEXs', 'depin': 'DePIN', 'stocks': 'Tokenized Stocks',
          'infrastructure': 'Infrastructure', 'solana-memes': 'Solana Memes'
        };
        const title = LABELS[catSlug] || catSlug.replace(/-/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase());
        document.title = 'world.lol · ' + title;
        const h1 = document.querySelector('h1');
        if (h1) h1.textContent = title;
        const isMemeCat = catSlug.includes('meme');
        const allCoins = Object.values(COINS).filter((c) => c && !c.isPerp && isCoinTradable(c));
        const matchCoin = (c) => {
          const sec = String(c.sector || '').toLowerCase();
          const ch = String(c.chain || '').toLowerCase();
          if (catSlug === 'memes' || catSlug === 'solana-memes') return c.isMeme || sec === 'meme';
          if (catSlug === 'blue-chips') return sec === 'blue_chip' || ['bitcoin', 'ethereum', 'solana', 'chainlink', 'uniswap', 'aave'].includes(c.id);
          if (catSlug === 'defi' || catSlug === 'dex' || catSlug === 'lending' || catSlug === 'perp-dexs') return sec === 'defi';
          if (catSlug === 'ai' || catSlug === 'ai-agents') return sec === 'ai';
          if (catSlug === 'solana') return ch === 'solana';
          if (catSlug === 'base') return ch === 'base';
          if (catSlug === 'ethereum') return ch === 'ethereum';
          if (catSlug === 'bnb') return ch.includes('bnb');
          if (catSlug === 'hyperevm') return ch.includes('hyper');
          if (catSlug === 'stablecoins') return FUNDING_IDS.has(c.id) || /usd/i.test(c.sym || '');
          return true;
        };
        let list = allCoins.filter(matchCoin).sort((a, b) => (Number(b.vol24hUsd) || 0) - (Number(a.vol24hUsd) || 0)).slice(0, 24);
        if (!list.length) list = allCoins.slice(0, 12);
        const main = document.querySelector('main');
        if (main) {
          let panel = document.getElementById('p38-cat-panel');
          if (!panel) {
            panel = document.createElement('section');
            panel.id = 'p38-cat-panel';
            panel.style.cssText = 'max-width:1180px;margin:12px auto 24px;padding:16px;background:#fff;border:1px solid #e6e0d4;border-radius:16px;';
            main.insertBefore(panel, main.firstChild);
          }
          panel.innerHTML =
            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">' +
              '<div><h2 style="margin:0;font-size:20px;font-weight:800;">' + esc(title) + '</h2>' +
              '<p style="margin:3px 0 0;font-size:13px;color:#6b6679;">' + (isMemeCat ? '1% shop fee · 100 LOL per $100 · Sell-tested meme coins' : '0.25% shop fee · 25 LOL per $100 · Sell-tested coins') + '</p></div>' +
              '<a class="p29-btn p29-btn--sm" href="../home/' + vf + '">← Back to Home</a>' +
            '</div>' +
            '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px;">' +
              list.map((c) => {
                const mv = Number(c.move24h) || 0;
                return '<div style="border:1px solid #ebe5da;border-radius:12px;padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
                  '<a href="../coin/' + vf + '?coin=' + encodeURIComponent(c.id) + '" style="display:flex;align-items:center;gap:8px;text-decoration:none;color:inherit;min-width:0;">' +
                    '<img src="' + rootPrefix() + 'logos/' + esc(c.logo || 'bitcoin.webp') + '" width="28" height="28" style="border-radius:50%;" alt="">' +
                    '<div style="min-width:0;"><strong style="display:block;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(c.name) + '</strong>' +
                    '<small style="color:#6b6679;">' + esc(c.sym) + ' · ' + formatPrice(c.price) + ' · <span style="color:' + (mv >= 0 ? '#0d7a5f' : '#b91c1c') + ';">' + (mv >= 0 ? '+' : '−') + Math.abs(mv).toFixed(1) + '%</span></small></div>' +
                  '</a>' +
                  '<button type="button" class="p29-btn p29-btn--primary p29-btn--sm" data-p29-add="' + esc(c.id) + '" data-p29-usd="25">+$25</button>' +
                '</div>';
              }).join('') +
            '</div>';
        }
      }
    }

    if (location.pathname.includes('/search/')) {
      const qs = new URLSearchParams(location.search);
      const inp = document.querySelector('input[type="search"], input[name="q"]');
      const renderSearch = (rawQ) => {
        const q = String(rawQ || '').trim().toLowerCase();
        if (inp && inp.value !== rawQ) inp.value = rawQ;
        const main = document.querySelector('main');
        if (!main) return;
        let box = document.getElementById('p38-search-live');
        if (!box) {
          box = document.createElement('section');
          box.id = 'p38-search-live';
          box.style.cssText = 'max-width:1040px;margin:12px auto 24px;padding:16px;background:#fff;border:1px solid #e6e0d4;border-radius:16px;';
          main.insertBefore(box, main.firstChild);
        }
        Array.from(main.children).forEach((ch) => {
          if (ch.id !== 'p38-search-live' && !ch.querySelector('input[type="search"]')) ch.style.display = q ? 'none' : '';
        });
        if (!q) { box.style.display = 'none'; return; }
        box.style.display = '';
        const matches = Object.values(COINS).filter((c) => {
          if (!c) return false;
          const hay = (c.id + ' ' + c.sym + ' ' + c.name + ' ' + (c.chain || '')).toLowerCase();
          return hay.includes(q);
        }).sort((a, b) => {
          const aExact = (a.sym || '').toLowerCase() === q || (a.id || '').toLowerCase() === q ? 1 : 0;
          const bExact = (b.sym || '').toLowerCase() === q || (b.id || '').toLowerCase() === q ? 1 : 0;
          return (bExact - aExact) || ((Number(b.vol24hUsd) || 0) - (Number(a.vol24hUsd) || 0));
        }).slice(0, 20);
        box.innerHTML =
          '<h2 style="margin:0 0 10px;font-size:18px;font-weight:800;">Search results for "' + esc(rawQ) + '" (' + matches.length + ')</h2>' +
          (matches.length ? '<div style="display:grid;gap:8px;">' + matches.map((c) => {
            const dest = c.isPerp ? ('../' + (c.dest || 'perp-tokens') + '/' + vf) : ('../coin/' + vf + '?coin=' + encodeURIComponent(c.id));
            return '<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border:1px solid #ebe5da;border-radius:12px;">' +
              '<a href="' + dest + '" style="display:flex;align-items:center;gap:10px;text-decoration:none;color:inherit;">' +
                '<img src="' + rootPrefix() + 'logos/' + esc(c.logo || 'bitcoin.webp') + '" width="28" height="28" style="border-radius:50%;" alt="">' +
                '<div><strong>' + esc(c.name) + ' (' + esc(c.sym) + ')</strong><div style="font-size:12px;color:#6b6679;">' + esc(c.chain || '') + ' · ' + formatPrice(c.price) + (c.isMeme ? ' · 1% meme fee' : ' · 0.25% fee') + '</div></div>' +
              '</a>' +
              '<button type="button" class="p29-btn p29-btn--primary p29-btn--sm" data-p29-add="' + esc(c.id) + '" data-p29-usd="25">Add $25</button>' +
            '</div>';
          }).join('') + '</div>' : '<p style="color:#6b6679;">No coins matched "' + esc(rawQ) + '".</p>');
      };
      const initialQ = qs.get('q') || '';
      if (initialQ) renderSearch(initialQ);
      if (inp) inp.addEventListener('input', () => renderSearch(inp.value));
    }
  }

  const PT_SIM_DATA = {
    iVOL:  { id: 'pt-ivol',  nav: 0.02246825, '1D': { base: 0.02164564, pct: 3.80 },  '7D': { base: 0.01365868, pct: 64.50 },  '30D': { base: 0.21102495, pct: -89.35 }, 'Sep30': { base: 2.898231, pct: -99.22 } },
    VOL:   { id: 'pt-vol',   nav: 8.13605868, '1D': { base: 8.77054771, pct: -7.23 }, '7D': { base: 17.29288319, pct: -52.95 }, '30D': { base: 9.52728691, pct: -14.60 }, 'Sep30': { base: 2.898232, pct: 180.72 } },
    BULL:  { id: 'pt-bull',  nav: 0.67499576, '1D': { base: 0.66975825, pct: 0.78 },  '7D': { base: 0.52084785, pct: 29.60 },  '30D': { base: 0.74834589, pct: -9.80 },  'Sep30': { base: 2.898229, pct: -76.71 } },
    BEAR:  { id: 'pt-bear',  nav: 6.84680183, '1D': { base: 6.9179906,  pct: -1.03 }, '7D': { base: 8.4376672,  pct: -18.85 }, '30D': { base: 6.62514951, pct: 3.35 },   'Sep30': { base: 2.898217, pct: 136.24 } },
    iBULL: { id: 'pt-ibull', nav: 4.41154568, '1D': { base: 4.46948765, pct: -1.30 }, '7D': { base: 5.99599826, pct: -26.43 }, '30D': { base: 6.40184074, pct: -31.09 }, 'Sep30': { base: 2.898232, pct: 52.22 } },
    iBEAR: { id: 'pt-ibear', nav: 0.836529,   '1D': { base: 0.83095425, pct: 0.67 },  '7D': { base: 0.70460307, pct: 18.72 },  '30D': { base: 1.02489682, pct: -18.38 }, 'Sep30': { base: 2.898121, pct: -71.14 } },
  };

  function initPerpTokensPass38() {
    const path = location.pathname;
    if (!/\/(ivol|vol|bear|perp-tokens|explore)\//.test(path)) return;
    const defaultSym = path.includes('/ivol/') ? 'iVOL' : path.includes('/vol/') ? 'VOL' : path.includes('/bear/') ? 'BEAR' : 'VOL';
    const defaultId = PT_SIM_DATA[defaultSym].id;

    if (/\/(ivol|vol|bear)\//.test(path)) {
      let side = 'buy';
      let amt = 25;
      const buyBtn = document.querySelector('button[data-act="pt.buy"], button[data-act="addUsd"], button[data-act="coin.add"]');
      const inp = document.querySelector('input[type="number"], input[inputmode="decimal"]');
      const syncPtBtn = () => {
        const econ = calcItemEconomics({ id: defaultId, usd: amt, isPerp: true, side });
        if (buyBtn) {
          buyBtn.dataset.a = defaultId + ':' + amt;
          buyBtn.dataset.p33Side = side;
          buyBtn.textContent = side === 'sell'
            ? ('Sell $' + amt + ' ' + defaultSym + ' · +$' + econ.sellArrives.toFixed(2) + ' net')
            : ('Add $' + amt + ' to the cart · You pay $' + econ.buyLeaves.toFixed(2));
        }
        const sellDirect = document.querySelector('[data-p38-pt-sell]');
        if (sellDirect) {
          sellDirect.dataset.p33Usd = String(amt);
          sellDirect.textContent = 'Sell $' + amt + ' ' + defaultSym + ' (0.25% fee · 1× LOL)';
        }
      };
      if (buyBtn && buyBtn.parentElement && !buyBtn.parentElement.querySelector('.p38-pt-seg')) {
        const seg = document.createElement('div');
        seg.className = 'p38-pt-seg';
        seg.innerHTML =
          '<button type="button" class="is-active" data-p38-pt-side="buy">Buy ' + defaultSym + ' (2× LOL)</button>' +
          '<button type="button" data-p38-pt-side="sell">Sell ' + defaultSym + ' (1× LOL)</button>';
        buyBtn.parentElement.insertBefore(seg, buyBtn);
        const sellBtn = document.createElement('button');
        sellBtn.type = 'button';
        sellBtn.className = 'p29-btn p29-btn--sm';
        sellBtn.style.cssText = 'width:100%;margin-top:8px;border-color:#fca5a5;color:#991b1b;background:#fff5f5;';
        sellBtn.setAttribute('data-p38-pt-sell', defaultId);
        sellBtn.setAttribute('data-p33-sell', defaultId);
        sellBtn.setAttribute('data-p33-usd', String(amt));
        buyBtn.after(sellBtn);
        seg.addEventListener('click', (ev) => {
          const b = ev.target.closest('button[data-p38-pt-side]');
          if (!b) return;
          ev.preventDefault(); ev.stopPropagation();
          side = b.dataset.p38PtSide;
          seg.querySelectorAll('button').forEach((x) => x.classList.toggle('is-active', x === b));
          syncPtBtn();
        });
      }
      if (inp) {
        inp.addEventListener('input', () => {
          const v = Number(inp.value);
          if (v > 0) { amt = roundCents(v); syncPtBtn(); }
        });
      }
      document.addEventListener('click', (ev) => {
        const preset = ev.target && ev.target.closest && ev.target.closest('button[data-act="pt.amt"], button[data-act="pt.usd"], button[data-amt]');
        if (!preset) return;
        const v = Number(String(preset.dataset.a || preset.dataset.amt || preset.textContent || '').replace(/[^0-9.]/g, ''));
        if (v > 0) { amt = v; if (inp) inp.value = String(v); syncPtBtn(); }
      }, true);
      syncPtBtn();
    }

    if (path.includes('/perp-tokens/')) {
      document.querySelectorAll('button[data-act="pt.buy"][data-a], button[data-act="addUsd"][data-a]').forEach((btn) => {
        if (btn.parentElement && btn.parentElement.querySelector('[data-p38-pt-sell]')) return;
        const cid = String(btn.dataset.a || '').split(':')[0];
        if (!cid.startsWith('pt-')) return;
        const c = resolveCoin(cid);
        const sBtn = document.createElement('button');
        sBtn.type = 'button';
        sBtn.className = 'p29-btn p29-btn--sm';
        sBtn.style.cssText = 'margin-left:6px;border-color:#fca5a5;color:#991b1b;background:#fff5f5;';
        sBtn.setAttribute('data-p38-pt-sell', cid);
        sBtn.setAttribute('data-p33-sell', cid);
        sBtn.setAttribute('data-p33-usd', '25');
        sBtn.textContent = 'Sell ' + (c ? c.sym : cid) + ' $25';
        btn.after(sBtn);
      });
    }

    const simHost = document.querySelector('.sim-result, .w-sim, [data-sim]') || document.querySelector('main');
    if (simHost && !document.getElementById('p38-hedge-sim')) {
      const box = document.createElement('section');
      box.id = 'p38-hedge-sim';
      box.className = 'p38-sim';
      box.style.cssText = 'margin:16px 0;padding:16px;background:#fff;border:1px solid #e6e0d4;border-radius:16px;font-family:Figtree,system-ui,sans-serif;';
      let simSym = defaultSym;
      let simWin = '30D';
      let simUsd = 1000;
      const renderSim = () => {
        const d = PT_SIM_DATA[simSym] || PT_SIM_DATA.VOL;
        const w = d[simWin] || d['30D'];
        const endVal = roundCents(simUsd * (1 + w.pct / 100));
        const diff = roundCents(endVal - simUsd);
        const pctStr = (w.pct >= 0 ? '+' : '−') + Math.abs(w.pct).toFixed(2) + '%';
        box.innerHTML =
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">' +
            '<div><h3 style="margin:0;font-size:16px;font-weight:800;">Interactive Historical Hedge Simulator</h3>' +
            '<p style="margin:2px 0 0;font-size:12px;color:#6b6679;">Recorded historical NAV change only — past NAV changes do not predict future results.</p></div>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
              Object.keys(PT_SIM_DATA).map((s) => '<button type="button" data-p38-sim="sym:' + s + '" style="padding:5px 10px;border-radius:8px;border:1px solid ' + (s === simSym ? '#9e1b32' : '#d9d2c5') + ';background:' + (s === simSym ? '#9e1b32' : '#fff') + ';color:' + (s === simSym ? '#fff' : '#191622') + ';font-weight:700;font-size:12px;cursor:pointer;">' + s + '</button>').join('') +
            '</div>' +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:12px;">' +
            '<label style="font-size:12px;font-weight:700;">Demo amount ($): <input type="number" min="10" max="100000" step="50" value="' + simUsd + '" data-p38-sim-amt style="width:96px;padding:6px 8px;border:1px solid #d9d2c5;border-radius:8px;font-weight:700;"></label>' +
            '<div style="display:flex;gap:4px;">' +
              ['1D', '7D', '30D', 'Sep30'].map((wk) => '<button type="button" data-p38-sim="win:' + wk + '" style="padding:6px 10px;border-radius:8px;border:1px solid ' + (wk === simWin ? '#191622' : '#d9d2c5') + ';background:' + (wk === simWin ? '#191622' : '#faf8f4') + ';color:' + (wk === simWin ? '#fff' : '#191622') + ';font-weight:700;font-size:12px;cursor:pointer;">' + (wk === 'Sep30' ? 'Since Sep 30' : wk) + '</button>').join('') +
            '</div>' +
          '</div>' +
          '<div data-p38-sim-output style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;background:#faf8f4;border:1px solid #ebe5da;border-radius:12px;padding:12px;">' +
            '<div><small style="color:#6b6679;font-size:11px;display:block;">Start NAV → Current NAV</small><strong>$' + w.base.toFixed(4) + ' → $' + d.nav.toFixed(4) + '</strong></div>' +
            '<div><small style="color:#6b6679;font-size:11px;display:block;">Historical NAV Change (' + (simWin === 'Sep30' ? 'Since Sep 30' : simWin) + ')</small><strong style="color:' + (w.pct >= 0 ? '#0d7a5f' : '#b91c1c') + ';">' + pctStr + '</strong></div>' +
            '<div><small style="color:#6b6679;font-size:11px;display:block;">$' + simUsd.toLocaleString() + ' Historical Value</small><strong>$' + endVal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' (' + (diff >= 0 ? '+' : '−') + '$' + Math.abs(diff).toFixed(2) + ')</strong></div>' +
          '</div>';
      };
      box.addEventListener('click', (ev) => {
        const b = ev.target.closest('button[data-p38-sim]');
        if (!b) return;
        ev.preventDefault(); ev.stopPropagation();
        const [k, v] = b.dataset.p38Sim.split(':');
        if (k === 'sym') simSym = v;
        if (k === 'win') simWin = v;
        renderSim();
      });
      box.addEventListener('input', (ev) => {
        const inp = ev.target.closest('input[data-p38-sim-amt]');
        if (!inp) return;
        const v = Number(inp.value);
        if (v > 0) { simUsd = v; renderSim(); }
      });
      renderSim();
      if (simHost.classList.contains('sim-result') && simHost.parentElement) simHost.parentElement.insertBefore(box, simHost.nextSibling);
      else simHost.appendChild(box);
    }
  }

  const _origSyncAll = syncAll;
  syncAll = function() {
    _origSyncAll();
    syncPortfolioAndSubpages();
  };
  window.removeEventListener('wl:state', _origSyncAll);
  window.addEventListener('wl:state', syncAll);

  const runPass38Boot = () => {
    loadRulesJson();
    initOneShopBridge();
    upgradeAllOldHeaders();
    syncPortfolioAndSubpages();
    initMenusAndSearch();
    initPerpTokensPass38();
    syncHeader(loadState());
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', runPass38Boot);
  else runPass38Boot();
})();
