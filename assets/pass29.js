/* world.lol Pass 32 (built on Pass 31) — Token Quality & Ordering Audit, Clean Wallet Cluster & Copy Toast, Deep Token Pages & Personalization */
// Pass 38.3: Home activation can remove the deferred catalog script before it runs.
// Always load the canonical catalog before initializing the shop.
(() => {
  'use strict';
  const current = document.currentScript;
  const src = (current && current.src) || (document.querySelector('script[src*="pass29.js"]') || {}).src || '';
  const startShop = () => {
  'use strict';

  const STORAGE_KEY = 'wl_p29_state_v1';
  // Initialize before any early sync can start an asynchronous chart fetch.
  var p387PartialStopFetchSeq = 0;
  var p387PosFetchSeq = 0;
  var p388PosPendingKey = '';
  var p388PsPendingKey = '';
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
    'pt-ivol': { id: 'pt-ivol', sym: 'iVOL', addr: '0x59A72A4b8D632005112f7D2bc0D035E06bE043D9', name: '6× long BTC · iVOL', leverageLabel: '6× long BTC', chain: 'HyperEVM', chains: ['HyperEVM'], dex: 'Ensemble Vault', price: 0.02246825, move24h: 3.8, move7d: 64.5, move30d: -89.35, sinceSep30Pct: -99.22, sinceSep30Start: 2.90, logo: 'bitcoin.webp', isPerp: true, isMeme: false, feeRate: 0.0025, redeemFeeRate: 0.003, depositFeeRate: 0.001, sector: 'perp_token', vaultUsd: 28878.9, freeCashUsd: 11200, capUsd: 2880, vol24h: '$420K', pool: '$28.9K vault', mcap: '$28.9K vault', rank: 101, sale: 1, hp: 0, sellTested: true, dest: 'ivol', sellStatus: 'Demo · Ensemble ERC-4626' },
    'pt-vol': { id: 'pt-vol', sym: 'VOL', addr: '0xEb22eC1b402dcc4155B9D8d2E1db2f2d229162CC', name: '6× short BTC · VOL', leverageLabel: '6× short BTC', chain: 'HyperEVM', chains: ['HyperEVM'], dex: 'Ensemble Vault', price: 8.13605868, move24h: -7.23, move7d: -52.95, move30d: -14.6, sinceSep30Pct: 180.72, navStart24h: 8.77, logo: 'bitcoin.webp', isPerp: true, isMeme: false, feeRate: 0.0025, redeemFeeRate: 0.003, depositFeeRate: 0.001, sector: 'perp_token', vaultUsd: 76400, freeCashUsd: 24500, capUsd: 7640, vol24h: '$310K', pool: '$76.4K vault', mcap: '$76.4K vault', rank: 102, sale: 1, hp: 0, sellTested: true, dest: 'vol', sellStatus: 'Demo · Ensemble ERC-4626' },
    'pt-bull': { id: 'pt-bull', sym: 'BULL', addr: '0x2d561B24e754B105bb0DF34A3345AAC1fe805210', name: '3× long BTC+HYPE · BULL', leverageLabel: '3× long BTC+HYPE', chain: 'HyperEVM', chains: ['HyperEVM'], dex: 'Ensemble Vault', price: 0.67499576, move24h: 0.78, move7d: 29.6, move30d: -9.8, sinceSep30Pct: -76.71, logo: 'bitcoin.webp', isPerp: true, isMeme: false, feeRate: 0.0025, redeemFeeRate: 0.003, depositFeeRate: 0.001, sector: 'perp_token', vaultUsd: 38800, freeCashUsd: 14500, capUsd: 3880, vol24h: '$380K', pool: '$38.8K vault', mcap: '$38.8K vault', rank: 103, sale: 1, hp: 0, sellTested: true, dest: 'perp-tokens', sellStatus: 'Demo · Ensemble ERC-4626' },
    'pt-bear': { id: 'pt-bear', sym: 'BEAR', addr: '0xE12f47589a272665203ce727854Cf3FEF8A8ED94', name: '2× short BTC+ETH+SOL · BEAR', leverageLabel: '2× short BTC+ETH+SOL', chain: 'HyperEVM', chains: ['HyperEVM'], dex: 'Ensemble Vault', price: 6.84680183, move24h: -1.03, move7d: -18.85, move30d: 3.35, sinceSep30Pct: 136.24, logo: 'bitcoin.webp', isPerp: true, isMeme: false, feeRate: 0.0025, redeemFeeRate: 0.003, depositFeeRate: 0.001, sector: 'perp_token', vaultUsd: 22100, freeCashUsd: 8200, capUsd: 2210, vol24h: '$240K', pool: '$22.1K vault', mcap: '$22.1K vault', rank: 104, sale: 1, hp: 0, sellTested: true, dest: 'bear', sellStatus: 'Demo · Ensemble ERC-4626' },
    'pt-ibear': { id: 'pt-ibear', sym: 'iBEAR', addr: '0xb0808Ffd220541568f70eFe9774c795cD0c310Aa', name: '2× long BTC+ETH+SOL · iBEAR', leverageLabel: '2× long BTC+ETH+SOL', chain: 'HyperEVM', chains: ['HyperEVM'], dex: 'Ensemble Vault', price: 0.836529, move24h: 0.67, logo: 'bitcoin.webp', isPerp: true, isMeme: false, feeRate: 0.0025, redeemFeeRate: 0.003, depositFeeRate: 0.001, sector: 'perp_token', vaultUsd: 25100, freeCashUsd: 9400, capUsd: 2510, vol24h: '$190K', pool: '$25.1K vault', mcap: '$25.1K vault', rank: 105, sale: 1, hp: 0, sellTested: true, dest: 'perp-tokens', sellStatus: 'Demo · Ensemble ERC-4626' },
    'pt-ibull': { id: 'pt-ibull', sym: 'iBULL', addr: '0xD2778440c4c1934185a2F8CB7E09A9a7A7CC21f0', name: '3× short BTC+HYPE · iBULL', leverageLabel: '3× short BTC+HYPE', chain: 'HyperEVM', chains: ['HyperEVM'], dex: 'Ensemble Vault', price: 4.41154568, move24h: -1.3, logo: 'bitcoin.webp', isPerp: true, isMeme: false, feeRate: 0.0025, redeemFeeRate: 0.003, depositFeeRate: 0.001, sector: 'perp_token', vaultUsd: 53100, freeCashUsd: 18600, capUsd: 5310, vol24h: '$275K', pool: '$53.1K vault', mcap: '$53.1K vault', rank: 106, sale: 1, hp: 0, sellTested: true, dest: 'perp-tokens', sellStatus: 'Demo · Ensemble ERC-4626' },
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

  // Pass 38.7 (ChatGPT P1-9): distinguish absent/missing change metadata from measured zero.
  // When catalog move is missing or 0 while a recorded series exists with valid non-zero endpoints,
  // compute the verified period change from the recorded series endpoints; return null if unavailable.
  const P387_LINE_ALPHA = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
  function decodeRecordedSeries(coinId, tfKey) {
    const WD = window.WD || {};
    let entry = null;
    if (tfKey === 'm' || tfKey === 'y') entry = WD[tfKey] && WD[tfKey][coinId];
    else {
      const pair = (WD.l0 && WD.l0[coinId]) || (WD.l1 && WD.l1[coinId]);
      entry = pair ? pair[tfKey === 'd' ? 0 : 1] : null;
    }
    if (!entry || !entry[2]) return null;
    const lo = Number(entry[0]), hi = Number(entry[1]), str = String(entry[2]);
    const out = [];
    for (const ch of str) {
      const v = P387_LINE_ALPHA.indexOf(ch);
      if (v < 0) continue;
      out.push(lo + (v / 63) * (hi - lo));
    }
    return out.length >= 2 ? out : null;
  }
  function resolveCoinPeriodMove(coin, tfKey) {
    if (!coin) return null;
    const WD = window.WD || {};
    if (tfKey === 'y') {
      const yEntry = WD.y && WD.y[coin.id];
      if (Array.isArray(yEntry) && typeof yEntry[3] === 'number' && Number.isFinite(yEntry[3])) return yEntry[3];
      const serY = decodeRecordedSeries(coin.id, 'y');
      if (serY && serY[0] > 0 && serY[serY.length - 1] > 0) return roundCents(((serY[serY.length - 1] - serY[0]) / serY[0]) * 100);
      return null;
    }
    const field = tfKey === 'w' ? 'move7d' : tfKey === 'm' ? 'move30d' : 'move24h';
    const raw = coin[field];
    const hasNum = raw !== null && raw !== undefined && Number.isFinite(Number(raw));
    const num = hasNum ? Number(raw) : null;
    if (num !== null && Math.abs(num) > 1e-6) return num;
    const ser = decodeRecordedSeries(coin.id, tfKey);
    if (ser && ser[0] > 0 && ser[ser.length - 1] > 0) {
      const computed = roundCents(((ser[ser.length - 1] - ser[0]) / ser[0]) * 100);
      if (Math.abs(computed) > 0.05) return computed;
      return computed;
    }
    // Stablecoins genuinely have ~0% moves; non-stables with 0 and no recorded series have unavailable metadata.
    if (coin.sector === 'stable' || coin.aisle === 'stable' || coin.id === 'usd-coin' || coin.id === 'tether') return num !== null ? num : 0;
    return null;
  }

  // Founder decisions locked by Jason: Items 31–33.
  // Spot: Dec 23. Perps: Dec 25. Hero: fixed for guests, personalized for connected wallets.
  // Perp Token history: NAV and percent change only.
  const P383_FOUNDER_CHOICES = {
    Q1_spotData: 'dec23',
    Q3_heroOrder: 'guest-fixed',
    Q5_simulator: 'nav-percent',
  };
  const P383_FIXED_HERO = ['bitcoin', 'ethereum', 'solana', 'ethena', 'chainlink'];
  const P383_DEC23_SPOT = {"bitcoin": 46764, "ethereum": 1499.62, "solana": 58.57, "hyperliquid": 66.67, "dogecoin": 0.04874783, "chainlink": 7.63, "sui": 0.562855, "ripple": 0.761526};
  window.WL_P383_SPOT_DEC23 = true;
  Object.entries(P383_DEC23_SPOT).forEach(([id, price]) => {
    if (COINS[id]) COINS[id].price = price;
  });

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
    // Pass 38.3 (Item 29): connected $0 wallets, distinct from Guest / Disconnected.
    empty_spot: {
      id: 'empty_spot',
      name: 'Empty Spot Wallet',
      shortName: 'Empty Spot · $0',
      badge: 'Empty Spot · $0',
      handle: 'empty_spot.demo',
      addr: '0xDEMO0E3A11b7C42d9F60a85B3c7E1D24f9A6b0C001',
      totalUsd: 0,
      cashUsd: 0,
      chains: ['Base', 'Ethereum', 'Solana'],
      walletId: 'p-empty_spot',
      tier: 'empty',
      tagline: 'Connected wallet with $0.00 and no coins yet — start from the starter shelves.',
      rowOrder: ['home:trios', 'home:blue', 'home:popular', 'home:whale', 'home:ptoks', 'home:bubbles', 'home:memes'],
      holdings: [],
      unowned: ['bitcoin', 'ethereum', 'solana', 'chainlink'],
      pack: {
        title: 'Starter 3-Pack',
        subtitle: 'Split $75 evenly across BTC, ETH, and SOL {prepChains} in a single tap.',
        coins: ['bitcoin', 'ethereum', 'solana'],
        usdEach: 25,
      },
      perpPitch: null,
    },
    empty_perps: {
      id: 'empty_perps',
      name: 'Empty Perps-Ready Wallet',
      shortName: 'Empty Perps · $0',
      badge: 'Empty Perps · $0',
      handle: 'empty_perps.demo',
      addr: '0xDEMO0E3A11b7C42d9F60a85B3c7E1D24f9A6b0C002',
      totalUsd: 0,
      cashUsd: 0,
      chains: ['HyperEVM', 'Arbitrum'],
      walletId: 'p-empty_perps',
      tier: 'empty',
      tagline: 'Connected wallet with $0.00, set up for Perps and Ensemble Perp Tokens once funded.',
      rowOrder: ['home:ptoks', 'home:popular', 'home:whale', 'home:blue', 'home:trios', 'home:bubbles', 'home:memes'],
      holdings: [],
      unowned: ['pt-ivol', 'pt-vol', 'hyperliquid', 'bitcoin'],
      pack: null,
      perpPitch: {
        coinId: 'pt-ivol',
        page: 'ivol',
        title: 'Start with iVOL (6× long BTC) once funded',
        body: 'One spot token with 6× long BTC exposure — no margin account. 0.25% shop fee · 2× LOL on buys, 1× on sells.',
      },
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
        subtitle: 'Add AAVE, UNI, and ENA {prepChains} in one cart.',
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
        title: '{chains} Momentum 3-Pack',
        subtitle: '3 popping {chains} coins above the $5M liquidity floor — one checkout.',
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
        subtitle: 'Add ONDO, ENA, and UNI on {chains} alongside your BTC/ETH core.',
        coins: ['ondo-finance', 'ethena', 'uniswap'],
        usdEach: 25,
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
        subtitle: 'Pair PUMP, HYPE, and SOL momentum {prepChains} in one order.',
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
        subtitle: 'Deploy $150 across BTC, ETH, and LINK on {chains} in one checkout.',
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
        title: '{chainsTitle} DeFi 3-Pack',
        subtitle: 'Add AAVE, ONDO, and ENA {prepChains} in a single unified cart.',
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
      tier: 'small',
      tagline: 'First $250 on Base USDC — wants simple 3-packs, major coins, and zero bridging headaches.',
      rowOrder: ['home:trios', 'home:blue', 'home:popular', 'home:whale', 'home:ptoks', 'home:bubbles', 'home:memes'],
      holdings: [
        { id: 'usd-coin', usd: 250 },
      ],
      unowned: ['virtual-protocol', 'venice-token', 'morpho', 'aerodrome-finance'],
      pack: {
        title: 'Starter {chains} 3-Pack',
        subtitle: 'Split $75 evenly across VIRTUAL, VVV, and MORPHO on {chains} in one tap.',
        coins: ['virtual-protocol', 'venice-token', 'morpho'],
        usdEach: 25,
      },
      perpPitch: null,
    },
    small_meme: {
      id: 'small_meme',
      name: 'Small Meme Hunter',
      shortName: 'Meme Hunter · $500',
      badge: 'Meme Hunter · $500',
      handle: 'meme_hunter.demo',
      addr: '9xDEMOSmallMemeHunter4kQ2vB7nT6yR1zF3hJ5dS8uV2',
      totalUsd: 500,
      cashUsd: 150,
      chains: ['Solana', 'Ethereum'],
      walletId: 'p-small_meme',
      tier: 'small',
      tagline: 'Small Solana meme wallet: SOL and PEPE plus $150 USDC cash.',
      rowOrder: ['home:memes', 'home:popular', 'home:bubbles', 'home:ptoks', 'home:trios', 'home:whale', 'home:blue'],
      holdings: [
        { id: 'solana', usd: 200, chain: 'Solana' },
        { id: 'pepe', usd: 150, chain: 'Ethereum' },
        { id: 'usd-coin', usd: 150, chain: 'Solana' },
      ],
      unowned: ['dogwifcoin', 'pump-fun', 'bonk'],
      pack: {
        title: '{chains} Meme 3-Pack',
        subtitle: 'Three {chains} movers in one checkout.',
        coins: ['dogwifcoin', 'pump-fun', 'jupiter-exchange-solana'],
        usdEach: 25,
      },
      perpPitch: null,
    },
    'w-smart-1': {
      id: 'w-smart-1',
      name: 'Smart Money #1 · Early Accumulator',
      shortName: 'Smart Money · $17.2M',
      badge: 'Smart Money · $17.2M',
      handle: 'smart_money_1.demo',
      addr: '0xDEMO71C9a4E8f02B3D61c9E412A8b7F30d195a48',
      totalUsd: 17222400,
      cashUsd: 0,
      chains: ['Ethereum', 'HyperEVM'],
      walletId: 'p-w-smart-1',
      tier: 'large',
      tagline: 'Large Smart Money wallet holding ETH, AAVE, ENA, LINK, and a small iVOL position.',
      rowOrder: ['home:whale', 'home:blue', 'home:ptoks', 'home:popular', 'home:trios', 'home:bubbles', 'home:memes'],
      holdings: [
        { id: 'ethereum', usd: 9200000, chain: 'Ethereum' },
        { id: 'aave', usd: 3420000, chain: 'Ethereum' },
        { id: 'ethena', usd: 2680000, chain: 'Ethereum' },
        { id: 'chainlink', usd: 1920000, chain: 'Ethereum' },
        { id: 'pt-ivol', usd: 2400, chain: 'HyperEVM' },
      ],
      unowned: ['uniswap', 'ondo-finance', 'bitcoin'],
      pack: {
        title: 'Smart Money 3-Pack',
        subtitle: 'Add UNI, ONDO, and BTC {prepChains} alongside the Smart Money core.',
        coins: ['uniswap', 'ondo-finance', 'bitcoin'],
        usdEach: 100,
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

  function normalizePerpReceipt(o) {
    if (!o || o.kind !== 'perps') return o;
    const fee = o.fees != null ? o.fees : o.fee;
    const lol = o.lolGain != null ? o.lolGain : o.lolEarned;
    if (o.fees != null && o.lolGain != null) return o;
    const out = { ...o, fees: Number(fee || 0), fee: Number(fee || 0), lolGain: Number(lol || 0), lolEarned: Number(lol || 0) };
    if (Number(o.buyLeaves) > 0) out.buyLeaves = Math.round((Number(o.buyLeaves) + Number(fee || 0)) * 100) / 100;
    return out;
  }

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
        const perpsByPersona = parsed.perpsByPersona && typeof parsed.perpsByPersona === 'object' ? parsed.perpsByPersona : {};
        const lolEarned = typeof lolByPersona[personaId] === 'number' ? lolByPersona[personaId] : 0;
        for (let ci = 0; ci < cart.length; ci++) {
          const item = cart[ci];
          if (item && (!item.sym || !item.logo)) cart[ci] = cartIdentity(item);
        }
        return { personaId, cart, cartsByPersona: { ...cartsByPersona, [personaId]: cart }, balances, holdingsByPersona, orders: orders.map(normalizePerpReceipt), lolByPersona, perpsByPersona, lolEarned, resetEpochsByPersona: parsed.resetEpochsByPersona || {} };
      }
    } catch (_) {}
    return { personaId: 'guest', cart: [], cartsByPersona: { guest: [] }, balances: {}, holdingsByPersona: {}, orders: [], lolByPersona: {}, perpsByPersona: {}, lolEarned: 0 };
  }

  window.__wlCanonicalWallet = function () {
    try {
      const st = loadState();
      const p = PERSONAS[st.personaId] || PERSONAS.guest;
      if (!p || p.id === 'guest') return null;
      const cash = getPersonaCash(st, p.id);
      const equity = getPersonaTotalPortfolio(st, p.id);
      const perpsEq = getPersonaPerpsEquity(st, p.id);
      const spotNonStable = roundCents(Math.max(0, equity - cash - perpsEq));
      const perps = getPersonaPerpsState(st, p.id);
      const shortNameOnly = p.shortName.split('·')[0].trim();
      const label = shortNameOnly + ' · ' + compactUsd(equity);
      const initialCash = getPersonaCash({ holdingsByPersona: {}, balances: {}, perpsByPersona: {} }, p.id);
      return {
        personaId: p.id,
        name: p.name,
        label,
        addr: p.addr || '0x71c9a4000000000000000000000000000000demo',
        initialCash,
        initialTotal: getPersonaTotalPortfolio({ holdingsByPersona: {}, balances: {}, perpsByPersona: {} }, p.id),
        cash,
        equity,
        spotNonStable,
        perpsEquity: perpsEq,
        holdings: getPersonaHoldings(st, p.id).map((h) => ({ id: h.id, chain: h.chain || 'Ethereum', usd: Number(h.usd) || 0 })),
        perps: perps ? JSON.parse(JSON.stringify(perps)) : null,
        resetEpoch: Number((st.resetEpochsByPersona || {})[p.id]) || 0,
      };
    } catch (_) { return null; }
  };

  window.__wlResetCanonicalWallet = function (expectedPersonaId) {
    try {
      const st = loadState();
      const pid = st.personaId;
      if (!pid || pid === 'guest' || !PERSONAS[pid]) return false;
      if (expectedPersonaId && expectedPersonaId !== pid) return false;
      delete st.balances[pid];
      delete st.holdingsByPersona[pid];
      if (st.perpsByPersona) delete st.perpsByPersona[pid];
      st.resetEpochsByPersona = { ...(st.resetEpochsByPersona || {}) };
      st.resetEpochsByPersona[pid] = (Number(st.resetEpochsByPersona[pid]) || 0) + 1;
      if (st.lolByPersona) st.lolByPersona[pid] = 0;
      if (st.cartsByPersona) st.cartsByPersona[pid] = [];
      st.cart = [];
      st.orders = (st.orders || []).filter((o) => o && o.persona !== pid);
      saveState(st);
      try { syncAll(); } catch (_) {}
      try { window.dispatchEvent(new CustomEvent('wl:wallet-sync', { detail: { personaId: pid, reset: true } })); } catch (_) {}
      return true;
    } catch (_) { return false; }
  };

  let __p3821LastSyncedPersona = null;
  window.__wlSyncCanonicalToHomeWallet = function (forceDraw) {
    try {
      const W = window.W;
      if (!W || !W.S) return false;
      const cw = window.__wlCanonicalWallet && window.__wlCanonicalWallet();
      const nextPid = cw ? cw.personaId : 'guest';
      const switched = __p3821LastSyncedPersona !== null && __p3821LastSyncedPersona !== nextPid;
      __p3821LastSyncedPersona = nextPid;
      if (switched && W.S.look) {
        // Clear cached Rebalance / Sell drafts so switching personas never retains prior persona allocation (Defect 11)
        delete W.S.look.aim;
        delete W.S.look.add;
        delete W.S.look.preset;
        delete W.S.look.sell;
        if (W.S.look.y) W.S.look.y = {};
      }
      if (!cw) {
        // Defect 1: Guest must NEVER retain prior persona holdings
        W.S.wallet = null;
        W.S.who = 'new';
        W.S.lol = null;
        if (switched) W.S.amt = 25;
        if (switched || forceDraw) {
          try { W.save && W.save(); } catch (_) {}
          try { W.draw && W.draw(true); } catch (_) {}
        }
        return false;
      }
      const money = [];
      for (const h of (cw.holdings || [])) {
        if (!h || !(h.usd > 0)) continue;
        const px = (W.byId && W.byId[h.id] && W.byId[h.id].px) || 1;
        money.push({ id: h.id, chain: String(h.chain || 'ethereum').toLowerCase(), n: h.usd / px, cost: px });
      }
      const defaultAccounts = {
        evm: /^0x[0-9a-fA-F]{40}$/.test(cw.addr || '') ? cw.addr : '0x71C9A4B2E8F1034567890ABCDEF1234567890AB1',
        solana: '7xKpDemoWallet11111111111111111111111111111'
      };
      if (!W.S.wallet) W.S.wallet = { name: cw.name, accounts: defaultAccounts, money: [] };
      if (!W.S.wallet.accounts || typeof W.S.wallet.accounts !== 'object') W.S.wallet.accounts = defaultAccounts;
      if (!W.S.wallet.accounts.evm) W.S.wallet.accounts.evm = defaultAccounts.evm;
      if (!W.S.wallet.accounts.solana) W.S.wallet.accounts.solana = defaultAccounts.solana;
      W.S.wallet.name = cw.name;
      W.S.wallet.money = money;
      delete W.S.wallet.__p3815StandIn;
      delete W.S.wallet.__p3815Key;
      if (switched || forceDraw) {
        try { W.save && W.save(); } catch (_) {}
        try { W.draw && W.draw(true); } catch (_) {}
      }
      return true;
    } catch (_) { return false; }
  };

  // Pass 38.15 (ChatGPT P0-1, P0-2): commit Perps desk fills/margin/fees/LOL into the canonical wallet ledger.
  window.__wlCommitPerpsState = function (payload) {
    try {
      if (!payload || !payload.personaId || payload.personaId === 'guest') return false;
      const st = loadState();
      const p = PERSONAS[st.personaId] || PERSONAS.guest;
      if (!p || p.id === 'guest' || p.id !== payload.personaId) return false;
      const pid = p.id;
      const epoch = Number((st.resetEpochsByPersona || {})[pid]) || 0;
      const bookEpoch = Number(payload.book && payload.book.__wlResetEpoch) || 0;
      if (bookEpoch !== epoch) return false;
      if (payload.book && payload.book.__wlOwner && payload.book.__wlOwner !== pid) return false;
      const targetCash = roundCents(Math.max(0, Number(payload.cash) || 0));
      const nextHoldings = getPersonaHoldings(st, pid).map((h) => ({ ...h }));
      let reserve = getPersonaCashReserve(st, pid);
      const currentCash = roundCents(nextHoldings.filter((h) => FUNDING_IDS.has(h.id)).reduce((s, h) => s + (Number(h.usd) || 0), 0) + reserve);
      const delta = roundCents(targetCash - currentCash);
      if (delta < -0.004) {
        let need = roundCents(-delta);
        if (reserve > 0.004 && need > 0.004) {
          const take = Math.min(reserve, need);
          reserve = roundCents(reserve - take);
          need = roundCents(need - take);
        }
        const fundingOrder = nextHoldings
          .map((h) => h)
          .filter((h) => FUNDING_IDS.has(h.id) && h.usd > 0.004)
          .sort((a, b) => (b.usd - a.usd) || (a.id === 'usd-coin' ? -1 : 1));
        for (const h of fundingOrder) {
          if (need <= 0.004) break;
          const take = Math.min(h.usd, need);
          h.usd = roundCents(h.usd - take);
          need = roundCents(need - take);
        }
        for (let k = nextHoldings.length - 1; k >= 0; k--) {
          if (FUNDING_IDS.has(nextHoldings[k].id) && nextHoldings[k].usd <= 0.005) nextHoldings.splice(k, 1);
        }
      } else if (delta > 0.004) {
        const usdc = nextHoldings.find((h) => h.id === 'usd-coin');
        const usdt = nextHoldings.find((h) => h.id === 'tether');
        if (usdc) usdc.usd = roundCents(usdc.usd + delta);
        else if (usdt) usdt.usd = roundCents(usdt.usd + delta);
        else {
          const destFund = typeof resolveFundingChainForPersona === 'function'
            ? resolveFundingChainForPersona(p, nextHoldings)
            : { id: 'usd-coin', chain: (p.chains && p.chains[0]) || 'Base' };
          const ch = chainKey(destFund.chain || 'Base');
          nextHoldings.push({ id: destFund.id || 'usd-coin', usd: delta, chain: ch, contract: contractFor(destFund.id || 'usd-coin', ch) });
        }
      }
      st.balances = st.balances || {};
      st.balances[pid] = reserve;
      st.holdingsByPersona = st.holdingsByPersona || {};
      st.holdingsByPersona[pid] = nextHoldings;
      const prevPerps = st.perpsByPersona && st.perpsByPersona[pid];
      const prevFills = prevPerps && prevPerps.book && Array.isArray(prevPerps.book.fills) ? prevPerps.book.fills : [];
      const nextFills = payload.book && Array.isArray(payload.book.fills) ? payload.book.fills : [];
      let newFills = [];
      if (nextFills.length && nextFills[0] && nextFills[0].fillSeq) {
        const prevSeq = prevFills.length ? Number(prevFills[0].fillSeq || prevFills.length) : 0;
        newFills = nextFills.filter((fl) => fl && Number(fl.fillSeq) > prevSeq).reverse();
      } else if (nextFills.length > prevFills.length) {
        newFills = nextFills.slice(0, nextFills.length - prevFills.length).reverse();
      }
      if (newFills.length) {
        st.orders = Array.isArray(st.orders) ? st.orders : [];
        const seenIds = new Set(st.orders.map((o) => o && o.id).filter(Boolean));
        const afterTotal = roundCents(
          nextHoldings.reduce((s, h) => s + (Number(h.usd) || 0), 0) + reserve +
          Math.max(0, Number(payload.margin) || 0) + Math.max(0, Number(payload.reserved) || 0) + (Number(payload.openPnl) || 0)
        );
        let runningAfter = afterTotal;
        const receipts = [];
        for (let ni = newFills.length - 1; ni >= 0; ni--) {
          const fl = newFills[ni] || {};
          const seq = fl.id ?? fl.seq ?? fl.fillSeq ?? (prevFills.length + ni + 1);
          const fillId = 'PERP-' + pid + '-' + (epoch ? 'R' + epoch + '-' : '') + seq;
          if (seenIds.has(fillId)) continue;
          seenIds.add(fillId);
          const mkt = String(fl.market || fl.m || 'PERP').toUpperCase();
          const event = String(fl.event || 'Open');
          const cancelled = event === 'Limit cancelled';
          const opening = event === 'Open' || event === 'Mint';
          const closing = !opening && !cancelled;
          const short = fl.side === -1;
          const side = opening ? (short ? 'sell' : 'buy') : closing ? (short ? 'buy' : 'sell') : 'buy';
          const feeUsd = roundCents(Math.abs(Number(fl.fee || 0)));
          const lolAmt = fl.reward != null ? Number(fl.reward) || 0 : Number(feeUsd * 100);
          let marginUsed = 0, paid = 0, received = 0;
          if (opening) {
            const pos = ((payload.book && payload.book.positions) || []).find((x) => String(x.market).toUpperCase() === mkt);
            if (fl.margin != null) marginUsed = Number(fl.margin);
            else if (pos) marginUsed = Number(pos.margin) || 0;
            else marginUsed = Math.abs(Number(fl.usd || payload.margin || 0));
            paid = roundCents(fl.budget != null ? Number(fl.budget) : marginUsed + Number(fl.fee || 0));
            marginUsed = roundCents(marginUsed);
          } else if (closing) {
            const prevPos = ((prevPerps && prevPerps.book && prevPerps.book.positions) || []).find((x) => String(x.market).toUpperCase() === mkt);
            marginUsed = roundCents(Number(fl.margin != null ? fl.margin : prevPos ? prevPos.margin : 0) || 0);
            received = roundCents(Math.max(0, fl.returned != null ? Number(fl.returned) : marginUsed + Number(fl.pnl || 0) - Number(fl.fee || 0)));
          }
          const direction = fl.side === 1 ? 'Long' : fl.side === -1 ? 'Short' : '';
          const action = opening ? (event === 'Mint' ? 'Mint' : 'Open') : cancelled ? 'Cancel' : event === 'Close' || event === 'Reverse' ? 'Close' : event;
          const label = [action, mkt + ' Perp', direction].filter(Boolean).join(' ');
          const change = Number(fl.pnl || 0) - Number(fl.fee || 0);
          const beforeTotal = roundCents(runningAfter - change);
          receipts.push({
            id: fillId,
            persona: pid,
            personaName: p.name,
            kind: 'perps',
            event,
            ts: fl.at || fl.ts || Date.now(),
            at: new Date(fl.at || fl.ts || Date.now()).toISOString(),
            items: [{
              id: 'perp-' + mkt.toLowerCase(), sym: mkt + ' Perp', side,
              usd: opening ? marginUsed : closing ? received : 0,
              chain: 'HyperEVM', event, positionSide: direction, label,
              notional: roundCents(Math.abs(Number(fl.size || fl.notional || 0))),
              margin: marginUsed,
            }],
            buyLeaves: paid,
            sellArrives: received,
            margin: marginUsed,
            fee: feeUsd,
            fees: feeUsd,
            lolEarned: Number(lolAmt.toFixed(4)),
            lolGain: Number(lolAmt.toFixed(4)),
            beforeTotal,
            afterTotal: runningAfter,
            remainingCash: targetCash,
          });
          runningAfter = beforeTotal;
        }
        for (const receipt of receipts.reverse()) st.orders.unshift(receipt);
      }
      st.perpsByPersona = st.perpsByPersona || {};
      st.perpsByPersona[pid] = {
        book: payload.book ? JSON.parse(JSON.stringify(payload.book)) : null,
        margin: Math.max(0, Number(payload.margin) || 0),
        reserved: Math.max(0, Number(payload.reserved) || 0),
        openPnl: Number(payload.openPnl) || 0,
        transit: Math.max(0, Number(payload.transit) || 0),
        fees: Math.max(0, Number(payload.fees) || 0),
        lol: Math.max(0, Number(payload.lol) || 0),
        updatedAt: Date.now(),
      };
      saveState(st);
      syncHeader(st);
      if (typeof syncPortfolioAndSubpages === 'function') syncPortfolioAndSubpages();
      return true;
    } catch (_) { return false; }
  };

  // Pass 38.22 (ChatGPT P0-2): sync moving Perps mark-to-market unrealized P&L into canonical wallet equity without altering cash or fees.
  window.__wlSyncPerpsOpenPnl = function (payload) {
    try {
      if (!payload || !payload.personaId || payload.personaId === 'guest') return false;
      const st = loadState();
      const p = PERSONAS[st.personaId] || PERSONAS.guest;
      if (!p || p.id === 'guest' || p.id !== payload.personaId) return false;
      const pid = p.id;
      const epoch = Number((st.resetEpochsByPersona || {})[pid]) || 0;
      if ((Number(payload.resetEpoch) || 0) !== epoch) return false;
      if (payload.owner && payload.owner !== pid) return false;
      const ps = st.perpsByPersona && st.perpsByPersona[pid];
      if (!ps) return false;
      const nextPnl = Number(payload.openPnl) || 0;
      const prevCents = Math.round((Number(ps.openPnl) || 0) * 100);
      const nextCents = Math.round(nextPnl * 100);
      if (prevCents === nextCents) return false;
      ps.openPnl = nextPnl;
      if (payload.marks && typeof payload.marks === 'object' && ps.book) {
        ps.book.marks = JSON.parse(JSON.stringify(payload.marks));
      }
      ps.pnlAt = Date.now();
      saveState(st);
      syncHeader(st);
      if (typeof syncPortfolioAndSubpages === 'function' && location.pathname.includes('/your-coins/')) {
        syncPortfolioAndSubpages();
      }
      return true;
    } catch (_) { return false; }
  };

  // Pass 38.22 (ChatGPT P1-1): commit multi-coin search / addMany legs into canonical cart alongside existing items.
  function cartIdentity(item) {
    const coin = resolveCoin(item.id);
    if (!coin) return item;
    let logo = item.logo || coin.logo || '';
    logo = String(logo).split('/').pop();
    if (!logo) logo = String(coin.logo || '').split('/').pop();
    return {
      ...item,
      sym: item.sym || coin.sym || coin.id,
      name: item.name || coin.name || coin.sym || coin.id,
      logo,
      isPerp: item.isPerp != null ? item.isPerp : !!coin.isPerp,
      sector: item.sector || coin.sector || 'defi',
      contract: item.contract || contractFor(coin.id, item.chain || coin.chain),
    };
  }

  window.__wlListAllIn = (items) => {
    const p = PERSONAS[loadState().personaId] || PERSONAS.guest;
    return roundCents(items.reduce((s, x) => { const c = resolveCoin(x.id); return s + (c ? calcItemEconomics({ id: c.id, usd: x.usd, isPerp: !!c.isPerp, sector: c.sector, side: 'buy', chain: resolveChainForPersona(c, p, '') }).buyLeaves : 0); }, 0));
  };
  window.__wlAddManyToCart = function (items, opts) {
    try {
      if (!Array.isArray(items) || !items.length) return false;
      const st = loadState();
      const pid = st.personaId || 'guest';
      const p = PERSONAS[pid] || PERSONAS.guest;
      const replace = !!(opts && opts.replace);
      const before = JSON.parse(JSON.stringify(st.cart || []));
      st.cart = Array.isArray(st.cart) ? st.cart : [];
      const addedItems = [], rejected = [];
      const replaced = new Set();
      for (const raw of items) {
        const coin = raw && raw.id ? resolveCoin(raw.id) : null;
        const label = coin ? coin.sym : String(raw && raw.id || 'Unknown coin').toUpperCase();
        if (!coin || !isCoinTradable(coin)) {
          rejected.push({ id: raw && raw.id, sym: label, reason: 'unavailable' });
          continue;
        }
        const requested = Number(raw.usd);
        if (!Number.isFinite(requested) || requested <= 0) {
          rejected.push({ id: coin.id, sym: label, reason: 'invalid amount' });
          continue;
        }
        const addUsd = roundCents(Math.max(1, requested));
        const chain = chainKey(resolveChainForPersona(coin, p, raw.chain || ''));
        if (replace && !replaced.has(coin.id)) {
          st.cart = st.cart.filter((c) => c.swapGroup || c.id !== coin.id);
          replaced.add(coin.id);
        }
        const existing = st.cart.find((c) => !c.swapGroup && c.id === coin.id && (c.side || 'buy') === 'buy' && chainKey(c.chain) === chain);
        const prev = existing ? Number(existing.usd) || 0 : 0;
        const other = st.cart.filter((c) => c !== existing && c.id === coin.id && (c.side || 'buy') === 'buy').reduce((s, c) => s + (Number(c.usd) || 0), 0);
        const cap = enforceVaultCap(coin, other + prev + addUsd, pid, st);
        if ((cap.capped && cap.usd + 0.001 < other + prev + addUsd) || (coin.isPerp && prev + addUsd < 10)) {
          rejected.push({ id: coin.id, sym: label, reason: cap.capped ? 'over the vault limit' : 'below the $10 minimum' });
          continue;
        }
        if (!existing && st.cart.length >= 20) {
          rejected.push({ id: coin.id, sym: label, reason: 'cart is full' });
          continue;
        }
        if (existing) {
          Object.assign(existing, cartIdentity(existing), { usd: roundCents(prev + addUsd) });
        } else {
          st.cart.push(cartIdentity({ id: coin.id, usd: addUsd, side: 'buy', chain }));
        }
        addedItems.push({ id: coin.id, usd: addUsd, chain });
      }
      if (!addedItems.length) return { ok: false, added: [], rejected };
      st.cartsByPersona = st.cartsByPersona || {};
      st.cartsByPersona[pid] = st.cart;
      if (saveState(st) === false) return { ok: false, added: [], rejected: items.map((x) => ({ id: x && x.id, sym: String(x && x.id || ''), reason: 'wallet changed' })) };
      syncAll();
      try { window.dispatchEvent(new CustomEvent('wl:cart-sync')); } catch (_) {}
      return {
        ok: true, added: addedItems, rejected,
        undo: { personaId: pid, epoch: Number((st.resetEpochsByPersona || {})[pid]) || 0, before, after: JSON.parse(JSON.stringify(st.cart)) },
      };
    } catch (_) { return false; }
  };

  window.__wlUndoCartAdd = function (undo) {
    try {
      const st = loadState();
      if (!undo || st.personaId !== undo.personaId || (Number((st.resetEpochsByPersona || {})[st.personaId]) || 0) !== undo.epoch) return false;
      if (JSON.stringify(st.cart || []) === JSON.stringify(undo.after)) {
        st.cart = JSON.parse(JSON.stringify(undo.before));
      } else {
        // Preserve later edits to other rows; remove only the quantities added by this action.
        const key = (c) => [c.id, c.side || 'buy', chainKey(c.chain)].join('|');
        const before = new Map(undo.before.map((c) => [key(c), c]));
        const after = new Map(undo.after.map((c) => [key(c), c]));
        let cart = JSON.parse(JSON.stringify(st.cart || []));
        for (const [k, a] of after) {
          const delta = roundCents(Number(a.usd) - Number(before.get(k)?.usd || 0));
          if (delta <= 0) continue;
          const idx = cart.findIndex((c) => key(c) === k);
          if (idx < 0) continue;
          const left = roundCents(Number(cart[idx].usd) - delta);
          if (left <= 0) cart.splice(idx, 1);
          else cart[idx].usd = left;
        }
        for (const [k, b] of before) {
          if (!after.has(k) && !cart.some((c) => key(c) === k)) cart.push({ ...b });
        }
        st.cart = cart;
      }
      st.cartsByPersona = st.cartsByPersona || {};
      st.cartsByPersona[st.personaId] = st.cart;
      if (saveState(st) === false) return false;
      syncAll();
      try { window.dispatchEvent(new CustomEvent('wl:cart-sync')); } catch (_) {}
      return true;
    } catch (_) { return false; }
  };

  // Pass 38.16 (ChatGPT P0-1, P0-2, P0-3): canonical Perp Token info, direct settlement, and cart persistence for embedded <wl-terminal>.
  window.__wlPerpTokenInfo = function (tokenId) {
    try {
      const st = loadState();
      const p = PERSONAS[st.personaId] || PERSONAS.guest;
      const coin = resolveCoin(tokenId);
      if (!coin || !coin.isPerp) return null;
      const isGuest = !p || p.id === 'guest';
      const heldUsd = isGuest ? 0 : roundCents(getPersonaHoldingUsd(p.id, coin.id, st));
      const price = Number(coin.price) || 1;
      const heldShares = price > 0 ? heldUsd / price : 0;
      const cartUsd = roundCents((st.cart || []).filter((i) => i.id === coin.id && (i.side || 'buy') === 'buy').reduce((s, i) => s + (Number(i.usd) || 0), 0));
      const cap = enforceVaultCap(coin, 0, isGuest ? null : p.id, st);
      const remainingCapacity = Math.max(0, roundCents(cap.maxUsd - cartUsd));
      const networkFeeUsd = networkBridgeFeeFor(coin, 'HyperEVM');
      const depositFeeRate = typeof coin.depositFeeRate === 'number' ? coin.depositFeeRate : 0.001;
      const cash = isGuest ? 0 : getPersonaCash(st, p.id);
      return {
        personaId: p.id,
        isGuest,
        id: coin.id,
        sym: coin.sym,
        price,
        heldUsd,
        heldShares,
        cartUsd,
        totalVaultMax: cap.totalVaultMax,
        remainingCapacity,
        networkFeeUsd,
        depositFeeRate,
        shopFeeRate: 0.0025,
        cash,
        quoteFor: (usd) => calcItemEconomics({ id: coin.id, usd: Math.max(0, Number(usd) || 0), side: 'buy', chain: 'HyperEVM', isPerp: true }),
      };
    } catch (_) { return null; }
  };

  window.__wlBuyPerpToken = function (tokenId, usd, expectedOwner) {
    try {
      const st = loadState();
      if (expectedOwner !== undefined && expectedOwner !== st.personaId) {
        return { ok: false, error: 'Wallet changed. Review the order again.' };
      }
      const p = PERSONAS[st.personaId] || PERSONAS.guest;
      if (!p || p.id === 'guest') return { ok: false, error: 'Connect a Demo wallet to buy Perp Tokens.' };
      const coin = resolveCoin(tokenId);
      if (!coin || !coin.isPerp || !isCoinTradable(coin)) return { ok: false, error: 'Perp Token unavailable for Demo purchase.' };
      const cleanUsd = roundCents(Number(usd) || 0);
      if (!Number.isInteger(cleanUsd) || cleanUsd < 10) return { ok: false, error: 'Enter whole dollars from $10 up to remaining capacity.' };
      const cartUsd = roundCents((st.cart || []).filter((i) => i.id === coin.id && (i.side || 'buy') === 'buy').reduce((s, i) => s + (Number(i.usd) || 0), 0));
      const cap = enforceVaultCap(coin, 0, p.id, st);
      const remainingCapacity = Math.max(0, roundCents(cap.maxUsd - cartUsd));
      if (cleanUsd > remainingCapacity + 0.001) {
        return { ok: false, error: 'Exceeds remaining 10% vault capacity ($' + remainingCapacity.toFixed(2) + ' left).' };
      }
      const econ = calcItemEconomics({ id: coin.id, usd: cleanUsd, side: 'buy', chain: 'HyperEVM', isPerp: true });
      const availCash = getPersonaCash(st, p.id);
      if (econ.buyLeaves > availCash + 0.001) {
        return { ok: false, error: 'Insufficient stablecoins ($' + availCash.toFixed(2) + ' available, need $' + econ.buyLeaves.toFixed(2) + ').' };
      }
      const beforeTotal = getPersonaTotalPortfolio(st, p.id);
      const perpsEqBefore = getPersonaPerpsEquity(st, p.id);
      const nextHoldings = getPersonaHoldings(st, p.id).map((h) => ({ ...h }));
      let reserve = getPersonaCashReserve(st, p.id);
      let need = roundCents(econ.buyLeaves);
      if (reserve > 0.004 && need > 0.004) {
        const take = Math.min(reserve, need);
        reserve = roundCents(reserve - take);
        need = roundCents(need - take);
      }
      const fundingOrder = nextHoldings
        .map((h) => h)
        .filter((h) => FUNDING_IDS.has(h.id) && h.usd > 0.004)
        .sort((a, b) => (b.usd - a.usd) || (a.id === 'usd-coin' ? -1 : 1));
      for (const h of fundingOrder) {
        if (need <= 0.004) break;
        const take = Math.min(h.usd, need);
        h.usd = roundCents(h.usd - take);
        need = roundCents(need - take);
      }
      for (let k = nextHoldings.length - 1; k >= 0; k--) {
        if (FUNDING_IDS.has(nextHoldings[k].id) && nextHoldings[k].usd <= 0.005) nextHoldings.splice(k, 1);
      }
      if (need > 0.001) return { ok: false, error: 'Insufficient stablecoins for full all-in debit.' };
      const creditUsd = econ.vaultCreditUsd;
      const vaultHaircut = roundCents(cleanUsd - creditUsd);
      const chain = 'HyperEVM';
      const legContract = contractFor(coin.id, chain);
      const idx = nextHoldings.findIndex((h) => h.id === coin.id && chainKey(h.chain) === chain);
      if (idx >= 0) {
        nextHoldings[idx].usd = roundCents(nextHoldings[idx].usd + creditUsd);
        nextHoldings[idx].contract = legContract;
      } else {
        nextHoldings.push({ id: coin.id, usd: creditUsd, chain, contract: legContract });
      }
      const fees = econ.totalFeeCents / 100;
      const afterTotal = roundCents(nextHoldings.reduce((acc, h) => acc + (Number(h.usd) || 0), 0) + reserve + perpsEqBefore);
      const expected = roundCents(beforeTotal - fees - vaultHaircut);
      if (Math.abs(afterTotal - expected) > 0.02) {
        return { ok: false, error: 'Portfolio conservation check failed. Nothing was changed.' };
      }
      st.balances = st.balances || {};
      st.balances[p.id] = reserve;
      st.holdingsByPersona = st.holdingsByPersona || {};
      st.holdingsByPersona[p.id] = nextHoldings;
      st.lolByPersona = st.lolByPersona || {};
      st.lolByPersona[p.id] = roundCents((st.lolByPersona[p.id] || 0) + econ.lol);
      st.lolEarned = st.lolByPersona[p.id];
      st.orders = st.orders || [];
      const orderId = 'W-' + (1053 + st.orders.length);
      st.orders.unshift({
        id: orderId,
        at: new Date().toISOString(),
        persona: p.id,
        personaName: p.name,
        items: [{ id: coin.id, sym: coin.sym, name: coin.name, chain, contract: legContract, logo: coin.logo, isPerp: true, sector: 'perp_token', side: 'buy', usd: cleanUsd }],
        buyLeaves: econ.buyLeaves,
        sellArrives: 0,
        fees: roundCents(fees),
        vaultHaircut: roundCents(vaultHaircut),
        lolGain: econ.lol,
        beforeTotal,
        afterTotal,
        remainingCash: getPersonaCash({ holdingsByPersona: st.holdingsByPersona, balances: st.balances }, p.id),
      });
      saveState(st);
      syncAll();
      return {
        ok: true,
        orderId,
        sym: coin.sym,
        usd: cleanUsd,
        buyLeaves: econ.buyLeaves,
        creditUsd,
        lol: econ.lol,
        cash: getPersonaCash(st, p.id),
        total: afterTotal,
      };
    } catch (err) {
      return { ok: false, error: (err && err.message) || 'Perp Token purchase failed.' };
    }
  };

  window.__wlAddPerpTokenToCart = function (tokenId, usd, expectedOwner) {
    try {
      const st = loadState();
      if (expectedOwner !== undefined && expectedOwner !== st.personaId) {
        return { ok: false, error: 'Wallet changed. Review the order again.' };
      }
      const coin = resolveCoin(tokenId);
      if (!coin || !coin.isPerp) return { ok: false, error: 'Unknown Perp Token.' };
      const cleanUsd = roundCents(Number(usd) || 0);
      if (!Number.isInteger(cleanUsd) || cleanUsd < 10) return { ok: false, error: 'Enter whole dollars from $10 up to remaining capacity.' };
      const info = window.__wlPerpTokenInfo(coin.id);
      if (!info || cleanUsd > info.remainingCapacity + 0.001) {
        return { ok: false, error: 'Exceeds remaining 10% vault capacity ($' + ((info && info.remainingCapacity) || 0).toFixed(2) + ' left).' };
      }
      const prevCartUsd = info.cartUsd;
      const ok = commitAddToCart(coin, cleanUsd, 'buy', null, 'HyperEVM', st);
      if (!ok) return { ok: false, error: coin.sym + ' could not be added to cart.' };
      const after = loadState();
      const afterUsd = roundCents((after.cart || []).filter((i) => i.id === coin.id && (i.side || 'buy') === 'buy').reduce((s, i) => s + (Number(i.usd) || 0), 0));
      if (afterUsd <= prevCartUsd + 0.001) return { ok: false, error: 'Cart persistence check failed.' };
      const econ = calcItemEconomics({ id: coin.id, usd: cleanUsd, side: 'buy', chain: 'HyperEVM', isPerp: true });
      return { ok: true, sym: coin.sym, usd: cleanUsd, buyLeaves: econ.buyLeaves, lol: econ.lol, cartCount: (after.cart || []).length };
    } catch (err) {
      return { ok: false, error: (err && err.message) || 'Could not add to cart.' };
    }
  };

  function mirrorToShopStore(state) {
    try {
      const p = PERSONAS[state.personaId] || PERSONAS.guest;
      const mapped = (state.cart || []).map((i) => ({ id: i.id, usd: i.usd, side: i.side || 'buy', chain: i.chain }));
      const raw = JSON.parse(localStorage.getItem('world-lol-demo-r4') || '{}') || {};
      const cash = p.id === 'guest' ? 0 : getPersonaCash(state, p.id);
      const total = p.id === 'guest' ? 0 : getPersonaTotalPortfolio(state, p.id);
      const perpsEq = p.id === 'guest' ? 0 : getPersonaPerpsEquity(state, p.id);
      const spotNonStable = p.id === 'guest' ? 0 : roundCents(Math.max(0, total - cash - perpsEq));
      raw.cart = mapped;
      raw.personaId = state.personaId;
      raw.perpsByPersona = state.perpsByPersona || {};
      raw.p38Wallet = p.id === 'guest' ? null : {
        id: p.id,
        name: p.name,
        cash,
        total,
        spotNonStable,
        perpsEquity: perpsEq,
        perps: getPersonaPerpsState(state, p.id),
      };
      raw.orders = state.orders || [];
      raw.lolEarned = getPersonaLol(state, p.id);
      localStorage.setItem('world-lol-demo-r4', JSON.stringify(raw));
      if (window.W && window.W.S) {
        window.W.S.cart = mapped.map((x) => ({ ...x }));
        window.W.S.personaId = state.personaId;
      }
      try {
        window.dispatchEvent(new CustomEvent('wl:cart-sync', { detail: { cart: mapped, personaId: state.personaId } }));
        window.dispatchEvent(new CustomEvent('wl:wallet-sync', { detail: { personaId: state.personaId, wallet: raw.p38Wallet } }));
      } catch (_) {}
    } catch (_) {}
  }

  function saveState(state) {
    try {
      const latestRaw = localStorage.getItem(STORAGE_KEY);
      const latest = latestRaw ? JSON.parse(latestRaw) : null;
      const latestEpochs = (latest && latest.resetEpochsByPersona) || {};
      const stateEpochs = state.resetEpochsByPersona || {};
      for (const pid of Object.keys(latestEpochs)) {
        if ((Number(stateEpochs[pid]) || 0) < (Number(latestEpochs[pid]) || 0)) return false;
      }
      const cartsByPersona = { ...(state.cartsByPersona || {}), [state.personaId]: state.cart || [] };
      const lolByPersona = { ...(state.lolByPersona || {}) };
      const perpsByPersona = { ...(state.perpsByPersona || {}) };
      const payload = {
        personaId: state.personaId,
        cart: state.cart || [],
        cartsByPersona,
        balances: state.balances || {},
        holdingsByPersona: state.holdingsByPersona || {},
        orders: state.orders || [],
        lolByPersona,
        perpsByPersona,
        resetEpochsByPersona: state.resetEpochsByPersona || {},
        lolEarned: getPersonaLol({ lolByPersona, perpsByPersona }, state.personaId),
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
  const ENSEMBLE_CONTRACTS = {
    'pt-ivol': '0x59A72A4b8D632005112f7D2bc0D035E06bE043D9',
    'pt-vol': '0xEb22eC1b402dcc4155B9D8d2E1db2f2d229162CC',
    'pt-bull': '0x2d561B24e754B105bb0DF34A3345AAC1fe805210',
    'pt-bear': '0xE12f47589a272665203ce727854Cf3FEF8A8ED94',
    'pt-ibull': '0xD2778440c4c1934185a2F8CB7E09A9a7A7CC21f0',
    'pt-ibear': '0xb0808Ffd220541568f70eFe9774c795cD0c310Aa',
  };
  function contractFor(coinId, chain) {
    const coin = resolveCoin(coinId);
    if (!coin) return ENSEMBLE_CONTRACTS[coinId] || '';
    if (coin.isPerp) return coin.addr || ENSEMBLE_CONTRACTS[coin.id] || ENSEMBLE_CONTRACTS[coinId] || '';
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
    const canonical = contractFor(h.id, chain);
    const rawC = String(h.contract || '');
    const contract = (!rawC || rawC.startsWith('ensemble:') || rawC.startsWith('demo:')) ? (canonical || rawC) : rawC;
    return { ...h, chain, contract };
  }
  // Pass 38.3 (ChatGPT P0-3): keep each persona's advertised total fixed and carve its spendable
  // cash OUT of that total. Non-cash holdings are scaled so holdings + cash == advertised total,
  // and the cash is stored as a USDC position so every screen sums the same positions.
  const INITIAL_HOLDINGS_CACHE = {};
  function initialPersonaHoldings(p) {
    if (!p || p.id === 'guest') return [];
    if (INITIAL_HOLDINGS_CACHE[p.id]) return INITIAL_HOLDINGS_CACHE[p.id].map((h) => ({ ...h }));
    const raw = (p.holdings || []).map((h) => ({ ...h, usd: roundCents(h.usd) }));
    const total = roundCents(p.totalUsd || 0);
    const cashTarget = typeof p.cashUsd === 'number' ? roundCents(p.cashUsd) : 0;
    const stableSum = roundCents(raw.filter((h) => FUNDING_IDS.has(h.id)).reduce((a, h) => a + h.usd, 0));
    const non = raw.filter((h) => !FUNDING_IDS.has(h.id));
    const nonSum = roundCents(non.reduce((a, h) => a + h.usd, 0));
    const extraCash = roundCents(cashTarget - stableSum);
    let out = raw;
    if (extraCash > 0.004 && nonSum > 0) {
      const targetNon = Math.max(0, roundCents(total - stableSum - extraCash));
      const scale = targetNon / nonSum;
      const scaled = non.map((h) => ({ ...h, usd: roundCents(h.usd * scale) }));
      const drift = roundCents(targetNon - scaled.reduce((a, h) => a + h.usd, 0));
      if (scaled.length && Math.abs(drift) >= 0.005) {
        let big = 0;
        scaled.forEach((h, i) => { if (h.usd > scaled[big].usd) big = i; });
        scaled[big].usd = roundCents(scaled[big].usd + drift);
      }
      const cashChain = (p.chains || []).includes('Base') ? 'Base' : ((p.chains || [])[0] || 'Base');
      out = scaled.concat(raw.filter((h) => FUNDING_IDS.has(h.id))).concat([{ id: 'usd-coin', usd: extraCash, chain: cashChain }]);
    }
    INITIAL_HOLDINGS_CACHE[p.id] = out;
    return out.map((h) => ({ ...h }));
  }
  // Pass 38.7 (Gemini P1): sync static WALLETS[p.walletId] entries with reconciled initialPersonaHoldings.
  Object.values(PERSONAS).forEach((p) => {
    if (p.id !== 'guest' && WALLETS[p.walletId]) {
      WALLETS[p.walletId].holdings = initialPersonaHoldings(p);
    }
  });
  function getPersonaHoldings(state, personaId) {
    const pid = personaId || (state && state.personaId) || 'guest';
    const p = PERSONAS[pid] || PERSONAS.guest;
    if (state && state.holdingsByPersona && Array.isArray(state.holdingsByPersona[pid])) {
      return state.holdingsByPersona[pid].map((h) => normalizeHolding(h, p));
    }
    return initialPersonaHoldings(p).map((h) => normalizeHolding({ id: h.id, usd: h.usd, chain: h.chain }, p));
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
    // Pass 38.3: starting cash lives inside the reconciled starting positions (as USDC), so no extra reserve.
    return 0;
  }

  function getPersonaCash(state, personaId) {
    const pid = personaId || (state && state.personaId) || 'guest';
    const p = PERSONAS[pid] || PERSONAS.guest;
    if (p.id === 'guest') return 0;
    const holdings = getPersonaHoldings(state, pid);
    const stableUsd = holdings.filter((h) => FUNDING_IDS.has(h.id)).reduce((s, h) => s + (Number(h.usd) || 0), 0);
    return roundCents(stableUsd + getPersonaCashReserve(state, pid));
  }

  function getPersonaPerpsState(state, personaId) {
    const pid = personaId || (state && state.personaId) || 'guest';
    if (pid === 'guest') return null;
    const ps = state && state.perpsByPersona && state.perpsByPersona[pid];
    return ps && typeof ps === 'object' ? ps : null;
  }

  function getPersonaPerpsEquity(state, personaId) {
    const ps = getPersonaPerpsState(state, personaId);
    if (!ps) return 0;
    const eq = (Number(ps.margin) || 0) + (Number(ps.reserved) || 0) + (Number(ps.openPnl) || 0) + (Number(ps.transit) || 0);
    return roundCents(Math.max(0, eq));
  }

  function getPersonaTotalPortfolio(state, personaId) {
    const pid = personaId || (state && state.personaId) || 'guest';
    const p = PERSONAS[pid] || PERSONAS.guest;
    if (p.id === 'guest') return 0;
    const holdings = getPersonaHoldings(state, pid);
    // Pass 38.15: one portfolio calculation everywhere = sum of spot positions + cash reserve + Perps equity (margin + reserved + open PnL + transit).
    const holdingsUsd = holdings.reduce((s, h) => s + (Number(h.usd) || 0), 0);
    return roundCents(Math.max(0, holdingsUsd + getPersonaCashReserve(state, pid) + getPersonaPerpsEquity(state, pid)));
  }

  function getPersonaLol(state, personaId) {
    const pid = personaId || (state && state.personaId) || 'guest';
    if (pid === 'guest') return 0;
    const spotLol = (state && state.lolByPersona && state.lolByPersona[pid]) || 0;
    const ps = getPersonaPerpsState(state, pid);
    const perpsLol = Number(ps && ps.lol) || 0;
    return roundCents(spotLol + perpsLol);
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
    const hasVerifiedContract = (ch) => {
      if (coin.id === 'ethereum' && chainKey(ch) === 'Ethereum') return true;
      const list = ADDR_MAP && ADDR_MAP[coin.id];
      if (!Array.isArray(list) || !list.length) return true;
      const idx = cChains.findIndex((c) => chainKey(c) === chainKey(ch));
      return idx >= 0 && Boolean(list[idx]);
    };
    const verifiedChains = cChains.filter(hasVerifiedContract);
    const pool = verifiedChains.length ? verifiedChains : cChains;
    for (const pc of pChains) {
      if (pool.includes(pc)) return pc;
    }
    if (pool.includes(coin.chain)) return coin.chain;
    return pool[0] || coin.chain || 'Ethereum';
  }

  function getPersonaHoldingUsd(personaId, coinId, stateOpt, chainOpt) {
    const st = stateOpt || loadState();
    const list = getPersonaHoldings(st, personaId).filter((x) => x.id === coinId && (!chainOpt || chainKey(x.chain) === chainKey(chainOpt)));
    return roundCents(list.reduce((s, x) => s + (Number(x.usd) || 0), 0));
  }

  function allocateSellLegs(positions, requestedUsd, existingSells) {
    let rem = Math.max(0, roundCents(requestedUsd));
    const legs = [];
    for (const pos of positions) {
      if (rem <= 0.004) break;
      const posChain = chainKey(pos.chain);
      const alreadyQueued = existingSells
        ? roundCents(existingSells.filter((c) => chainKey(c.chain) === posChain).reduce((s, c) => s + (Number(c.usd) || 0), 0))
        : 0;
      const avail = Math.max(0, roundCents((Number(pos.usd) || 0) - alreadyQueued));
      if (avail <= 0.004) continue;
      const take = Math.min(avail, rem);
      if (take > 0.004) {
        legs.push({ chain: posChain, contract: pos.contract, usd: roundCents(take), maxUsd: roundCents(pos.usd) });
        rem = roundCents(rem - take);
      }
    }
    return legs;
  }

  function resolveFundingChainForPersona(persona, holdings) {
    const list = Array.isArray(holdings) ? holdings : [];
    const usdc = list.find((h) => h.id === 'usd-coin' && (Number(h.usd) || 0) > 0.004);
    if (usdc && usdc.chain) return { id: 'usd-coin', chain: chainKey(usdc.chain) };
    const usdt = list.find((h) => h.id === 'tether' && (Number(h.usd) || 0) > 0.004);
    if (usdt && usdt.chain) return { id: 'tether', chain: chainKey(usdt.chain) };
    const pChains = (persona && Array.isArray(persona.chains) && persona.chains.length) ? persona.chains.map(chainKey) : ['Ethereum'];
    const usdcCoin = resolveCoin('usd-coin');
    const usdcChains = (usdcCoin && Array.isArray(usdcCoin.chains) ? usdcCoin.chains : ['Ethereum', 'Base', 'Solana', 'Arbitrum', 'HyperEVM']).map(chainKey);
    const eligible = pChains.find((ch) => usdcChains.includes(ch)) || pChains[0] || 'Ethereum';
    return { id: 'usd-coin', chain: eligible };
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
    // Pass 38.3 (ChatGPT P0-2): Ensemble charges its own 0.30% vault redemption fee on Perp Token sells.
    const redeemFeeRaw = isPerp && side === 'sell' ? usd * (typeof coin.redeemFeeRate === 'number' ? coin.redeemFeeRate : 0.003) : 0;
    const principalCents = Math.round(usd * 100);
    const buyLeavesCents = Math.round((usd + rawFeeUsd + networkBridgeFeeUsd) * 100);
    const sellArrivesCents = Math.round(Math.max(0, usd - rawFeeUsd - networkBridgeFeeUsd - redeemFeeRaw) * 100);
    const networkBridgeCents = Math.round(networkBridgeFeeUsd * 100);
    const redeemFeeCents = Math.round(redeemFeeRaw * 100);
    const totalFeeCents = side === 'sell' ? Math.max(0, principalCents - sellArrivesCents) : Math.max(0, buyLeavesCents - principalCents);
    const allocatedShopFeeCents = side === 'sell'
      ? Math.max(0, totalFeeCents - networkBridgeCents - redeemFeeCents)
      : Math.max(0, totalFeeCents - networkBridgeCents);
    const net = sellArrivesCents / 100;
    const leaves = buyLeavesCents / 100;
    const depositFeeUsd = isPerp && side === 'buy' ? usd * 0.001 : 0;
    return {
      side, isPerp, isMeme, feeRate, rawFeeUsd, feeUsd,
      networkBridgeFeeUsd,
      principalCents, buyLeavesCents, sellArrivesCents, networkBridgeCents, redeemFeeCents,
      totalFeeCents, totalFeeUsd: totalFeeCents / 100,
      allocatedShopFeeCents, allocatedShopFeeUsd: allocatedShopFeeCents / 100,
      depositFeeUsd, redeemFeeUsd: redeemFeeRaw, redeemFeeRounded: redeemFeeCents / 100, extraRouteUsd: networkBridgeFeeUsd,
      buyLeaves: leaves, sellNetBeforeRoute: roundCents(Math.max(0, usd - rawFeeUsd)), sellArrives: net, lol,
      vaultCreditUsd: isPerp ? roundCents(usd * (1 - (coin.depositFeeRate || 0.001))) : roundCents(usd),
    };
  }

  function calcLolForItem(item) { return calcItemEconomics(item).lol; }

  function enforceVaultCap(coin, nextUsd, personaId, stateOpt) {
    if (!coin || !coin.isPerp || !coin.vaultUsd) return { usd: roundCents(nextUsd), capped: false, maxUsd: Infinity, totalVaultMax: Infinity, alreadyHeld: 0 };
    const capPct = (window.WL_FORMULA_V21 && window.WL_FORMULA_V21.ensembleCapPct) || 0.10;
    const tenPctCap = Math.floor((coin.vaultUsd * capPct) / 10) * 10;
    const freeCashCap = typeof coin.freeCashUsd === 'number' ? coin.freeCashUsd : tenPctCap;
    const totalVaultMax = Math.min(tenPctCap, freeCashCap);
    const alreadyHeld = personaId ? getPersonaHoldingUsd(personaId, coin.id, stateOpt) : 0;
    const remainingMax = Math.max(0, roundCents(totalVaultMax - alreadyHeld));
    if (nextUsd > remainingMax) return { usd: remainingMax, capped: true, maxUsd: remainingMax, totalVaultMax, alreadyHeld };
    return { usd: roundCents(nextUsd), capped: false, maxUsd: remainingMax, totalVaultMax, alreadyHeld };
  }

  // A risk prompt belongs to the wallet and the cart that produced the quote.
  function riskSnapshot(st) {
    const id = st.personaId;
    return JSON.stringify([id, st.cart, st.holdingsByPersona[id], st.balances[id]]);
  }
  function expireChangedRisk(st) {
    const modal = document.querySelector('.p34-risk-backdrop');
    if (!modal || modal._wlRiskSnapshot === riskSnapshot(st)) return false;
    closeRiskPrompt(modal);
    showToast('Wallet or cart changed. Review the order again.');
    return true;
  }
  function confirmPerpTokenRisk(coinOrList, onConfirm, initial = loadState()) {
    const list = Array.isArray(coinOrList) ? coinOrList : [coinOrList];
    const titleSyms = list.map((c) => c.sym + ' (' + (c.leverageLabel || 'Perp Token') + ')').join(', ');
    const btnSyms = list.map((c) => c.sym).join(' + ');
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const savedScrollY = window.scrollY;
    const existing = document.querySelector('.p34-risk-backdrop');
    if (existing) closeRiskPrompt(existing);
    const back = document.createElement('dialog');
    back.className = 'p34-risk-backdrop';
    back.setAttribute('aria-labelledby', 'p34-risk-title');
    back.setAttribute('aria-describedby', 'p34-risk-warning p34-risk-details');
    back._wlRiskSnapshot = riskSnapshot(initial);
    back._wlOpener = opener;
    back._wlOpenerMeta = opener ? {
      p29Add: opener.getAttribute('data-p29-add'),
      p29Usd: opener.getAttribute('data-p29-usd'),
      p38Sell: opener.getAttribute('data-p38-pt-sell'),
      act: opener.getAttribute('data-act'),
      a: opener.getAttribute('data-a'),
      text: (opener.textContent || '').trim()
    } : null;
    back._wlScrollY = savedScrollY;
    back.innerHTML =
      '<div class="p34-risk-modal">' +
        '<h3 id="p34-risk-title">Before you add ' + esc(titleSyms) + '</h3>' +
        '<div class="p34-risk-modal__warn" id="p34-risk-warning">Made for days, not weeks. It can go to zero.</div>' +
        '<p id="p34-risk-details">Ensemble Perp Tokens reset leverage on-chain and can lose value fast in choppy markets. 0.25% shop fee each way · 2× LOL on buys, 1× on sells.</p>' +
        '<div class="p34-risk-modal__actions">' +
          '<button type="button" class="p29-btn" data-p34-risk-cancel>Cancel</button>' +
          '<button type="button" class="p29-btn p29-btn--primary" data-p34-risk-ok>I understand · Add ' + esc(btnSyms) + '</button>' +
        '</div>' +
      '</div>';
    const cancel = back.querySelector('[data-p34-risk-cancel]');
    cancel.autofocus = true;
    cancel.addEventListener('click', () => closeRiskPrompt(back));
    back.addEventListener('cancel', (event) => {
      event.preventDefault();
      closeRiskPrompt(back);
    });
    back.addEventListener('close', () => back.remove(), { once: true });
    back.querySelector('[data-p34-risk-ok]').addEventListener('click', () => {
      if (!back.isConnected || !back.open) return;
      const current = loadState();
      if (expireChangedRisk(current)) return;
      const meta = back._wlOpenerMeta;
      const sy = back._wlScrollY;
      closeRiskPrompt(back);
      onConfirm(current);
      const restore = () => {
        try {
          if (typeof sy === 'number' && Math.abs(window.scrollY - sy) > 2) window.scrollTo(0, sy);
          if (!document.activeElement || document.activeElement === document.body || !document.activeElement.isConnected) {
            let target = null;
            if (meta) {
              if (meta.p29Add) target = document.querySelector('[data-p29-add="' + CSS.escape(meta.p29Add) + '"][data-p29-usd="' + CSS.escape(meta.p29Usd || '') + '"]') || document.querySelector('[data-p29-add="' + CSS.escape(meta.p29Add) + '"]');
              else if (meta.p38Sell) target = document.querySelector('[data-p38-pt-sell="' + CSS.escape(meta.p38Sell) + '"]');
              else if (meta.act && meta.a) target = document.querySelector('[data-act="' + CSS.escape(meta.act) + '"][data-a="' + CSS.escape(meta.a) + '"]');
              if (!target && meta.text) target = Array.from(document.querySelectorAll('main button, section button')).find((b) => (b.textContent || '').trim() === meta.text);
            }
            if (!target) target = document.querySelector('main button:not([disabled]), main a[href]');
            if (target && typeof target.focus === 'function') target.focus({ preventScroll: true });
          }
          if (typeof sy === 'number' && Math.abs(window.scrollY - sy) > 2) window.scrollTo(0, sy);
        } catch (_) {}
      };
      restore();
      requestAnimationFrame(restore);
    }, { once: true });
    document.body.appendChild(back);
    back.showModal();
  }

  function closeRiskPrompt(dialog) {
    const op = dialog._wlOpener;
    const sy = dialog._wlScrollY;
    if (dialog.open) dialog.close();
    dialog.remove();
    if (op && op.isConnected && typeof op.focus === 'function') { try { op.focus({ preventScroll: true }); } catch (_) {} }
    if (typeof sy === 'number' && Math.abs(window.scrollY - sy) > 4) { try { window.scrollTo(0, sy); } catch (_) {} }
  }

  function commitAddToCart(coin, usd, side, onDone, wantChain, state = loadState()) {
    if (!isCoinTradable(coin)) { showToast(coin.sym + ': Trading unavailable · Sell check failed.'); return false; }
    const p = PERSONAS[state.personaId] || PERSONAS.guest;
    if (side === 'sell') {
      // Pass 38.5 (ChatGPT P0-3): bind chain-specific sells strictly to that chain's holding;
      // aggregate multi-chain sells split cleanly into separate funded chain legs.
      const chainWant = wantChain ? chainKey(wantChain) : '';
      const allPos = getPersonaHoldings(state, p.id).filter((x) => x.id === coin.id && x.usd > 0.005).sort((a, b) => b.usd - a.usd);
      const positions = chainWant ? allPos.filter((x) => chainKey(x.chain) === chainWant) : allPos;
      const totalHeldUsd = roundCents(positions.reduce((acc, x) => acc + x.usd, 0));
      if (totalHeldUsd <= 0) { showToast('You do not hold ' + coin.sym + (chainWant ? ' on ' + chainWant : '') + ' in this Demo wallet to sell'); return false; }
      const existingSells = state.cart.filter((c) => c.id === coin.id && c.side === 'sell');
      const legs = allocateSellLegs(positions, usd, existingSells);
      if (!legs.length) {
        showToast('Your full ' + coin.sym + (chainWant ? ' (' + chainWant + ')' : '') + ' balance is already queued to sell');
        return false;
      }
      const destFund = resolveFundingChainForPersona(p, getPersonaHoldings(state, p.id));
      const destId = destFund.id || 'usd-coin';
      const destSymbol = destId === 'tether' ? 'USDT' : 'USDC';
      const destChain = chainKey(destFund.chain || 'Base');
      let totalSellUsd = 0;
      let totalArrives = 0;
      let totalLol = 0;
      for (const leg of legs) {
        const existingSell = state.cart.find((c) => !c.swapGroup && c.id === coin.id && c.side === 'sell' && chainKey(c.chain) === leg.chain);
        const nextSell = Math.min(leg.maxUsd, roundCents((existingSell ? existingSell.usd : 0) + leg.usd));
        if (existingSell) { existingSell.usd = nextSell; existingSell.chain = leg.chain; existingSell.contract = leg.contract; existingSell.destId = destId; existingSell.destSymbol = destSymbol; existingSell.destChain = destChain; }
        else state.cart.push({ id: coin.id, sym: coin.sym, name: coin.name, chain: leg.chain, contract: leg.contract, destId, destSymbol, destChain, logo: coin.logo, isPerp: !!coin.isPerp, sector: coin.sector || 'defi', side: 'sell', usd: nextSell });
        const econ = calcItemEconomics({ id: coin.id, usd: nextSell, isPerp: !!coin.isPerp, sector: coin.sector, side: 'sell', chain: leg.chain });
        totalSellUsd = roundCents(totalSellUsd + nextSell);
        totalArrives = roundCents(totalArrives + econ.sellArrives);
        totalLol = roundCents(totalLol + econ.lol);
      }
      saveState(state);
      syncAll();
      const legNote = legs.length > 1 ? (' across ' + legs.map((l) => l.chain).join(' + ')) : '';
      showToast('Queued Sell ' + coin.sym + legNote + ' ($' + totalSellUsd.toLocaleString() + ' → $' + totalArrives.toFixed(2) + ' net) · +' + totalLol.toFixed(2).replace(/\.00$/, '') + ' LOL');
      if (typeof onDone === 'function') onDone(true);
      return true;
    }
    const buyChain = chainKey(resolveChainForPersona(coin, p, wantChain || ''));
    const buyContract = contractFor(coin.id, buyChain);
    const existing = state.cart.find((c) => !c.swapGroup && c.id === coin.id && (c.side || 'buy') === 'buy' && chainKey(c.chain) === buyChain);
    const otherChainsUsd = roundCents(state.cart.filter((c) => c !== existing && c.id === coin.id && (c.side || 'buy') === 'buy').reduce((acc, c) => acc + (Number(c.usd) || 0), 0));
    const targetTotalUsd = roundCents(otherChainsUsd + (existing ? existing.usd : 0) + usd);
    const capRes = enforceVaultCap(coin, targetTotalUsd, p.id, state);
    const rowUsd = roundCents(Math.max(0, capRes.usd - otherChainsUsd));
    const prevUsd = existing ? roundCents(existing.usd) : 0;
    const deltaUsd = roundCents(rowUsd - prevUsd);
    if (deltaUsd <= 0.004 || (coin.isPerp && (rowUsd < 10 || (prevUsd === 0 && deltaUsd < 10)))) {
      showToast(coin.sym + (capRes.maxUsd < 10 ? ' vault cap reached (less than $10 remaining of $' + capRes.totalVaultMax.toLocaleString() + ' cap)' : ' requires at least $10'));
      if (typeof onDone === 'function') onDone(false);
      return false;
    }
    if (existing) { existing.usd = rowUsd; existing.chain = buyChain; existing.contract = buyContract; }
    else { state.cart.push({ id: coin.id, sym: coin.sym, name: coin.name, chain: buyChain, contract: buyContract, logo: coin.logo, isPerp: !!coin.isPerp, sector: coin.sector || 'defi', side: 'buy', usd: rowUsd }); }
    saveState(state);
    syncAll();
    const rewardAt = (usd) => calcLolForItem({ id: coin.id, usd, isPerp: !!coin.isPerp,
      sector: coin.sector, side: 'buy', chain: buyChain });
    const extraLol = roundCents(rewardAt(rowUsd) - rewardAt(prevUsd));
    const capNote = capRes.capped ? ' (capped at $' + capRes.maxUsd.toLocaleString() + ' max)' : '';
    showToast('Added ' + coin.sym + ' ($' + deltaUsd.toLocaleString('en-US', { maximumFractionDigits: 2 }) + ')' +
      capNote + ' · +' + extraLol.toFixed(2).replace(/\.00$/, '') + ' LOL');
    if (typeof onDone === 'function') onDone(true);
    return true;
  }

  function addToCart(coinId, usd = 25, side = 'buy', skipRiskCheck = false, onDone = null, chain = '') {
    const coin = resolveCoin(coinId);
    if (!coin) { showToast('Coin not found in catalog: ' + coinId); return; }
    if (!isCoinTradable(coin)) { showToast(coin.sym + ': Trading unavailable · Sell check failed.'); return; }
    const cleanUsd = Math.max(1, roundCents(usd));
    if (coin.isPerp && side === 'buy' && !skipRiskCheck) {
      confirmPerpTokenRisk(coin, (current) => commitAddToCart(coin, cleanUsd, 'buy', onDone, chain, current));
      return;
    }
    commitAddToCart(coin, cleanUsd, side, onDone, chain);
  }

  function addPackToCart(coinIds, usdEach, onSuccess) {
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
      const legChain = chainKey(resolveChainForPersona(coin, p, legSpec.chain));
      const existing = state.cart.find((c) => !c.swapGroup && c.id === coin.id && (c.side || 'buy') === 'buy' && chainKey(c.chain) === legChain);
      const existingUsd = existing ? existing.usd : 0;
      const otherChainsUsd = roundCents(state.cart.filter((c) => c !== existing && c.id === coin.id && (c.side || 'buy') === 'buy').reduce((acc, c) => acc + (Number(c.usd) || 0), 0));
      const capRes = enforceVaultCap(coin, otherChainsUsd + existingUsd + legSpec.usd, p.id, state);
      const nextRowUsd = roundCents(Math.max(0, capRes.usd - otherChainsUsd));
      const addableUsd = roundCents(nextRowUsd - existingUsd);
      if (addableUsd <= 0) { skipped.push(coin.sym + ' (vault cap reached)'); return; }
      // Pass 38.3 (ChatGPT P0-6): never silently shrink a pack leg to fit the vault cap.
      if (capRes.capped && addableUsd + 0.001 < legSpec.usd) {
        skipped.push(coin.sym + ' ($' + legSpec.usd.toFixed(2) + ' requested, only $' + Math.max(0, addableUsd).toFixed(2) + ' room left under the 10% vault cap)');
        return;
      }
      validLegs.push({ coin, nextUsd: nextRowUsd, addedUsd: addableUsd, chain: legChain, contract: contractFor(coin.id, legChain) });
    });
    if (!validLegs.length) { showToast('Pack not added: ' + (skipped.join(', ') || 'no eligible legs')); return false; }
    if (skipped.length || validLegs.length < normalizedLegs.length) {
      // Pass 37: packs never partially buy. Nothing is committed unless every leg fits.
      showToast('Pack not added — every coin must fit: ' + (skipped.join(', ') || 'a leg is unavailable') + '. Nothing was added to your cart.');
      return false;
    }
    const totalAdded = roundCents(validLegs.reduce((acc, l) => acc + l.addedUsd, 0));
    const packAllIn = roundCents(validLegs.reduce((acc, l) => acc + calcItemEconomics({ id: l.coin.id, usd: l.addedUsd, isPerp: !!l.coin.isPerp, sector: l.coin.sector, side: 'buy', chain: l.chain }).buyLeaves, 0));
    const availCash = getPersonaCash(state, p.id);
    if (p.id !== 'guest' && packAllIn > availCash + 0.001) {
      showToast('Pack not added: Not enough balance ($' + availCash.toFixed(2) + ' available). This pack needs $' + packAllIn.toFixed(2) + ' with fees. Nothing was added.');
      return false;
    }
    const commitPack = (st = loadState()) => {
      validLegs.forEach((leg) => {
        const legChain = chainKey(leg.chain);
        const legContract = contractFor(leg.coin.id, legChain);
        const existing = st.cart.find((c) => !c.swapGroup && c.id === leg.coin.id && (c.side || 'buy') === 'buy' && chainKey(c.chain) === legChain);
        if (existing) { existing.usd = leg.nextUsd; existing.chain = legChain; existing.contract = legContract; }
        else st.cart.push({ id: leg.coin.id, sym: leg.coin.sym, name: leg.coin.name, chain: legChain, contract: legContract, logo: leg.coin.logo, isPerp: !!leg.coin.isPerp, sector: leg.coin.sector || 'defi', side: 'buy', usd: leg.nextUsd });
      });
      saveState(st);
      syncAll();
      const skipNote = skipped.length ? ' (skipped: ' + skipped.join(', ') + ')' : '';
      showToast('Added ' + validLegs.length + '-coin pack ($' + totalAdded.toFixed(2).replace(/\.00$/, '') + ')' + skipNote);
      if (typeof onSuccess === 'function') onSuccess();
    };
    const perpLegs = validLegs.filter((l) => l.coin.isPerp).map((l) => l.coin);
    if (perpLegs.length) confirmPerpTokenRisk(perpLegs, commitPack, state);
    else commitPack();
    return true;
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
        const itemChain = chainKey(item.chain || resolveChainForPersona(coin, PERSONAS[nextId]));
        const resolvedContract = contractFor(coin.id, itemChain);
        const itemContract = (resolvedContract && !resolvedContract.startsWith('demo:')) ? resolvedContract : (item.contract || resolvedContract);
        const existing = nextCart.find((c) => c.id === coin.id && (c.side || 'buy') === side && chainKey(c.chain) === itemChain);
        const otherChainsUsd = side === 'buy'
          ? roundCents(nextCart.filter((c) => c.id === coin.id && (c.side || 'buy') === 'buy' && chainKey(c.chain) !== itemChain).reduce((acc, c) => acc + (Number(c.usd) || 0), 0))
          : 0;
        const capRes = side === 'buy' ? enforceVaultCap(coin, otherChainsUsd + (existing ? existing.usd : 0) + item.usd, nextId, state) : { usd: (existing ? existing.usd : 0) + item.usd };
        const rowUsd = side === 'buy' ? roundCents(Math.max(0, capRes.usd - otherChainsUsd)) : capRes.usd;
        if (rowUsd <= 0) continue;
        if (existing) { existing.usd = rowUsd; existing.chain = itemChain; existing.contract = itemContract; }
        else nextCart.push({ ...item, chain: itemChain, contract: itemContract, usd: rowUsd, side });
        migrated++;
      }
      cartsByPersona.guest = [];
    }
    if (nextId !== prevId) {
      p383HeroUserScrolled = false;
      document.querySelectorAll('section.p-picks').forEach((hero) => { hero.scrollLeft = 0; });
    }
    state.personaId = nextId;
    cartsByPersona[nextId] = nextCart;
    state.cartsByPersona = cartsByPersona;
    state.cart = nextCart;
    saveState(state);
    try { if (typeof window.__wlSyncCanonicalToHomeWallet === 'function') window.__wlSyncCanonicalToHomeWallet(true); } catch (_) {}
    syncAll();
    const p = PERSONAS[nextId];
    if (nextId === 'guest') showToast('Disconnected Demo wallet · Guest view');
    else {
      const name = p.shortName.split('·')[0].trim();
      const equity = compactUsd(getPersonaTotalPortfolio(state, nextId));
      showToast(name + ' · ' + equity + ' · Home updated' +
        (migrated ? ' (' + migrated + ' guest cart item' + (migrated === 1 ? '' : 's') + ' kept)' : ''));
    }
  }

  let toastEl = null;
  let toastTimer = null;
  function showToast(msg) {
    const desk = document.querySelector('wl-terminal#terminal');
    if (desk?.shadowRoot?.getElementById('message') && typeof desk.notify === 'function') {
      clearTimeout(toastTimer);
      toastEl?.classList.remove('is-show');
      desk.notify(msg);
      return;
    }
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
  window.__wlOpenWalletPicker = () => openPersonaModal();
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
    const optionHtml = (p) => {
      const sel = state.personaId === p.id;
      const liveH = p.id === 'guest' ? [] : getPersonaHoldings(state, p.id);
      const liveTot = p.id === 'guest' ? 0 : getPersonaTotalPortfolio(state, p.id);
      const liveCash = p.id === 'guest' ? 0 : getPersonaCash(state, p.id);
      const ps = p.id === 'guest' ? null : getPersonaPerpsState(state, p.id);
      const pPos = (ps && ps.book && Array.isArray(ps.book.positions)) ? ps.book.positions : [];
      const pOrd = (ps && ps.book && Array.isArray(ps.book.orders)) ? ps.book.orders : [];
      const pReserved = roundCents(Number(ps && ps.reserved) || 0);
      const fmtPickAmt = (v) => v >= 1000000
        ? (v / 1000000).toFixed(2).replace(/\.?0+$/, '') + 'M'
        : v >= 1000
          ? (v / 1000).toFixed(1) + 'k'
          : (Math.abs(v - Math.round(v)) >= 0.005 ? v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : v.toLocaleString('en-US'));
      const fmtPickTot = (v) => Math.abs(v - Math.round(v)) >= 0.005
        ? v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
        : v.toLocaleString('en-US');
      const summaryParts = liveH.slice(0, 4).map((h) => (COINS[h.id]?.sym || h.id) + ' $' + fmtPickAmt(h.usd));
      pPos.slice(0, 3).forEach((pos) => {
        summaryParts.push(pos.market + ' Perp ' + (pos.side === -1 ? 'Short ' : 'Long ') + (pos.lev || 1) + '× $' + fmtPickAmt(Number(pos.margin) || 0));
      });
      if (pOrd.length && pReserved > 0.004) {
        summaryParts.push('$' + fmtPickAmt(pReserved) + ' reserved (' + pOrd.length + ' open order' + (pOrd.length === 1 ? '' : 's') + ')');
      }
      const holdTxt = p.id === 'guest'
        ? 'Browse without connecting a wallet.'
        : (summaryParts.length
            ? (summaryParts.join(' · ') + ((pPos.length || pOrd.length) ? (' · Cash $' + fmtPickAmt(liveCash)) : ''))
            : (liveTot > 0.004
                ? ('Equity $' + fmtPickAmt(liveTot) + ' · Cash $' + fmtPickAmt(liveCash))
                : 'Connected · $0.00 balance · 0 holdings'));
      const pill = p.id === 'guest' ? '' : ' <span class="p29-pill">$' + fmtPickTot(liveTot) + '</span>';
      return '<button type="button" class="p29-persona-opt' + (sel ? ' is-selected' : '') + '" data-p29-pick-persona="' + p.id + '">' +
        '<div>' +
          '<div class="p29-persona-opt__title">' + esc(p.name) +
            pill +
            (p.chains.length ? ' <span class="p29-pill p29-pill--violet">' + p.chains.length + (p.chains.length === 1 ? ' chain' : ' chains') + '</span>' : '') +
          '</div>' +
          '<div class="p29-persona-opt__sub">' + esc(holdTxt) + '</div>' +
        '</div>' +
        '<span class="p29-btn ' + (sel ? 'p29-btn--primary' : '') + ' p29-btn--sm">' + (sel ? 'Active' : (p.id === 'guest' ? 'Disconnect' : 'Connect')) + '</span>' +
      '</button>';
    };
    // Pass 38.3 (Item 29): demo wallets grouped by size, with different trader types inside each size.
    const TIERS = [
      { key: 'empty', label: 'Empty · $0 connected', ids: ['empty_spot', 'empty_perps'] },
      { key: 'small', label: 'Small · $250–$1K', ids: ['newcomer', 'small_meme'] },
      { key: 'medium', label: 'Medium · $14K–$31K', ids: ['sol_degen', 'dry_powder_stables', 'active_multi_chain', 'perps_trader'] },
      { key: 'large', label: 'Large · $86K+', ids: ['blue_chip', 'defi_whale', 'w-smart-1'] },
    ];
    const tiered = new Set(TIERS.flatMap((t) => t.ids));
    const optionsHtml = '<div class="p383-tier" data-p383-tier="guest">' + optionHtml(PERSONAS.guest) + '</div>' +
      TIERS.map((t) => '<div class="p383-tier" data-p383-tier="' + t.key + '"><div class="p383-tier__label" style="font:800 12px/1.2 Figtree,system-ui,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#6b6679;margin:10px 2px 6px;">' + esc(t.label) + '</div>' +
        t.ids.filter((id) => PERSONAS[id]).map((id) => optionHtml(PERSONAS[id])).join('') + '</div>').join('') +
      Object.values(PERSONAS).filter((p) => p.id !== 'guest' && !tiered.has(p.id)).map(optionHtml).join('');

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
    if (p > 0 && p < 0.0001) {
      const fixed = Number(p).toFixed(12).replace(/0+$/, '');
      return '$' + fixed;
    }
    if (p >= 1000) return '$' + p.toLocaleString(undefined, { maximumFractionDigits: 2 });
    if (p >= 1) return '$' + p.toFixed(2);
    if (p >= 0.01) return '$' + p.toFixed(4);
    return '$' + p.toFixed(6);
  }

  // --- Sync Header Wallet & Cart Badge across ALL pages ---
  function cartNavigation(st) {
    let pay = 0, receive = 0, rebate = 0, hasSell = false;
    for (const leg of st.cart) {
      const q = calcItemEconomics(leg);
      if (q.side === 'sell') { hasSell = true; receive += q.sellArrivesCents; }
      else pay += q.buyLeavesCents;
      rebate += q.lol;
    }
    const count = st.cart.length;
    const dollars = cents => '$' + (cents / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const amounts = [];
    if (pay) amounts.push('you pay ' + dollars(pay));
    if (hasSell) amounts.push('you receive ' + dollars(receive));
    const label = count ? 'Cart, ' + count + (count === 1 ? ' item, ' : ' items, ') +
      amounts.join(', ') : 'Cart, empty';
    // A sale is a credit. Never add its face value to a purchase.
    const display = !hasSell && pay && dollars(pay).length <= 9 ? dollars(pay) : 'Cart';
    const badge = count ? '<span class="p29-cart-badge">' + count + '</span>' : '';
    const mobileBadge = count ? '<span class="p29-cart-badge" style="position:absolute;left:52%;top:-1px;margin:0">' + count + '</span>' : '';
    return {
      count, label, display, lol: roundCents(rebate),
      desktop: badge + '<span class="w-cartbtn__w">' + display + '</span>',
      phone: mobileBadge + '<span>' + display + '</span>',
    };
  }
  window.__wlCartNav = () => cartNavigation(loadState());
  window.__wlSyncHeader = function () { try { syncHeader(loadState()); } catch (_) {} };
  function syncHeader(state) {
    const p = PERSONAS[state.personaId] || PERSONAS.guest;
    const phone = isPhone();
    const totalEquity = getPersonaTotalPortfolio(state, p.id);
    const shortNameOnly = p.id === 'guest' ? 'Connect' : p.shortName.split('·')[0].trim();
    const shortPersona = p.id === 'guest' ? 'Connect wallet' : (shortNameOnly + ' · ' + compactUsd(totalEquity));

    const walletAria = p.id === 'guest' ? 'Connect wallet' : shortPersona;
    document.querySelectorAll('.w-walletbtn, [data-p29-wallet-btn]').forEach((wbtn) => {
      wbtn.setAttribute('data-act', 'wal.open');
      wbtn.setAttribute('data-p29-open-personas', '1');
      wbtn.setAttribute('aria-label', walletAria);
      const b = wbtn.querySelector('b');
      if (b) b.textContent = shortPersona;
      else wbtn.textContent = shortPersona;
    });

    document.querySelectorAll('.p34-perps-header__pill--solid').forEach((btn) => {
      btn.textContent = shortPersona;
      btn.setAttribute('aria-label', walletAria);
    });

    document.querySelectorAll('[aria-label*="Your coins, worth"]').forEach((el) => {
      el.setAttribute('aria-label', walletAria);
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

    const nav = cartNavigation(state);
    const count = nav.count;
    document.querySelectorAll('.w-cartbtn, [data-p29-cart-link], .w-tabs a[href*="cart"], .p34-phone-nav a[href*="cart"]').forEach((link) => {
      link.setAttribute('aria-label', nav.label);
      const head = link.classList.contains('w-cartbtn');
      const tab = !!link.closest('.w-tabs');
      if (head || tab) {
        const markup = tab ? nav.phone : nav.desktop;
        // Preserve the existing icon, link, focus, listeners and routing.
        const previous = link.querySelectorAll(':scope > b, :scope > span, :scope > em, :scope > small');
        if (link._cartMarkup !== markup || !link._cartLabel?.isConnected ||
            link._cartLabel.textContent !== nav.display ||
            previous.length !== (count ? 2 : 1) ||
            (count && previous[0]?.textContent !== String(count))) {
          previous.forEach(node => node.remove());
          link.insertAdjacentHTML('beforeend', markup);
          link._cartMarkup = markup;
          link._cartLabel = link.lastElementChild;
        }
        return;
      }
      link.querySelectorAll('.cart-count, .w-cartbtn__n, .p34-perps-header__badge').forEach(node => node.remove());
      let badge = link.querySelector('.p29-cart-badge');
      if (!count) { badge?.remove(); return; }
      if (!badge) {
        badge = document.createElement('span');
        badge.className = 'p29-cart-badge';
        link.appendChild(badge);
      }
      if (badge.textContent !== String(count)) badge.textContent = String(count);
    });
    const cartLol = nav.lol;
    const lolStr = cartLol.toFixed(2).replace(/\.?0+$/, '');
    document.querySelectorAll('.w-lolchip').forEach((chip) => {
      let bEl = chip.querySelector('b');
      let spEl = chip.querySelector('span:last-of-type');
      if (cartLol > 0.004) {
        chip.classList.add('is-on');
        chip.classList.toggle('is-long', cartLol >= 1000);
        if (!bEl) {
          bEl = document.createElement('b');
          if (spEl) chip.insertBefore(bEl, spEl);
          else chip.appendChild(bEl);
        }
        bEl.textContent = '+' + lolStr;
        if (spEl) spEl.textContent = 'LOL in this cart';
        chip.setAttribute('aria-label', '+' + lolStr + ' LOL in this cart. How LOL works');
      } else {
        chip.classList.remove('is-on', 'is-long');
        if (bEl) bEl.remove();
        if (spEl) spEl.textContent = 'Earn LOL';
        chip.setAttribute('aria-label', 'Earn LOL with every fee. How LOL works');
      }
    });
    if (count === 0) {
      document.querySelectorAll('[aria-label*="$101.28"], [aria-label*="+31.25 LOL"], [aria-label^="Cart: "]').forEach((el) => {
        if (el.matches('.w-lolchip')) el.setAttribute('aria-label', 'Earn LOL with every fee. How LOL works');
        else el.setAttribute('aria-label', 'Cart, empty');
      });
    }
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
      // rules.json minVol24hUsd is the 24h volume floor (engine uses token.vol24hUsd), not DEX-only volume.
      const vol24h = sig && sig[1] != null ? Number(sig[1]) : (Number(c.vol24hUsd) || parseNum(c.vol24h));
      const pool = Number(c.poolUsd) || parseNum(c.pool);
      const holders = sig && sig[2] != null ? Number(sig[2]) : 0;
      const buys = sig && sig[3] != null ? Number(sig[3]) : 0;
      const sells = sig && sig[4] != null ? Number(sig[4]) : 0;
      const smart = sig && sig[5] != null ? Number(sig[5]) : 0;
      // Token-specific pace proxy: 24h DEX trades relative to holder base, clamped like v2.1 pace.
      const pace = Math.min(6, Math.max(0.25, holders > 0 ? ((buys + sells) / Math.max(1, holders)) * 40 : 1));
      return { c, dexVol, vol24h, pool, holders: Math.min(50, Math.max(-5, Math.log10(Math.max(1, holders)) * 6)), pace, smart, buys, sells };
    };
    // Pass 38.3 (ChatGPT P1-10): read weights and floors straight from rules.json.
    const rulesCfg = window.WL_RULES || null;
    const TIER_FOR_SHELF = { market_hero: 'hero', blue_chips: 'blue_chip', popular: 'popular', memes: 'meme', defi: 'defi', ai: 'ai', volume_spike: 'meme' };
    const floorForShelf = (shelfKey) => {
      const floors = rulesCfg && rulesCfg.qualityGates && rulesCfg.qualityGates.floors;
      const tier = TIER_FOR_SHELF[shelfKey] || 'popular';
      const f = floors && (floors[tier] || floors.defi);
      return f ? { minPoolUsd: Number(f.minPoolUsd) || 0, minVol24hUsd: Number(f.minVol24hUsd) || 0 } : { minPoolUsd: tier === 'hero' ? 2000000 : 0, minVol24hUsd: 0 };
    };
    const passesShelfFloor = (cid, shelfKey) => {
      const m = metricsOf(cid);
      const f = floorForShelf(shelfKey);
      return m.pool >= f.minPoolUsd && m.vol24h >= f.minVol24hUsd;
    };
    const scoreShelf = (ids, shelfKey) => {
      const cfgW = rulesCfg && rulesCfg.shelfWeights && rulesCfg.shelfWeights[shelfKey];
      const w = cfgW && typeof cfgW.wV === 'number' ? cfgW : (WEIGHTS[shelfKey] || WEIGHTS.popular);
      // Filter BEFORE scoring: coins under the configured floor are not scored for this shelf.
      const passIdx = ids.map((cid, i) => (passesShelfFloor(cid, shelfKey) ? i : -1)).filter((i) => i >= 0);
      const keep = new Set(passIdx);
      const ms = ids.map(metricsOf);
      const logV = ms.map((m) => Math.log10(Math.max(1, m.dexVol)));
      const logP = ms.map((m) => Math.log10(Math.max(1, m.pool)));
      const paces = ms.map((m) => m.pace);
      const holds = ms.map((m) => m.holders);
      const smarts = ms.map((m) => Math.min(25000000, Math.max(-5000000, m.smart)));
      const norm = (arr, i) => { const mn = Math.min(...arr), mx = Math.max(...arr); return mx === mn ? 0.5 : (arr[i] - mn) / (mx - mn); };
      const sub = (arr) => passIdx.map((i) => arr[i]);
      const sLogV = sub(logV), sLogP = sub(logP), sPaces = sub(paces), sHolds = sub(holds), sSmarts = sub(smarts);
      const pos = new Map(passIdx.map((i, j) => [i, j]));
      return ids.map((cid, i) => {
        const c = ms[i].c;
        if (!keep.has(i)) return { cid, score: -1e9, floorFail: true };
        const j = pos.get(i);
        const mv = Number(c.move24h) || 0;
        const moveScore = Math.min(1, Math.max(0, (mv + 30) / 130));
        const chainMatch = (p.id !== 'guest' && Array.isArray(p.chains))
          ? ((Array.isArray(c.chains) ? c.chains : [c.chain]).some((ch) => p.chains.includes(ch)) ? 1.08 : 1.0)
          : 1.0;
        const score = (w.wV * norm(sLogV, j) + w.wP * norm(sPaces, j) + w.wL * norm(sLogP, j) + w.wM * moveScore + w.wH * norm(sHolds, j) + w.wS * norm(sSmarts, j)) * chainMatch;
        const eligible = isCoinTradable(c);
        return { cid, score: eligible ? score : -1e9, floorFail: false };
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
      tiles.forEach((el, idx) => {
        if (scores[idx].floorFail) { el.hidden = true; el.setAttribute('data-p383-floor-fail', '1'); }
        else if (el.getAttribute('data-p383-floor-fail')) { el.hidden = false; el.removeAttribute('data-p383-floor-fail'); }
      });
      row.setAttribute('data-p383-floor', String(floorForShelf(shelfKeyFor(rk)).minPoolUsd));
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
        heroTiles.forEach((el, idx) => {
          if (scores[idx].floorFail) { el.hidden = true; el.setAttribute('data-p383-floor-fail', '1'); }
          else if (el.getAttribute('data-p383-floor-fail')) { el.hidden = false; el.removeAttribute('data-p383-floor-fail'); }
        });
        heroSec.setAttribute('data-p383-floor', String(floorForShelf('market_hero').minPoolUsd));
        heroSec.setAttribute('data-p383-weights', rulesCfg && rulesCfg.shelfWeights && rulesCfg.shelfWeights.market_hero ? 'rules.json' : 'fallback');
        const scored = heroTiles.map((el, idx) => ({ el, idx, score: scores[idx].score }));
        // Item 32: connected wallets rank the hero by their own holdings, chains, and interests.
        if (p.id !== 'guest') {
          const held = getPersonaHoldings(loadState(), p.id);
          const total = held.reduce((sum, h) => sum + Math.max(0, Number(h.usd) || 0), 0);
          const underlying = { 'pt-ivol': 'bitcoin', 'pt-vol': 'bitcoin', 'pt-bull': 'bitcoin', 'pt-bear': 'bitcoin', 'pt-ibull': 'bitcoin', 'pt-ibear': 'bitcoin' };
          scored.forEach((x) => {
            if (x.score <= -1e8) return;
            const id = x.el.dataset.coin;
            const c = resolveCoin(id) || {};
            let own = 0, related = 0;
            held.forEach((h) => {
              if (h.id === id) own += Math.max(0, Number(h.usd) || 0);
              else if (underlying[h.id] === id) related += Math.max(0, Number(h.usd) || 0);
            });
            let affinity = total > 0 ? 1.5 * own / total + 0.5 * related / total : 0;
            const interests = p.unowned || [];
            const interest = interests.indexOf(id);
            if (interest >= 0) affinity += 0.45 - Math.min(interest, 4) * 0.05;
            const chains = Array.isArray(p.chains) ? p.chains : [];
            if (chains.length) {
              if (c.chain === chains[0] && id !== 'bitcoin') affinity += 0.25;
              else if (id === 'solana' && chains.includes('Solana')) affinity += 0.15;
            }
            if (c.aisle === 'defi' && (p.rowOrder || []).slice(0, 2).includes('home:whale')) affinity += 0.15;
            if (p.id === 'newcomer' || p.id === 'empty_spot') {
              if (id === 'bitcoin') affinity += 0.3;
              if (id === 'ethereum') affinity += 0.2;
            }
            x.score += affinity;
          });
        }
        scored.sort((a, b) => (b.score - a.score) || (a.idx - b.idx));
        if (!loadState().personaId || loadState().personaId === 'guest') {
          const rank = (x) => { const i = P383_FIXED_HERO.indexOf(x.el.dataset.coin); return i < 0 ? 99 : i; };
          scored.sort((a, b) => rank(a) - rank(b));
        }
        const previousLeft = container.scrollLeft;
        if (scored.some((x, i) => x.el !== heroTiles[i])) scored.forEach((x) => container.appendChild(x.el));
        container.scrollLeft = isPhone() && !p383HeroUserScrolled ? 0 : previousLeft;
        heroSec.setAttribute('data-formula-v21', '2.1');
        heroSec.setAttribute('data-p37-hero-ranked', scored.map((x) => x.el.dataset.coin).join(','));
        heroSec.setAttribute('data-p383-hero-persona', p.id);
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
    if (n >= 1000000) {
      const m = n / 1000000;
      return '$' + (Math.round(m * 10) / 10).toString().replace(/\.0$/, '') + 'M';
    }
    if (n >= 1000) {
      const k = n / 1000;
      return '$' + (k >= 100 ? Math.round(k) : (Math.round(k * 10) / 10).toString().replace(/\.0$/, '')) + 'k';
    }
    // Pass 38.2: show cents ($249.80, not $249.8).
    return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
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

    const anyOwnedCents = liveHoldings.some((h) => Math.abs(h.usd - Math.round(h.usd)) >= 0.005);
    const fmtOwnedUsd = (v) => v.toLocaleString('en-US', anyOwnedCents ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : { maximumFractionDigits: 0 });
    const ownedHtml = liveHoldings.map((h) => {
      const c = resolveCoin(h.id);
      if (!c) return '';
      const dest = c.isPerp ? perpDest(h.id) : '../coin/' + vf + '?coin=' + encodeURIComponent(h.id);
      return '<a class="p29-owned-chip" href="' + dest + '">' +
        esc(c.sym) + ' · $' + fmtOwnedUsd(h.usd) +
      '</a>';
    }).join('');

    const effPackCoins = dynamicPackCoins.length ? dynamicPackCoins : (p.pack ? p.pack.coins : []);
    const packTotal = p.pack ? effPackCoins.length * p.pack.usdEach : 75;
    const packCoins = p.pack ? effPackCoins.map((id) => resolveCoin(id)?.sym || id).join(' + ') : '';
    const packReplaced = !!(p.pack && effPackCoins.join(',') !== p.pack.coins.join(','));
    // Pass 38.9 (ChatGPT P2-2): derive pack execution networks dynamically via resolveChainForPersona (same as checkout).
    const packChainsList = (() => {
      if (!p.pack) return [];
      const seen = [];
      effPackCoins.forEach((id) => {
        const c = resolveCoin(id);
        const ch = c ? resolveChainForPersona(c, p) : 'Ethereum';
        if (ch && !seen.includes(ch)) seen.push(ch);
      });
      return seen;
    })();
    const packChainsPhrase = packChainsList.length <= 1
      ? (packChainsList[0] || 'Ethereum')
      : packChainsList.length === 2
        ? (packChainsList[0] + ' & ' + packChainsList[1])
        : (packChainsList.slice(0, -1).join(', ') + ' & ' + packChainsList[packChainsList.length - 1]);
    // Pass 38.10 (ChatGPT P2-3): resolve dynamic network labels for EVERY pack title and subtitle across Desktop and Phone.
    const packMultiOrChainTitle = packChainsList.length <= 1
      ? (packChainsList[0] || 'Ethereum')
      : 'Multi-Chain';
    const packPrepChains = packChainsList.length <= 1
      ? ('on ' + (packChainsList[0] || 'Ethereum'))
      : ('across ' + packChainsPhrase);
    const packTitle = p.pack
      ? String(p.pack.title || '')
          .replace(/\{chainsTitle\}/g, packMultiOrChainTitle)
          .replace(/\{chains\}/g, packChainsPhrase)
      : '';
    const packSubtitle = p.pack ? (packReplaced
      ? ('Updated for this wallet: ' + effPackCoins.map((id) => { const c = resolveCoin(id); return (c ? c.sym : id) + ' on ' + resolveChainForPersona(c, p); }).join(', ') + '. Every coin passed the sell check and clears the $5M volume floor.')
      : (p.pack.subtitle
          ? p.pack.subtitle
              .replace(/\{prepChains\}/g, packPrepChains)
              .replace(/\{chains\}/g, packChainsPhrase)
          : (packCoins + ' ' + packPrepChains + ' in one checkout.'))) : '';
    const perpCoin = p.perpPitch ? resolveCoin(p.perpPitch.coinId) : null;
    const dynamicPerpPitchBody = (() => {
      if (!p.perpPitch || !perpCoin) return p.perpPitch ? p.perpPitch.body : '';
      if (!perpCoin.isPerp) return p.perpPitch.body;
      const cap = enforceVaultCap(perpCoin, 0, p.id, loadState());
      if (cap.alreadyHeld > 0 && Number.isFinite(cap.totalVaultMax)) {
        const fmt2 = (v) => v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        return 'You hold $' + fmt2(cap.alreadyHeld) + ' in ' + perpCoin.sym + ' (10% vault cap $' + cap.totalVaultMax.toLocaleString('en-US') + ' — $' + fmt2(cap.maxUsd) + ' room left). 0.25% shop fee · 2× LOL on buys, 1× on sells.';
      }
      return p.perpPitch.body;
    })();
    const topupTarget = liveHoldings.find((h) => !FUNDING_IDS.has(h.id)) || { id: dynamicUnowned[0] || 'bitcoin' };
    const topupCoin = resolveCoin(topupTarget.id);

    const phone = isPhone();
    bar.classList.toggle('p29-bar--phone', phone);
    if (phone) {
      renderPhonePersonalizationBar(bar, p, { vf, unownedHtml, ownedHtml, packTotal, packCoins, effPackCoins, perpCoin, perpDest, packTitle, packSubtitle, dynamicPerpPitchBody });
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
            '<div class="p29-owned-strip" data-p387-you-hold="live"><span>You hold:</span>' + ownedHtml + '</div>' +
          '</div>' +
          '<div class="p29-subbox">' +
            (p.pack
              ? '<div class="p29-subbox__head"><h3>' + esc(packTitle || p.pack.title) + '</h3><span class="p29-pill">3-Pack · You pay $' + p383PackTotal(effPackCoins, p.pack.usdEach, p).toFixed(2) + '</span></div>' +
                '<p style="margin:0 0 8px;font-size:12.5px;color:var(--p29-muted);">' + esc(packSubtitle) + '</p>' +
                '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">' +
                  '<button type="button" class="p29-btn p29-btn--primary p29-btn--sm" data-p29-add-pack="' + esc(effPackCoins.join(',')) + '" data-p29-usd="' + p.pack.usdEach + '">Buy 3-Pack (' + esc(packCoins) + ') · You pay $' + p383PackTotal(effPackCoins, p.pack.usdEach, p).toFixed(2) + '</button>' +
                  (topupCoin ? '<button type="button" class="p29-btn p29-btn--sm" data-p29-add="' + esc(topupCoin.id) + '" data-p29-usd="25">Buy ' + esc(topupCoin.sym) + ' +$25</button>' : '') +
                '</div>'
              : '') +
            (p.perpPitch && perpCoin
              ? '<div style="border-top:1px solid var(--p29-rule,#e8e3d9);padding-top:8px;">' +
                  '<div style="font-weight:800;font-size:13px;margin-bottom:3px;">' + esc(p.perpPitch.title) + '</div>' +
                  '<p style="margin:0 0 7px;font-size:12px;color:var(--p29-muted);">' + esc(dynamicPerpPitchBody) + '</p>' +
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
        '<div class="p29-owned-strip" data-p387-you-hold="live"><span>You hold:</span>' + bits.ownedHtml + '</div>' +
      '</div>' +
      (p.pack ? '<div class="p29-subbox">' +
        '<div class="p29-subbox__head"><h3>Buy 3 as a pack</h3><span class="p29-pill p29-pill--ink">You pay $' + p383PackTotal(bits.effPackCoins || p.pack.coins, p.pack.usdEach, p).toFixed(2) + '</span></div>' +
        '<div style="font-weight:800;font-size:13px;margin-bottom:4px;">' + esc(bits.packTitle || p.pack.title) + '</div>' +
        '<p class="p29-pitch-copy">' + esc(bits.packSubtitle || p.pack.subtitle) + '</p>' +
        '<div class="p29-pitch-row">' +
          '<button type="button" class="p29-btn p29-btn--primary p29-btn--sm" data-p29-add-pack="' + esc((bits.effPackCoins || p.pack.coins).join(',')) + '" data-p29-usd="' + p.pack.usdEach + '">Add ' + esc(bits.packCoins) + ' · You pay $' + p383PackTotal(bits.effPackCoins || p.pack.coins, p.pack.usdEach, p).toFixed(2) + '</button>' +
        '</div>' +
      '</div>' : '') +
      (p.perpPitch && bits.perpCoin ? '<div class="p29-subbox">' +
        '<div class="p29-subbox__head"><h3>Perp Tokens · Ensemble</h3><span class="p29-pill p29-pill--violet">2× LOL buys</span></div>' +
        '<div style="font-weight:800;font-size:13px;margin-bottom:4px;">' + esc(p.perpPitch.title) + '</div>' +
        '<p class="p29-pitch-copy">' + esc(bits.dynamicPerpPitchBody || p.perpPitch.body) + '</p>' +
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
          '<span class="p29-compact__bal">' + compactUsd(getPersonaTotalPortfolio(loadState(), p.id)) + '</span>' +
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
      document.querySelectorAll('.w-crumbs').forEach((cr) => {
        const shelf = coin.isPerp ? ['Perp Tokens', '../perp-tokens/' + viewFile()] : ({
          majors: ['Layer 1', 'layer-1'], meme: ['Memes', 'memes'], defi: ['DeFi', 'defi'], ai: ['AI', 'ai'], l2_infra: ['Infrastructure', 'infrastructure'],
          gaming_nft: ['Gaming', 'gaming'], stable: ['Stablecoins', 'stablecoins'], rwa: ['Real assets', 'rwa'], tokenized_stock: ['Tokenized Stocks', 'stocks'],
        })[coin.aisle] || ['All coins', '../home/' + viewFile() + '#/all'];
        const shelfHref = shelf[1].startsWith('../') ? shelf[1] : '../category/' + viewFile() + '?cat=' + shelf[1];
        cr.innerHTML = '<a href="../home/' + viewFile() + '">Home</a> / <a href="' + shelfHref + '" data-field="coin.w-crumbs.1">' + esc(shelf[0]) + '</a> / <span>' + esc(coin.name) + '</span>';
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
      const fmtPct = (v) => {
        const n = Math.round(Math.abs(Number(v) || 0) * 100) / 100;
        const body = n >= 100 ? n.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 2 }) : n.toFixed(2).replace(/\.00$/, '.0');
        return (Number(v) >= 0 ? '+' : '−') + body + '%';
      };
      const syncChangePill = (sel, val) => {
        const b = document.querySelector(sel);
        if (!b) return;
        const pill = b.closest('.w-pill');
        if (val === null || val === undefined || !Number.isFinite(Number(val))) {
          b.textContent = '—';
          if (pill) {
            pill.classList.remove('w-pill--up', 'w-pill--down');
          }
          return;
        }
        const num = Number(val);
        const isUp = num >= 0;
        b.textContent = fmtPct(num);
        if (pill) {
          pill.classList.toggle('w-pill--up', isUp);
          pill.classList.toggle('w-pill--down', !isUp);
          const useEl = pill.querySelector('svg use');
          if (useEl) useEl.setAttribute('href', isUp ? '#i-up' : '#i-down');
        }
      };
      syncChangePill('[data-field="coin.w-pill.1"]', resolveCoinPeriodMove(coin, 'd'));
      syncChangePill('[data-field="coin.w-pill.3"]', resolveCoinPeriodMove(coin, 'w'));
      syncChangePill('[data-field="coin.w-pill.5"]', resolveCoinPeriodMove(coin, 'm'));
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
        const rawEntryFor = (tfKey) => {
          const WD = window.WD || {};
          if (tfKey === 'm' || tfKey === 'y') return WD[tfKey] && WD[tfKey][coin.id];
          const pair = (WD.l0 && WD.l0[coin.id]) || (WD.l1 && WD.l1[coin.id]);
          return pair ? pair[tfKey === 'd' ? 0 : 1] : null;
        };
        const seriesFor = (tfKey) => decodeLine(rawEntryFor(tfKey));
        const TF_LABEL = { d: '24H', w: '7D', m: '30D', y: '1Y' };
        // Pass 38.3 (ChatGPT P1-9): keep the recorded shape, but map the series so it starts at the
        // price implied by the displayed change and ends at the displayed price (SOL 24H = +2.32%).
        const alignSeriesToMove = (recorded, endPx, mv) => {
          const src = recorded.slice();
          const n = src.length;
          if (n < 2) return src;
          const startTarget = endPx / Math.max(0.05, 1 + mv / 100);
          const s0 = src[0], s1 = src[n - 1];
          if (Math.abs(s1 - endPx) < 1e-9 && Math.abs(s0 - startTarget) < 1e-9) return src;
          let out;
          if (Math.abs(s1 - s0) < 1e-12) {
            out = src.map((_, i) => s0 + (endPx - s0) * (i / (n - 1)));
          } else {
            const k = (endPx - startTarget) / (s1 - s0);
            out = src.map((v) => startTarget + (v - s0) * k);
          }
          const floor = Math.min(...src) > 0 ? Math.min(...src) * 0.2 : 0;
          out = out.map((v) => Math.max(floor, v));
          out[0] = startTarget;
          out[n - 1] = endPx;
          return out;
        };
        const tfMoveOf = (tfKey) => resolveCoinPeriodMove(coin, tfKey);
        let activeTf = 'd';
        const renderCoinChart = (tfKey) => {
          activeTf = tfKey;
          const recorded = seriesFor(tfKey);
          const endPx = Math.max(1e-12, Number(coin.price) || 1);
          const plotIn = chartSvg.closest('.w-plot__in');
          const plot = chartSvg.closest('.w-plot');
          const hiEl = document.querySelector('.w-chart__plot .w-plot__hi, .w-plot__hi');
          const loEl = document.querySelector('.w-chart__plot .w-plot__lo, .w-plot__lo');
          let unavailNote = document.getElementById('p385-1y-unavail');
          // Pass 38.6 (ChatGPT P1-12): honest unavailable-history empty state across ALL timeframes (24H, 7D, 30D, 1Y) & disable Candles when missing.
          const tfLbl = TF_LABEL[tfKey] || '24H';
          document.querySelectorAll('button[data-act="coin.span"][data-a="k"], button[data-span="k"]').forEach((btn) => {
            btn.disabled = !recorded;
            btn.style.opacity = recorded ? '' : '0.45';
            if (!recorded) btn.setAttribute('aria-pressed', 'false');
          });
          if (!recorded) {
            candleMode = false;
            chartSvg.innerHTML = '';
            chartSvg.classList.remove('is-up', 'is-down');
            chartSvg.removeAttribute('data-p38-candles');
            chartSvg.setAttribute('data-p37-coin-series', coin.id);
            chartSvg.setAttribute('data-p35-coin-series', coin.id);
            chartSvg.setAttribute('data-p37-tf', tfKey);
            chartSvg.setAttribute('data-p37-points', '0');
            chartSvg.setAttribute('data-p37-source', 'unavailable');
            chartSvg.setAttribute('data-p383-snapshot', '2026-12-23');
            chartSvg.setAttribute('data-p383-move', '');
            if (hiEl) hiEl.textContent = '—';
            if (loEl) loEl.textContent = '—';
            if (plotIn) {
              plotIn.setAttribute('data-read', tfKey);
              plotIn.setAttribute('aria-label', coin.name + ': ' + tfLbl + ' history unavailable for this coin (Dec 23 snapshot)');
              if (!unavailNote) {
                unavailNote = document.createElement('div');
                unavailNote.id = 'p385-1y-unavail';
                unavailNote.style.cssText = 'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:12px;font:600 13px/1.4 Figtree,system-ui,sans-serif;color:#6b6679;background:rgba(255,255,255,0.88);pointer-events:none;';
                plotIn.style.position = plotIn.style.position || 'relative';
                plotIn.appendChild(unavailNote);
              }
              unavailNote.textContent = tfLbl + ' history unavailable for this coin (Dec 23 snapshot)';
              unavailNote.style.display = 'flex';
            }
            if (plot) plot.setAttribute('data-span', tfKey);
            return;
          }
          if (unavailNote) unavailNote.style.display = 'none';
          // Pass 38.6 (ChatGPT P1-13): preserve genuine recorded Spot price samples & extrema without alignSeriesToMove flattening.
          const prices = recorded.slice();
          const source = 'recorded';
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
          chartSvg.setAttribute('data-p37-end-price', String(prices[prices.length - 1]));
          chartSvg.setAttribute('data-p383-snapshot', '2026-12-23');
          chartSvg.setAttribute('data-p383-start-price', String(prices[0]));
          chartSvg.setAttribute('data-p383-move', String(Number(tfMoveOf(activeTf)) || 0));
          chartSvg.setAttribute('data-p37-min', String(minP));
          chartSvg.setAttribute('data-p37-max', String(maxP));
          const fmtAxis = (v) => v >= 1 ? formatPrice(v) : '$' + Number(v).toPrecision(4).replace(/\.?0+$/, '');
          if (hiEl) hiEl.textContent = fmtAxis(maxP);
          if (loEl) loEl.textContent = fmtAxis(minP);
          if (plotIn) {
            plotIn.setAttribute('data-read', tfKey);
            plotIn.setAttribute('aria-label', coin.name + ', ' + (TF_LABEL[tfKey] || '24H') + ': ' + fmtPct(tfMoveOf(tfKey)) + ', ends at ' + formatPrice(endPx));
          }
          if (plot) plot.setAttribute('data-span', tfKey);
        };
        let candleMode = false;
        const renderCoinChartOrCandles = (tfKey) => {
          renderCoinChart(tfKey);
          if (!candleMode) return;
          const recorded = seriesFor(tfKey);
          if (!recorded || recorded.length < 2) { candleMode = false; return; }
          const pts = recorded.slice();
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
        const syncAllPills = () => {
          syncChangePill('[data-field="coin.w-pill.1"]', resolveCoinPeriodMove(coin, 'd'));
          syncChangePill('[data-field="coin.w-pill.3"]', resolveCoinPeriodMove(coin, 'w'));
          syncChangePill('[data-field="coin.w-pill.5"]', resolveCoinPeriodMove(coin, 'm'));
        };
        renderCoinChart('d');
        loadSeriesData().then(() => { syncAllPills(); renderCoinChart(activeTf); });
        document.addEventListener('click', (ev) => {
          const tab = ev.target.closest && ev.target.closest('button[data-act="coin.span"], button[data-span], button[data-act="span"]');
          if (!tab) return;
          const raw = String(tab.dataset.a || tab.dataset.span || '').toLowerCase();
          ev.preventDefault();
          ev.stopPropagation();
          ev.stopImmediatePropagation();
          if (raw === 'k') {
            if (tab.disabled || !seriesFor(activeTf)) { candleMode = false; syncTfButtons(activeTf); return; }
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
        ban.textContent = coin.sym + ': Trading unavailable · Sell check failed.';
        mainEl3.insertBefore(ban, mainEl3.firstChild);
      }
    }

    let orderAmt = 25;
    let orderAmtInvalid = false;
    let activeSide = 'buy';
    const addBtn = document.querySelector('button[data-act="coin.add"]');
    const buyNowBtn = document.querySelector('button[data-act="direct"]');

    const buyBox = document.querySelector('.w-buy, .w-cp__side, [data-buy-box], [data-is="buy"]');

    const syncCoinOrderBox = () => {
      const fmtQty = (q) => q >= 100 ? Math.round(q).toLocaleString() : q.toFixed(q >= 1 ? 3 : 5);
      const fmtAmtStr = (v) => v.toLocaleString('en-US', Math.abs(v - Math.round(v)) >= 0.005 ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : { maximumFractionDigits: 0 });
      const orderState = loadState();
      const orderPersona = PERSONAS[orderState.personaId] || PERSONAS.guest;
      const personaHoldings = getPersonaHoldings(orderState, orderPersona.id);
      // Pass 38.6 (ChatGPT P1-8): rebuild or remove .p33-held-bar on every wallet/ledger refresh.
      const heldAnchor = (buyBox || document).querySelector('.p33-trade-seg');
      if (heldAnchor && heldAnchor.parentElement) {
        const curHeldUsd = getPersonaHoldingUsd(orderState.personaId, coin.id, orderState);
        const existingHbar = heldAnchor.parentElement.querySelector('.p33-held-bar');
        if (curHeldUsd >= 10) {
          const hbar = existingHbar || document.createElement('div');
          hbar.className = 'p33-held-bar';
          hbar.innerHTML =
            '<span>You hold <strong>$' + curHeldUsd.toLocaleString() + '</strong> ' + esc(coin.sym) + '</span>' +
            '<span style="display:flex;gap:4px;">' +
              '<button type="button" class="p29-btn p29-btn--primary p29-btn--sm" data-p29-add="' + esc(coin.id) + '" data-p29-usd="25">Top up +$25</button>' +
              '<button type="button" class="p29-btn p29-btn--sm" data-p33-sell="' + esc(coin.id) + '" data-p33-usd="25">Sell $25</button>' +
            '</span>';
          if (!existingHbar) heldAnchor.parentElement.insertBefore(hbar, heldAnchor);
        } else if (existingHbar) {
          existingHbar.remove();
        }
      }
      let orderChain = chainKey(resolveChainForPersona(coin, orderPersona));
      let effAmt = orderAmtInvalid ? 0 : Math.max(1, roundCents(Number(orderAmt) || 0));
      let econ;
      let sellDestChain = '';
      let sellDestSym = 'USDC';
      let allSellQueued = false;
      if (activeSide === 'sell') {
        const heldPositions = personaHoldings.filter((h) => h.id === coin.id && h.usd > 0.005).sort((a, b) => b.usd - a.usd);
        const existingSells = (orderState.cart || []).filter((c) => c.id === coin.id && c.side === 'sell');
        const availLegs = effAmt > 0 ? allocateSellLegs(heldPositions, effAmt, existingSells) : [];
        allSellQueued = heldPositions.length > 0 && !orderAmtInvalid && !availLegs.length;
        const legs = availLegs;
        effAmt = legs.length ? roundCents(legs.reduce((s, l) => s + l.usd, 0)) : 0;
        orderChain = legs.length > 1
          ? legs.map((l) => l.chain).join(' + ')
          : (legs[0] ? legs[0].chain : (heldPositions[0] ? chainKey(heldPositions[0].chain) : orderChain));
        const destFund = resolveFundingChainForPersona(orderPersona, personaHoldings);
        sellDestChain = destFund.chain;
        sellDestSym = destFund.id === 'tether' ? 'USDT' : 'USDC';
        if (legs.length > 1) {
          const legEcons = legs.map((l) => calcItemEconomics({ id: coin.id, usd: l.usd, isPerp: !!coin.isPerp, isMeme: !!coin.isMeme, side: 'sell', chain: l.chain }));
          econ = {
            side: 'sell',
            isPerp: !!coin.isPerp,
            isMeme: legEcons[0].isMeme,
            rawFeeUsd: legEcons.reduce((s, e) => s + e.rawFeeUsd, 0),
            networkBridgeFeeUsd: roundCents(legEcons.reduce((s, e) => s + e.networkBridgeFeeUsd, 0)),
            sellArrives: roundCents(legEcons.reduce((s, e) => s + e.sellArrives, 0)),
            buyLeaves: 0,
            lol: roundCents(legEcons.reduce((s, e) => s + e.lol, 0)),
          };
        } else {
          econ = calcItemEconomics({ id: coin.id, usd: effAmt, isPerp: !!coin.isPerp, isMeme: !!coin.isMeme, side: 'sell', chain: orderChain });
        }
      } else {
        econ = calcItemEconomics({ id: coin.id, usd: effAmt, isPerp: !!coin.isPerp, isMeme: !!coin.isMeme, side: 'buy', chain: orderChain });
      }
      const qty = effAmt / Math.max(1e-9, coin.price);
      const minQty = qty * 0.997;
      const feePctStr = (econ.isMeme ? '1%' : '0.25%');
      const scope = buyBox || document;
      const tradeTitle = scope.querySelector('.w-buy__h h2');
      if (tradeTitle) p383Text(tradeTitle, (activeSide === 'sell' ? 'Sell ' : 'Buy ') + coin.sym);
      const land = scope.querySelector('.w-buy__net b');
      if (land) p383Text(land, activeSide === 'sell' && sellDestChain ? (orderChain + ' → ' + sellDestSym + ' on ' + sellDestChain) : orderChain);
      const landLabel = scope.querySelector('.w-buy__net .w-buy__l');
      if (landLabel) p383Text(landLabel, activeSide === 'sell' ? 'Sells from' : 'Lands on');
      const summaryEl = scope.querySelector('[data-field="coin.s-more.1"], details.s-more summary');
      const feeDisp = econ.rawFeeUsd >= 0.01 ? '$' + econ.rawFeeUsd.toFixed(2) : '$' + econ.rawFeeUsd.toFixed(4);
      if (summaryEl) {
        summaryEl.textContent = orderAmtInvalid
          ? 'Enter a positive amount to preview quote'
          : (activeSide === 'sell' ? ('You get $' + econ.sellArrives.toFixed(2) + ' ' + sellDestSym + (sellDestChain ? ' (' + sellDestChain + ')' : '')) : ('You pay $' + econ.buyLeaves.toFixed(2))) + ' · fee ' + feePctStr + ' (' + feeDisp + ') + $' + econ.networkBridgeFeeUsd.toFixed(2) + ' net · +' + econ.lol.toFixed(2).replace(/\.00$/, '') + ' LOL';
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
      if (getAboutEl) getAboutEl.textContent = activeSide === 'sell' ? ('$' + econ.sellArrives.toFixed(2) + ' ' + sellDestSym) : (fmtQty(qty) + ' ' + coin.sym);
      const minEl = scope.querySelector('[data-field="coin.w-bill.2"]');
      if (minEl) minEl.textContent = activeSide === 'sell' ? ('$' + roundCents(econ.sellArrives * 0.997).toFixed(2) + ' ' + sellDestSym) : (fmtQty(minQty) + ' ' + coin.sym);
      scope.querySelectorAll('dd').forEach((dd) => {
        if (dd === getAboutEl || dd === minEl) return;
        if (/0\.42684\s*SOL/i.test(dd.textContent || '') || new RegExp('\\b(ETH|' + coin.sym.replace(/[.*+?^$()|[\]\\]/g, '\\$&') + ')\\b').test(dd.textContent || '')) {
          dd.textContent = activeSide === 'sell' ? ('$' + econ.sellArrives.toFixed(2) + ' ' + sellDestSym) : (fmtQty(qty) + ' ' + coin.sym);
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
      // Pass 38.2 (founder item 26): show the network & bridge line so the visible lines add up to You pay (all-in).
      if (billList && allInRow && !scope.querySelector('[data-p382-net-row]')) {
        const netRow = document.createElement('div');
        netRow.setAttribute('data-p382-net-row', '1');
        netRow.className = 'p382-net-row';
        netRow.innerHTML = '<dt>Network &amp; bridge</dt><dd data-p382-net-fee></dd>';
        billList.insertBefore(netRow, allInRow);
      }
      const netEl = scope.querySelector('[data-p382-net-fee]');
      if (netEl) netEl.textContent = '$' + econ.networkBridgeFeeUsd.toFixed(2);
      const netRowEl = scope.querySelector('[data-p382-net-row]');
      if (netRowEl) {
        const ndt = netRowEl.querySelector('dt');
        if (ndt) ndt.textContent = activeSide === 'sell' ? 'Network & bridge (deducted)' : 'Network & bridge (' + orderChain + ')';
      }
      const ypEl = scope.querySelector('[data-p38-you-pay]');
      if (ypEl) ypEl.textContent = activeSide === 'sell' ? ('$' + econ.sellArrives.toFixed(2) + ' arrives') : ('$' + econ.buyLeaves.toFixed(2));
      scope.querySelectorAll('.w-buy__amt button, button[data-act="coin.amt"]').forEach((b) => {
        const bv = Number(String(b.dataset.a || b.textContent || '').replace(/[^0-9.]/g, ''));
        b.setAttribute('aria-pressed', bv === effAmt ? 'true' : 'false');
      });
      const blocked = !isCoinTradable(coin);
      const noSellBalance = activeSide === 'sell' && effAmt <= 0 && !orderAmtInvalid;
      const isDisabled = blocked || orderAmtInvalid || noSellBalance;
      const amtDisp = fmtAmtStr(effAmt);
      const disabledMsg = blocked
        ? 'Trading unavailable · Sell check failed.'
        : orderAmtInvalid
          ? 'Enter an amount'
          : allSellQueued
            ? ('All ' + coin.sym + ' already queued in cart')
            : ('No ' + coin.sym + ' held to sell');
      if (addBtn) {
        addBtn.dataset.a = coin.id + ':' + effAmt;
        addBtn.dataset.p33Side = activeSide;
        addBtn.disabled = isDisabled;
        addBtn.style.opacity = isDisabled ? '0.45' : '';
        const sp = addBtn.querySelector('span');
        const lbl = isDisabled ? disabledMsg : (activeSide === 'sell' ? 'Add Sell ' : 'Add ') + coin.sym + ' ($' + amtDisp + ') to cart';
        if (sp) sp.textContent = lbl;
        else addBtn.textContent = lbl;
      }
      if (buyNowBtn) {
        buyNowBtn.dataset.a = coin.id + ':' + effAmt;
        buyNowBtn.dataset.p33Side = activeSide;
        buyNowBtn.disabled = isDisabled;
        buyNowBtn.style.opacity = isDisabled ? '0.45' : '';
        buyNowBtn.textContent = isDisabled ? disabledMsg : (activeSide === 'sell' ? 'Sell ' : 'Buy ') + coin.sym + ' now · $' + amtDisp;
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
          orderAmtInvalid = false;
          orderAmt = roundCents(parsed);
          const customInp = buyBox.querySelector('input[type="number"], input[inputmode="decimal"]');
          if (customInp) customInp.value = String(orderAmt);
          syncCoinOrderBox();
        }
      }, true);
      buyBox.addEventListener('input', (ev) => {
        const inp = ev.target.closest('input[type="number"], input[inputmode="decimal"]');
        if (!inp) return;
        const raw = String(inp.value || '').trim();
        const v = Number(raw);
        if (raw === '' || !Number.isFinite(v) || v <= 0) {
          orderAmtInvalid = true;
          orderAmt = 0;
          syncCoinOrderBox();
        } else {
          orderAmtInvalid = false;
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
    p383CoinOrderSync = syncCoinOrderBox;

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
        const ownsCoin = getPersonaHoldings(loadState(), activePersona.id).some((h) => h.id === c.id && h.usd >= 10);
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
    // Pass 38.3 (ChatGPT P0-6): one cent-exact quote. Each leg is rounded to the cent exactly as
    // settlement rounds it, then legs are summed, so checkout total === settled debit to the cent.
    const buyExtraCents = buys.reduce((s, i) => s + calcItemEconomics(i).networkBridgeCents, 0);
    const buyLeavesCents = buys.reduce((s, i) => s + calcItemEconomics(i).buyLeavesCents, 0);
    const buyTotalFeeCents = buys.reduce((s, i) => s + calcItemEconomics(i).totalFeeCents, 0);
    const buyExtra = buyExtraCents / 100;
    const buyLeaves = buyLeavesCents / 100;
    const buyFee = Math.max(0, buyTotalFeeCents - buyExtraCents) / 100;

    const sellSubtotal = roundCents(sells.reduce((s, i) => s + i.usd, 0));
    const sellTotalFeeCents = sells.reduce((s, i) => s + calcItemEconomics(i).totalFeeCents, 0);
    const sellArrivesCents = sells.reduce((s, i) => s + calcItemEconomics(i).sellArrivesCents, 0);
    const sellRedeemFee = sells.reduce((s, i) => s + calcItemEconomics(i).redeemFeeCents, 0) / 100;
    const sellRouteFee = sells.reduce((s, i) => s + calcItemEconomics(i).networkBridgeCents, 0) / 100;
    const sellShopFee = Math.max(0, sellTotalFeeCents - Math.round(sellRedeemFee * 100) - Math.round(sellRouteFee * 100)) / 100;
    const sellFee = sellTotalFeeCents / 100;
    const sellArrives = sellArrivesCents / 100;
    const m2 = (v) => Number(v || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    const totalLol = roundCents(state.cart.reduce((s, i) => s + calcItemEconomics(i).lol, 0));
    const availCash = getPersonaCash(state, p.id);
    // Pass 38.6 (ChatGPT P1-5): share exact settlement funding math (reserve sold positions first so funding-asset sells are never double-counted).
    const simHoldings = getPersonaHoldings(state, p.id).map((h) => ({ ...h }));
    const simReserve = getPersonaCashReserve(state, p.id);
    let sellBlockedMsg = '';
    for (const sItem of sells) {
      let idx = simHoldings.findIndex((h) => samePosition(h, sItem.id, sItem.chain));
      if (idx < 0 && !sItem.chain) idx = simHoldings.findIndex((h) => h.id === sItem.id);
      const heldUsd = idx >= 0 ? roundCents(simHoldings[idx].usd) : 0;
      if (sItem.usd > heldUsd + 0.001) {
        sellBlockedMsg = 'Cannot sell $' + sItem.usd.toFixed(2) + ' ' + sItem.sym + (sItem.chain ? ' on ' + sItem.chain : '') + ' ($' + heldUsd.toFixed(2) + ' held).';
        break;
      }
      simHoldings[idx].usd = roundCents(simHoldings[idx].usd - sItem.usd);
      if (simHoldings[idx].usd <= 0.005) simHoldings.splice(idx, 1);
    }
    const cashAfterSellReserve = roundCents(simHoldings.filter((h) => FUNDING_IDS.has(h.id)).reduce((acc, h) => acc + h.usd, 0) + simReserve);
    const fundsAvailable = roundCents(cashAfterSellReserve + sellArrives);
    const netCashNeeded = buyLeaves;
    const insufficient = p.id !== 'guest' && (Boolean(sellBlockedMsg) || buyLeaves > fundsAvailable + 0.001);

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
          '<p class="p29-card__sub">Wallet: <strong>' + esc(lastOrder.personaName || p.name) + '</strong> · Cash after this order: <strong>' + (Number.isFinite(lastOrder.remainingCash) ? '$' + Number(lastOrder.remainingCash).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—') + '</strong></p></div>' +
          '<a class="p29-btn p29-btn--sm" href="../your-coins/' + vf + '">View Portfolio →</a>' +
        '</div>' +
        '<div class="p29-evidence__rows">' +
          (lastOrder.items || []).map((it) => '<div class="p29-ev-row"><span>' + (it.label ? esc(it.label) : ((it.side === 'sell') ? 'SELL ' : 'BUY ') + esc(it.sym || it.id)) + ' (' + esc(it.chain || '') + ')</span><strong>$' + Number(it.usd || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</strong></div>').join('') +
          (lastOrder.kind === 'perps'
              ? '<div class="p29-ev-row"><span>' + (Number(lastOrder.buyLeaves) > 0 ? 'You paid (margin + Perps fee)' : 'You paid') + '</span><strong>$' + Number(lastOrder.buyLeaves || 0).toFixed(2) + '</strong></div>' +
                (Number(lastOrder.margin) > 0 ? '<div class="p29-ev-row"><span>Margin</span><strong>$' + Number(lastOrder.margin).toFixed(2) + '</strong></div>' : '')
              : '<div class="p29-ev-row"><span>You paid (all-in, incl. shop + network &amp; bridge fees)</span><strong>$' + Number(lastOrder.buyLeaves || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</strong></div>') +
          (lastOrder.sellArrives > 0 ? '<div class="p29-ev-row"><span>Sell proceeds credited</span><strong style="color:#0d7a5f;">+$' + Number(lastOrder.sellArrives).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</strong></div>' : '') +
          (() => {
            if (lastOrder.kind === 'perps') {
              return '<div class="p29-ev-row" data-p383-fee-breakdown="1"><span>Fee breakdown</span><strong>Perps fee $' + Number(lastOrder.fees ?? lastOrder.fee ?? 0).toFixed(2) + ' · Network &amp; bridge fee $0.00</strong></div>';
            }
            const its = lastOrder.items || [];
            const es = its.map((it) => calcItemEconomics(it));
            const shop = es.reduce((a, e) => a + (e.allocatedShopFeeCents || 0), 0) / 100;
            const route = es.reduce((a, e) => a + (e.networkBridgeCents || 0), 0) / 100;
            const redeem = its.reduce((a, it, i) => a + (it.side === 'sell' ? (es[i].redeemFeeCents || 0) : 0), 0) / 100;
            const perpBuys = its.filter((it) => (it.side || 'buy') === 'buy' && (it.isPerp || (resolveCoin(it.id) || {}).isPerp));
            const depDed = typeof lastOrder.vaultHaircut === 'number'
              ? roundCents(lastOrder.vaultHaircut)
              : roundCents(perpBuys.reduce((a, it) => { const c = resolveCoin(it.id) || {}; const cr = roundCents(it.usd * (1 - (c.depositFeeRate || 0.001))); return a + (it.usd - cr); }, 0));
            const perpPrincipal = roundCents(perpBuys.reduce((a, it) => a + Number(it.usd || 0), 0));
            const creditedPrincipal = roundCents(perpPrincipal - depDed);
            return '<div class="p29-ev-row" data-p383-fee-breakdown="1"><span>Fee breakdown</span><strong>Shop fee $' + shop.toFixed(2) + (redeem > 0 ? ' · Ensemble redemption fee $' + redeem.toFixed(2) : '') + ' · Network &amp; bridge fee $' + route.toFixed(2) + '</strong></div>' +
              (depDed > 0 ? '<div class="p29-ev-row" data-p386-deposit-deduction="1"><span>Internal Ensemble deposit deduction (0.10%, taken from principal)</span><strong>−$' + depDed.toFixed(2) + ' · Credited principal $' + Number(creditedPrincipal).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</strong></div>' : '');
          })() +
          '<div class="p29-ev-row"><span>LOL earned</span><strong style="color:#6f4bd7;">+' + Number(lastOrder.lolGain || 0).toFixed(2).replace(/\.00$/, '') + ' LOL</strong></div>' +
          '<div class="p29-ev-row"><span>Total portfolio (Before → After)</span><strong>$' + Number(lastOrder.beforeTotal || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' → $' + Number(lastOrder.afterTotal || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</strong></div>' +
        '</div>' +
      '</div>'
    ) : '';

    if (!state.cart.length) {
      box.innerHTML = crumbHtml +
        '<div class="p29-card">' +
          '<div class="p29-card__head">' +
            '<div><h2 class="p29-card__title">' + esc(p.name) + ' · Live Demo ' + (page === 'checkout' ? 'Checkout' : 'Cart') + '</h2>' +
            '<p class="p29-card__sub">' + (p.id === 'guest' ? 'Connect a Demo wallet to place orders.' : 'Available balance: <strong>$' + availCash.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</strong>') + ' · Your cart is empty.</p></div>' +
            '<a class="p29-btn p29-btn--primary p29-btn--sm" href="../home/' + vf + '">Browse coins →</a>' +
          '</div>' +
        '</div>' + receiptHtml;
      return;
    }

    box.innerHTML = crumbHtml +
      '<div class="p29-card">' +
        '<div class="p29-card__head">' +
          '<div><h2 class="p29-card__title">' + (page === 'checkout' ? 'Demo Checkout' : 'Your Live Demo Cart') + ' (' + state.cart.length + ')</h2>' +
          '<p class="p29-card__sub">Active wallet: <strong>' + esc(p.name) + '</strong>' + (p.id !== 'guest' ? ' · Available cash: <strong>$' + availCash.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</strong>' : ' · Connect wallet to check out') + '</p></div>' +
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
                '<strong>' + (isSell ? '+$' + m2(econ.sellArrives) + ' net' : '$' + m2(item.usd)) + '</strong>' +
                '<button type="button" class="p29-btn p29-btn--sm" data-p29-cart-inc="' + esc(item.id) + '" data-p29-chain="' + esc(item.chain || '') + '" data-p29-side="' + (isSell ? 'sell' : 'buy') + '">+$25</button>' +
                '<button type="button" class="p29-btn p29-btn--sm" data-p29-cart-rem="' + esc(item.id) + '" data-p29-chain="' + esc(item.chain || '') + '" data-p29-side="' + (isSell ? 'sell' : 'buy') + '">✕</button>' +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>' +
        '<div class="p29-evidence__rows" style="margin-top:10px;border-top:1px solid var(--p29-rule,#e8e3d9);padding-top:10px;">' +
          (buys.length ? '<div class="p29-ev-row"><span>Buy subtotal</span><strong>$' + m2(buySubtotal) + '</strong></div>' +
            '<div class="p29-ev-row"><span>Shop fees' + (buyExtra > 0 ? ' + route/reserve ($' + buyExtra.toFixed(2) + ')' : '') + '</span><strong>$' + m2(roundCents(buyFee + buyExtra)) + '</strong></div>' +
            '<div class="p29-ev-row"><span>Leaves wallet (Buys)</span><strong>$' + m2(buyLeaves) + '</strong></div>' : '') +
          (sells.length ? '<div class="p29-ev-row"><span>Sell proceeds arriving in wallet (after $' + sellShopFee.toFixed(2) + ' shop' + (sellRedeemFee > 0 ? ' + $' + sellRedeemFee.toFixed(2) + ' Ensemble 0.30% redeem' : '') + (sellRouteFee > 0 ? ' + $' + sellRouteFee.toFixed(2) + ' route' : '') + ')</span><strong style="color:#0f766e;">+$' + m2(sellArrives) + '</strong></div>' : '') +
          '<div class="p29-ev-row"><span>LOL reward rebate</span><strong style="color:#6f4bd7;">+' + m2(totalLol).replace(/\.00$/, '') + ' LOL</strong></div>' +
        '</div>' +
        (insufficient ? '<div class="p34-balance-err">' + esc(sellBlockedMsg || ('Not enough balance ($' + m2(fundsAvailable) + ' available). Order requires $' + m2(buyLeaves) + '. Reduce order size or remove an item.')) + '</div>' : '') +
        '<div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px;">' +
          (p.id === 'guest'
            ? '<button type="button" class="p29-btn p29-btn--primary" data-p29-open-personas>Connect Demo wallet to check out</button>'
            : (page === 'cart'
                ? '<a class="p29-btn p29-btn--primary" href="../checkout/' + vf + '">Proceed to Demo checkout · $' + m2(buys.length ? buyLeaves : sellArrives) + '</a>'
                : '<button type="button" class="p29-btn p29-btn--primary" data-p33-submit-demo-order' + (insufficient ? ' disabled style="opacity:.45;cursor:not-allowed;"' : '') + '>Place Demo order' + (buys.length ? ' · $' + m2(buyLeaves) : ' · +$' + m2(sellArrives) + ' proceeds') + '</button>')) +
        '</div>' +
      '</div>';
  }

  // --- Global Delegated Click Handlers (Pass 29/34) ---
  document.addEventListener('click', (ev) => {
    const t = ev.target;
    if (!t || !t.closest) return;

    // 1. Open persona modal
    const openPersona = t.closest('[data-p29-open-personas], [data-act="demo.people"], [data-act="wal.open"], [data-act="who"], .wallet-choice');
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
      addToCart(addBtn.dataset.p29Add, Number(addBtn.dataset.p29Usd || 25), 'buy', false, null, addBtn.dataset.p29Chain || '');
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
      const onPerpTokenPage = /\/(ivol|vol|bear)\//.test(location.pathname) || (p383IsHome() && !!tilePlus.closest('.w-ptbuy'));
      const selAmt = !onPerpTokenPage ? document.querySelector('select[data-on="amt"]') : null;
      const selVisible = !!(selAmt && selAmt.offsetParent !== null && getComputedStyle(selAmt).display !== 'none');
      const phoneAmtEl = !onPerpTokenPage ? document.querySelector('.p-option b') : null;
      const phoneAmtMatch = phoneAmtEl && phoneAmtEl.offsetParent !== null ? (phoneAmtEl.textContent || '').match(/Each tap adds \$(\d+)/i) : null;
      const wAmt = (!onPerpTokenPage && window.W && window.W.S && Number(window.W.S.amt) > 0) ? Number(window.W.S.amt) : 0;
      let usd = selVisible && Number(selAmt.value) > 0
        ? Number(selAmt.value)
        : (phoneAmtMatch ? Number(phoneAmtMatch[1]) : (wAmt || Number(parts[1] || 25)));
      // Pass 38.3 (ChatGPT P0-1): in Sell mode every buy-box action queues a SELL, and the amount
      // comes only from the buy box's own amount field (never the simulator, never stale data-a).
      if (onPerpTokenPage && tilePlus.closest('.w-buy')) {
        const clampedAmt = Number(document.body.dataset.p383PtAmt || 0);
        const boxInp = document.querySelector('.w-buy input[data-in="pt.type"]');
        const boxAmt = clampedAmt > 0 ? clampedAmt : (boxInp && Number(boxInp.value) > 0 ? Number(boxInp.value) : 0);
        if (boxAmt > 0) usd = boxAmt;
        if (document.body.dataset.p383PtSide === 'sell') { addToCart(cid, usd, 'sell'); return; }
      }
      addToCart(cid, usd);
      return;
    }

    const packBtn = t.closest('[data-p29-add-pack], button[data-act="trio"], button[data-act="pack.add"], button[data-act="intel.copy3"]');
    if (packBtn) {
      ev.preventDefault(); ev.stopImmediatePropagation();
      const isIntelCopy3 = packBtn.dataset.act === 'intel.copy3';
      const rawIds = String(packBtn.dataset.p29AddPack || packBtn.dataset.a || '').trim();
      const usdEach = Number(packBtn.dataset.p29Usd || packBtn.dataset.usd || 25);
      let legs = null;
      if (rawIds.startsWith('[')) {
        try {
          const parsed = JSON.parse(rawIds);
          if (Array.isArray(parsed)) {
            if (isIntelCopy3 && Array.isArray(parsed[1])) legs = parsed[1];
            else legs = parsed;
          }
        } catch (_) {}
      }
      if (!legs) {
        legs = rawIds.split(/[,:\s]+/).filter((x) => x && !/^\d+$/.test(x));
      }
      if (isIntelCopy3) {
        addPackToCart(legs, usdEach, () => { location.href = '../cart/' + viewFile(); });
      } else {
        addPackToCart(legs, usdEach);
      }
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
      const linked = loadState().cart.some((x) => x.swapGroup && x.id === incBtn.dataset.p29CartInc && (x.side || 'buy') === side && chainKey(x.chain) === chainKey(incBtn.dataset.p29Chain || x.chain));
      if (linked) {
        showToast('This amount belongs to a quoted order. Remove that order and get a new quote to change it.');
        return;
      }
      addToCart(incBtn.dataset.p29CartInc, 25, side, true, null, incBtn.dataset.p29Chain || '');
      return;
    }
    const remBtn = t.closest('[data-p29-cart-rem]');
    if (remBtn) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      const side = remBtn.dataset.p29Side === 'sell' ? 'sell' : 'buy';
      const remChain = remBtn.dataset.p29Chain ? chainKey(remBtn.dataset.p29Chain) : '';
      const st = loadState();
      const matches = (x) => x.id === remBtn.dataset.p29CartRem && (x.side || 'buy') === side && (!remChain || chainKey(x.chain) === remChain);
      const groups = new Set(st.cart.filter(matches).map((x) => x.swapGroup).filter(Boolean));
      st.cart = st.cart.filter((x) => !matches(x) && !(x.swapGroup && groups.has(x.swapGroup)));
      saveState(st);
      syncAll();
      showToast(groups.size ? 'Removed the complete swap from Demo cart' : 'Removed item from Demo cart');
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


  // =========================================================================
  // PASS 38.3 — Claude Pass 38.1 fixes
  // =========================================================================
  const P383_SHUTDOWN = 'If this vault is shut down, you are paid only when its owner opens the payout. The code sets no time limit for that.';
  var p383CoinOrderSync = null;
  const p383ChainChoices = {};

  function p383IsHome() {
    return location.pathname.includes('/home/') || /\/store\/(index\.html|home\.html)?$/.test(location.pathname);
  }
  function p383Root() {
    const i = location.pathname.indexOf('/pages/');
    if (i >= 0) return location.pathname.slice(0, i + 1);
    const j = location.pathname.indexOf('/store/');
    if (j >= 0) return location.pathname.slice(0, j + 1);
    return '/';
  }
  function p383Text(el, value) {
    if (el && el.textContent !== String(value)) el.textContent = String(value);
  }
  function p383Html(el, value) {
    if (!el) return;
    if (el.__p383Html === value && el.firstChild && el.firstChild === el.__p383First) return;
    el.innerHTML = value;
    el.__p383Html = value;
    el.__p383First = el.firstChild;
  }
  function p383PackTotal(ids, each, p) {
    return roundCents((ids || []).reduce((sum, id) => {
      const c = resolveCoin(id);
      if (!c) return sum;
      return sum + calcItemEconomics({ id: c.id, usd: Math.max(1, roundCents(each || 25)), isPerp: !!c.isPerp, sector: c.sector, side: 'buy', chain: resolveChainForPersona(c, p) }).buyLeaves;
    }, 0));
  }
  function p383SelectedChain(id) {
    const c = resolveCoin(id);
    if (!c) return '';
    const st = loadState();
    const p = PERSONAS[st.personaId] || PERSONAS.guest;
    const chosen = p383ChainChoices[p.id + ':' + c.id];
    return chainKey(chosen || resolveChainForPersona(c, p));
  }
  function p383ChainIcon(ch) {
    const files = { Ethereum: 'ethereum', Solana: 'solana', Base: 'base', HyperEVM: 'hyperevm', Arbitrum: 'arbitrum', 'BNB Chain': 'bnb', Robinhood: 'robinhood' };
    return p383Root() + 'assets/chains/' + (files[chainKey(ch)] || 'ethereum') + '.webp';
  }
  function p383Address(coin, ch) {
    const list = ADDR_MAP && ADDR_MAP[coin.id];
    const chains = Array.isArray(coin.chains) && coin.chains.length ? coin.chains : [coin.chain];
    const idx = chains.findIndex((c) => chainKey(c) === chainKey(ch));
    if (Array.isArray(list) && idx >= 0 && list[idx]) return list[idx];
    return '';
  }
  function p383Short(addr) {
    return addr.length > 18 ? addr.slice(0, 8) + '…' + addr.slice(-6) : addr;
  }
  function p383FeeLabel(n) {
    const v = Number(n.toFixed(4));
    return '$' + (Number.isInteger(v * 100) ? v.toFixed(2) : String(v));
  }

  function p383RenderWhere(coin, landing) {
    const list = document.querySelector('ul.w-where');
    if (!list) return;
    const chains = [...new Set((Array.isArray(coin.chains) && coin.chains.length ? coin.chains : [coin.chain]).map(chainKey))];
    const html = chains.map((ch) => {
      const addr = p383Address(coin, ch);
      const native = coin.id === 'ethereum' && ch === 'Ethereum';
      let detail;
      if (native) detail = '<code data-p383-contract="native:eth:ethereum">Native ETH · no token contract</code>';
      else if (addr) detail = '<code data-p383-contract="' + esc(addr) + '" title="' + esc(addr) + '">' + esc(p383Short(addr)) + '</code><button type="button" class="w-tool w-tool--i" data-act="coin.copy" data-a="' + esc(addr) + '" data-p383-copy="' + esc(addr) + '" aria-label="Copy the ' + esc(coin.sym) + ' contract on ' + esc(ch) + '">⧉</button>';
      else detail = '<code data-p383-contract="">' + (ADDR_MAP ? 'Contract not listed' : 'Loading contract…') + '</code>';
      return '<li data-p383-chain="' + esc(ch) + '"><img class="w-net" src="' + p383ChainIcon(ch) + '" width="20" height="20" alt=""><b>' + esc(ch) + (ch === landing ? '<small>It lands here</small>' : '') + '</b>' + detail + '</li>';
    }).join('');
    p383Html(list, html);
  }

  function p383CoinDetails() {
    if (document.documentElement.dataset.page !== 'coin') return;
    const qs = new URLSearchParams(location.search);
    const at = document.documentElement.dataset.at || '';
    const slug = qs.get('coin') || (at.startsWith('coin/') ? at.slice(5) : 'ethereum');
    const coin = resolveCoin(slug);
    if (!coin) return;
    const st = loadState();
    const p = PERSONAS[st.personaId] || PERSONAS.guest;
    const landing = chainKey(resolveChainForPersona(coin, p));
    const econ = calcItemEconomics({ id: coin.id, usd: 25, side: 'buy', chain: landing });
    const rate = econ.isMeme ? '1%' : '0.25%';
    const vf = viewFile();

    const fp = document.querySelector('[data-testid="fact-price"], .w-price, [data-field="coin.w-chart__p.1"]');
    if (fp) p383Text(fp, formatPrice(coin.price));

    p383RenderWhere(coin, landing);
    const feeRows = document.querySelectorAll('.w-lolt > div');
    [25, 100, 250, 1000].forEach((amount, i) => {
      const row = feeRows[i];
      if (!row) return;
      const e = calcItemEconomics({ id: coin.id, usd: amount, side: 'buy', chain: landing });
      p383Text(row.querySelector('span'), '$' + amount.toLocaleString('en-US'));
      const b = row.querySelector('b');
      if (b) {
        const want = '+' + e.lol.toLocaleString('en-US');
        const texts = [...b.childNodes].filter((n) => n.nodeType === 3);
        if (texts.length) {
          if (texts[texts.length - 1].nodeValue !== want) texts[texts.length - 1].nodeValue = want;
          texts.slice(0, -1).forEach((n) => n.remove());
        } else b.appendChild(document.createTextNode(want));
      }
      p383Text(row.querySelector('small'), p383FeeLabel(e.rawFeeUsd) + ' fee');
    });
    const feeSection = document.getElementById('b-lol')?.closest('section');
    const note = feeSection && feeSection.querySelector('.w-block__n');
    if (note) p383Html(note, esc(coin.sym) + ' costs ' + rate + '. Memes cost 1%. In Era 1 each cent of fee earns 1 LOL. <a class="w-inline" href="../lol/' + vf + '">How LOL works</a>');

    const save = document.querySelector('.w-buy [data-act="coin.save"]');
    if (save) {
      save.dataset.a = coin.id;
      save.setAttribute('aria-label', 'Save ' + coin.name + ' to Keep shopping');
    }
    if (coin.id === 'ethereum') return;

    const addr = p383Address(coin, landing);
    const contractText = addr || (ADDR_MAP ? 'Contract not listed' : 'Loading contract…');
    const aisles = {
      majors: ['Layer 1', 'layer-1'], meme: ['Memes', 'memes'], defi: ['DeFi', 'defi'], ai: ['AI', 'ai'],
      l2_infra: ['Infrastructure', 'infrastructure'], gaming_nft: ['Gaming', 'gaming'], stable: ['Stablecoins', 'stablecoins'],
      rwa: ['Real assets', 'rwa'], tokenized_stock: ['Tokenized Stocks', 'stocks']
    };
    const aisle = aisles[coin.aisle] || ['All coins', ''];
    const chainSlug = { Ethereum: 'ethereum', Solana: 'solana', Base: 'base', HyperEVM: 'hyperevm', 'BNB Chain': 'bnb', Robinhood: 'robinhood' }[landing];
    const kinds = document.querySelector('.w-kinds');
    if (kinds) p383Html(kinds, '<b>' + esc(coin.sym) + '</b>' +
      (aisle[1] ? '<a href="../category/' + vf + '?cat=' + aisle[1] + '">' + esc(aisle[0]) + '</a>' : '<a href="../all-coins/' + vf + '">All coins</a>') +
      (chainSlug ? '<a href="../category/' + vf + '?cat=' + chainSlug + '">' + esc(landing) + '</a>' : '<span>' + esc(landing) + '</span>'));

    const tabs = document.querySelector('[data-is="ctabs"]');
    if (tabs) {
      const about = tabs.querySelector('[data-a="about"] span');
      p383Text(about, 'About ' + coin.sym);
      const group = tabs.querySelector('[aria-label]');
      if (group) group.setAttribute('aria-label', 'What to read about ' + coin.name);
    }
    const section = (id) => document.getElementById(id)?.closest('section');
    const whales = section('b-whales');
    if (whales) whales.style.display = 'none';
    const whaleTab = tabs && tabs.querySelector('[data-a="whales"]');
    if (whaleTab) whaleTab.style.display = 'none';

    const fact = (label, value, sub) => '<div><dt>' + esc(label) + '</dt><dd><b style="overflow-wrap:anywhere;">' + esc(value == null || value === '' ? 'Not listed' : value) + '</b>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</dd></div>';
    p383Html(section('b-size'), '<header><h2 class="w-h2" id="b-size">How big it is</h2></header><dl class="w-nums">' +
      fact('Market cap', coin.mcap, coin.rank ? 'Number ' + coin.rank + ' of all coins' : '') +
      fact('24 h volume', coin.vol24h, '') +
      fact('Money in the pools', coin.pool, '') +
      fact('Lands on', landing, coin.name + ' (' + coin.sym + ')') +
      fact('Places to trade', coin.dex || 'Not listed', '') +
      '</dl>');
    p383Html(section('b-depth'), '<header><h2 class="w-h2" id="b-depth">If you sell again</h2></header><p class="w-block__n">' +
      esc(coin.sym) + ': ' + esc(isCoinTradable(coin) ? (coin.sellStatus || 'Demo · swap-sim verified') : 'Not checked yet') +
      '. Recorded pool size: ' + esc(coin.pool || 'Not listed') + '. A larger sale can move the price more.</p>');
    p383Html(section('b-signals'), '<header><h2 class="w-h2" id="b-signals">Read before you buy</h2></header><dl class="w-facts">' +
      '<div class="w-fact"><dt><span>Coin</span></dt><dd>' + esc(coin.name) + ' (' + esc(coin.sym) + ')</dd></div>' +
      '<div class="w-fact"><dt><span>Network</span></dt><dd>' + esc(landing) + '</dd></div>' +
      '<div class="w-fact"><dt><span>Contract</span></dt><dd style="overflow-wrap:anywhere;">' + esc(contractText) + '</dd></div>' +
      '<div class="w-fact"><dt><span>world.lol fee</span></dt><dd>' + rate + '</dd></div>' +
      '</dl>');

    const guide = [...document.querySelectorAll('main section.m-panel')].find((el) => /Token guide/.test(el.querySelector('small')?.textContent || ''));
    if (guide) p383Html(guide, '<small>' + esc(aisle[0]) + ' · Token guide</small><h2>' + esc(coin.name) + ' · ' + esc(coin.sym) + '</h2>' +
      '<p><strong>' + esc(coin.name) + ' (' + esc(coin.sym) + ')</strong></p>' +
      '<p>Your order lands on ' + esc(landing) + '. Available networks: ' + esc((coin.chains && coin.chains.length ? coin.chains : [coin.chain]).map(chainKey).join(', ')) + '.</p>' +
      '<h3>Contract on ' + esc(landing) + '</h3><p style="overflow-wrap:anywhere;"><code>' + esc(contractText) + '</code></p>' +
      '<h3>Fees</h3><p>The world.lol fee for ' + esc(coin.sym) + ' is ' + rate + '. A $25 buy has a ' + p383FeeLabel(econ.rawFeeUsd) + ' shop fee and earns +' + econ.lol + ' LOL, plus $' + econ.networkBridgeFeeUsd.toFixed(2) + ' for network and bridge.</p>' +
      '<h3>What to watch</h3><p>Check the network and contract before sending ' + esc(coin.sym) + ' to another wallet. Prices can fall.</p>');

    const chartNet = document.querySelector('.w-chart img.w-coin__on');
    if (chartNet) {
      const want = p383ChainIcon(landing);
      if (chartNet.getAttribute('src') !== want) chartNet.setAttribute('src', want);
      if (chartNet.alt !== landing) chartNet.alt = landing;
    }
    const subtitle = document.querySelector('.w-chart__n p');
    if (subtitle) p383Text(subtitle, coin.sym + ' on ' + landing);

    const perp = document.querySelector('.w-pbar__s')?.parentElement;
    if (perp) {
      const title = perp.querySelector('b');
      const market = (window.WL_CATALOG && window.WL_CATALOG.perps || {})[coin.sym];
      if (market) {
        p383Text(title, 'Trade ' + coin.sym + ' perp');
        if (perp.tagName === 'A') perp.setAttribute('href', '../home/' + vf + '#/perps/' + coin.sym);
      } else perp.style.display = 'none';
    }
  }

  function p383BillRow(dl, key, label, value) {
    let row = dl.querySelector('[data-p383-bill="' + key + '"]');
    if (!row) {
      row = document.createElement('div');
      row.setAttribute('data-p383-bill', key);
      row.innerHTML = '<dt></dt><dd></dd>';
      dl.appendChild(row);
    }
    p383Text(row.querySelector('dt'), label);
    p383Text(row.querySelector('dd'), value);
  }

  function p383HomeQuotes() {
    if (!p383IsHome()) return;
    const st = loadState();
    const p = PERSONAS[st.personaId] || PERSONAS.guest;
    document.querySelectorAll('.w-buy').forEach((box) => {
      const pt = box.querySelector('[data-act="pt.buy"]');
      const dl = box.querySelector('dl.w-bill');
      if (!dl) return;
      if (pt) {
        const coin = resolveCoin(String(pt.dataset.a || '').split(':')[0]);
        if (!coin) return;
        const inp = box.querySelector('input[data-in="pt.type"]');
        const amount = inp && Number(inp.value) > 0 ? roundCents(Number(inp.value)) : Number(String(pt.dataset.a).split(':')[1] || 25);
        const e = calcItemEconomics({ id: coin.id, usd: amount, isPerp: true, side: 'buy', chain: 'HyperEVM' });
        dl.querySelectorAll('dt').forEach((dt) => {
          const label = dt.textContent.trim();
          const dd = dt.parentElement.querySelector('dd');
          if (!dd) return;
          if (/^Network (and|&) bridge/.test(label)) {
            p383Text(dt, 'Network & bridge (HyperEVM route)');
            p383Text(dd, '$' + e.networkBridgeFeeUsd.toFixed(2));
          } else if (/^Leaves your wallet|^You pay/.test(label)) {
            p383Text(dd, '$' + e.buyLeaves.toFixed(2));
            dd.setAttribute('data-p383-home-pay', '1');
          } else if (/^world\.lol/.test(label)) p383Text(dd, p383FeeLabel(e.rawFeeUsd));
          else if (/^2× LOL/.test(label)) p383Text(dd, '+' + e.lol + ' LOL');
        });
        const action = coin.id + ':' + amount;
        box.querySelectorAll('[data-act="pt.buy"], [data-act="addUsd"]').forEach((b) => {
          if (b.dataset.a !== action) b.dataset.a = action;
          if (b.dataset.act === 'addUsd') {
            const target = b.querySelector('span') || b;
            p383Text(target, 'Add $' + amount + ' to the cart');
          }
        });
        return;
      }
      const add = box.querySelector('[data-act="coin.add"], [data-act="direct"]');
      if (!add) return;
      const coin = resolveCoin(String(add.dataset.a || '').split(':')[0]);
      if (!coin || coin.isPerp) return;
      const inp = box.querySelector('input[data-in="coin.type"]');
      const amount = inp && Number(inp.value) > 0 ? roundCents(Number(inp.value)) : 25;
      const chain = p383SelectedChain(coin.id);
      const e = calcItemEconomics({ id: coin.id, usd: amount, side: 'buy', chain });
      box.querySelectorAll('[data-act="coin.land"]').forEach((b) => {
        const ch = chainKey(String(b.dataset.a || '').split(':').slice(1).join(':'));
        const pressed = ch === chain ? 'true' : 'false';
        if (b.getAttribute('aria-pressed') !== pressed) b.setAttribute('aria-pressed', pressed);
      });
      const land = box.querySelector('.w-buy__net > b');
      if (land) p383Text(land, chain);
      dl.querySelectorAll('dt').forEach((dt) => {
        if (/^(Store fee|world\.lol fee)/.test(dt.textContent.trim())) {
          p383Text(dt, 'world.lol fee ' + (e.isMeme ? '1%' : '0.25%'));
          p383Text(dt.parentElement.querySelector('dd'), p383FeeLabel(e.rawFeeUsd));
        }
      });
      p383BillRow(dl, 'chain', 'Lands on', chain);
      p383BillRow(dl, 'network', 'Network & bridge (' + chain + ')', '$' + e.networkBridgeFeeUsd.toFixed(2));
      p383BillRow(dl, 'total', 'You pay (all-in)', '$' + e.buyLeaves.toFixed(2));
      const summary = box.querySelector('details.s-more > summary');
      if (summary) p383Text(summary, 'You pay $' + e.buyLeaves.toFixed(2) + ' · ' + chain + ' · +' + e.lol + ' LOL');
      const addBtn = box.querySelector('[data-act="coin.add"]');
      if (addBtn) p383Text(addBtn.querySelector('span') || addBtn, 'Add $' + amount + ' to cart');
      const direct = box.querySelector('[data-act="direct"]');
      if (direct) p383Text(direct, 'Buy Now · You pay $' + e.buyLeaves.toFixed(2));
      document.querySelectorAll('ul.w-where > li').forEach((li) => {
        const b = li.querySelector('b');
        if (!b) return;
        const name = [...b.childNodes].filter((n) => n.nodeType === 3).map((n) => n.nodeValue).join('').trim();
        const small = b.querySelector('small');
        if (chainKey(name) === chain) {
          if (!small) { const sm = document.createElement('small'); sm.textContent = 'It lands here'; b.appendChild(sm); }
        } else if (small && /It lands here/.test(small.textContent)) small.remove();
      });
      const subtitle = document.querySelector('.w-chart__n p');
      if (subtitle && subtitle.textContent.trim().startsWith(coin.sym + ' on ')) p383Text(subtitle, coin.sym + ' on ' + chain);
    });
  }


  const P383_SYNCED = ['BTC', 'ETH', 'SOL', 'HYPE', 'DOGE', 'LINK', 'SUI', 'XRP'];
  const p383Signed = (n, digits) => (n >= 0 ? '+' : '−') + Math.abs(Number(n) || 0).toFixed(digits) + '%';

  function p383SyncPrices() {
    const perps = (window.WL_CATALOG && window.WL_CATALOG.perps) || {};
    const ids = new Set(P383_SYNCED.map((s) => perps[s] && perps[s].coinId).filter(Boolean));
    document.querySelectorAll('article[data-coin]').forEach((tile) => {
      const id = tile.dataset.coin;
      if (!ids.has(id)) return;
      const c = COINS[id];
      if (!c) return;
      const price = tile.querySelector('[data-testid="tile-price"], .p-price');
      if (!price) return;
      const formatted = formatPrice(c.price);
      p383Text(price, formatted);
      const win = tile.querySelector('.p-window > span');
      const label = win ? win.textContent.trim() : '';
      const move = label === '24H' || label === '1D' ? c.move24h : label === '7D' ? c.move7d : label === '30D' ? c.move30d : null;
      if (move != null && Number.isFinite(Number(move))) {
        const ch = tile.querySelector('[data-testid="tile-change"], .p-change');
        if (ch) {
          p383Text(ch, (Number(move) >= 0 ? '+' : '−') + Math.abs(Number(move)).toFixed(1) + '%');
          if (ch.classList.contains('up') !== (move >= 0)) ch.classList.toggle('up', move >= 0);
          if (ch.classList.contains('down') !== (move < 0)) ch.classList.toggle('down', move < 0);
        }
        const from = tile.querySelector('.p-window small');
        const start = formatPrice(c.price / (1 + Number(move) / 100));
        if (from) p383Text(from, 'from ' + start);
        if (tile.dataset.move !== String(move)) tile.dataset.move = String(move);
        const look = tile.querySelector('a.w-tile__look');
        if (look) {
          const desc = c.name + ' · ' + formatted + ' · ' + label + ' ' + (Number(move) >= 0 ? '+' : '−') + Math.abs(Number(move)).toFixed(1) + '% · from ≈' + start + ' · ' + String(c.chain || '').toLowerCase();
          if (look.getAttribute('title') !== desc) look.setAttribute('title', desc);
          const aria = 'Learn more about ' + desc;
          if (look.getAttribute('aria-label') !== aria) look.setAttribute('aria-label', aria);
        }
      }
      tile.querySelectorAll('.p-stats > div').forEach((d) => {
        const dt = (d.querySelector('dt')?.textContent || '').trim();
        const dd = d.querySelector('dd');
        if (!dd) return;
        if (/^Pool$/i.test(dt) && c.pool) {
          // Keep the established rounded LINK hero presentation.
          const value = id === 'chainlink' ? '~$24.1M' : '~' + c.pool;
          p383Text(dd, value);
        }
      });
    });

    // Home's Perps market grid and any other Home links to these markets.
    document.querySelectorAll('a[href^="#/perps/"]').forEach((a) => {
      const m = (a.getAttribute('href') || '').match(/^#\/perps\/([A-Z0-9]+)$/);
      if (!m || !P383_SYNCED.includes(m[1])) return;
      const sym = m[1], market = perps[sym];
      const c = market && COINS[market.coinId];
      if (!c) return;
      if (a.classList.contains('g22-tile')) {
        p383Text(a.querySelector(':scope > div > b'), formatPrice(P383_FOUNDER_CHOICES.Q1_spotData === 'dec23' ? market.mark : c.price));
        const change = a.querySelector(':scope > div > span');
        if (change) p383Text(change, p383Signed(market.d1, 2) + ' · 24H');
        const levEm = a.querySelector('strong > em');
        if (levEm && market.maxLev) p383Text(levEm, market.maxLev + '× max');
      }
    });

    // Other Perps market cards.
    document.querySelectorAll('a.mkt48[href*="perps"]').forEach((a) => {
      const sym = (a.querySelector('.row48 b')?.textContent || '').trim();
      if (!P383_SYNCED.includes(sym)) return;
      const c = perps[sym] && { move24h: perps[sym].d1 };
      if (!c) return;
      const change = a.querySelector('.move48');
      const row = change && change.parentElement;
      if (row) p383Text(row.querySelector('strong'), formatPrice(P383_FOUNDER_CHOICES.Q1_spotData === 'dec23' ? perps[sym].mark : c.price));
      if (change) p383Text(change, p383Signed(c.move24h, 2));
      if (a.classList.contains('dn48') !== (c.move24h < 0)) a.classList.toggle('dn48', c.move24h < 0);
      if (a.classList.contains('up48') !== (c.move24h >= 0)) a.classList.toggle('up48', c.move24h >= 0);
    });

    if (/\/perps(-[a-z]+)?\//.test(location.pathname)) {
      const market = resolvePerpMarket();
      if (market && P383_SYNCED.includes(market.sym)) {
        const c = { move24h: market.d1 };
        document.querySelectorAll('small').forEach((el) => {
          if (!/^24h change$/i.test(el.textContent.trim())) return;
          const b = el.parentElement && el.parentElement.querySelector('b');
          if (!b || !c) return;
          p383Text(b, p383Signed(c.move24h, 2));
          if (b.classList.contains('up48') !== (c.move24h >= 0)) b.classList.toggle('up48', c.move24h >= 0);
          if (b.classList.contains('dn48') !== (c.move24h < 0)) b.classList.toggle('dn48', c.move24h < 0);
        });
      }
    }
  }

  function p383Header() {
    const st = loadState();
    const p = PERSONAS[st.personaId] || PERSONAS.guest;
    const shortName = p.id === 'guest' ? 'Connect' : p.shortName.split('·')[0].trim();
    const label = p.id === 'guest' ? 'Connect wallet' : shortName + ' · ' + compactUsd(getPersonaTotalPortfolio(st, p.id));
    document.querySelectorAll('.w-walletbtn, [data-p29-wallet-btn]').forEach((btn) => {
      const b = btn.querySelector('b');
      p383Text(b || btn, label);
      if (btn.getAttribute('data-p29-open-personas') !== '1') btn.setAttribute('data-p29-open-personas', '1');
      if (btn.getAttribute('data-act') !== 'wal.open') btn.setAttribute('data-act', 'wal.open');
    });
    document.querySelectorAll('.p34-perps-header__pill--solid').forEach((btn) => p383Text(btn, label));
    if (isPhone()) {
      document.querySelectorAll('.wallet-choice, [data-act="demo.people"]').forEach((btn) => {
        const showTotal = /[/](perps(-[a-z]+)?|markets|market-grid|positions|swing|limit|partial-stop)[/]/.test(location.pathname);
      const want = p.id === 'guest' ? 'Demo · Connect' : showTotal ? shortName + ' · ' + compactUsd(getPersonaTotalPortfolio(st, p.id)) : 'Demo · ' + shortName;
        if (btn.textContent.trim() !== want) {
          const svg = btn.querySelector('svg');
          btn.textContent = want + (svg ? ' ' : '');
          if (svg) btn.appendChild(svg);
        }
      });
    }
  }

  function p383Orders() {
    if (!location.pathname.includes('/order-and-receipt/')) return;
    const st = loadState();
    const p = PERSONAS[st.personaId] || PERSONAS.guest;
    const main = document.querySelector('main') || document.body;
    let root = document.getElementById('p383-orders-root');
    if (!root) {
      root = document.createElement('section');
      root.id = 'p383-orders-root';
      root.style.cssText = 'max-width:1180px;margin:18px auto 64px;padding:16px;background:#fff;color:#191622;border:1px solid #e6e0d4;border-radius:16px;font-family:Figtree,system-ui,sans-serif;box-sizing:border-box;';
      main.insertBefore(root, main.firstChild);
    }
    Array.from(main.children).forEach((ch) => {
      if (ch !== root && ch.style.display !== 'none') ch.style.display = 'none';
    });
    const orders = (st.orders || []).filter((o) => o.persona === p.id);
    const usd = (n) => '$' + Number(n || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const vf = viewFile();
    const rows = orders.map((o) => {
      const date = o.at ? new Date(o.at).toLocaleString('en-US', { timeZone: 'America/Denver', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) + ' MT' : '';
      return '<article data-p383-order="' + esc(o.id) + '" style="border:1px solid #ebe5da;border-radius:12px;padding:14px;margin:12px 0;overflow-wrap:anywhere;">' +
        '<h2 style="font-size:17px;margin:0 0 8px;">' + esc(o.id) + ' · Complete</h2>' +
        '<p style="margin:0 0 8px;color:#5a5762;">' + esc(date) + '</p>' +
        (o.items || []).map((i) => '<div>' + (i.label ? esc(i.label) : (i.side === 'sell' ? 'Sell ' : 'Buy ') + esc(i.sym || i.id)) + ' ' + usd(i.usd) + (i.chain ? ' · ' + esc(i.chain) : '') + '</div>').join('') +
        '<p style="margin:8px 0 0;"><strong>' + (Number(o.buyLeaves) > 0 ? 'You paid ' + usd(o.buyLeaves) : '') +
        (Number(o.sellArrives) > 0 ? (Number(o.buyLeaves) > 0 ? ' · ' : '') + 'You received ' + usd(o.sellArrives) : '') +
        '</strong> · Fees ' + usd(o.fees) + ' · +' + esc(Number(o.lolGain || 0)) + ' LOL</p>' +
        (() => {
          const perpBuys = (o.items || []).filter((it) => (it.side || 'buy') === 'buy' && (it.isPerp || (resolveCoin(it.id) || {}).isPerp));
          const depDed = typeof o.vaultHaircut === 'number'
            ? roundCents(o.vaultHaircut)
            : roundCents(perpBuys.reduce((a, it) => { const c = resolveCoin(it.id) || {}; const cr = roundCents(it.usd * (1 - (c.depositFeeRate || 0.001))); return a + (it.usd - cr); }, 0));
          const perpPrincipal = roundCents(perpBuys.reduce((a, it) => a + Number(it.usd || 0), 0));
          const creditedPrincipal = roundCents(perpPrincipal - depDed);
          return depDed > 0 ? '<p style="margin:4px 0 0;color:#5a5762;" data-p386-deposit-deduction="1">Internal Ensemble deposit deduction: −' + usd(depDed) + ' · Credited principal ' + usd(creditedPrincipal) + '</p>' : '';
        })() +
        '<p style="margin:4px 0 0;">Wallet ' + usd(o.beforeTotal) + ' → ' + usd(o.afterTotal) + '</p></article>';
    }).join('');
    p383Html(root, '<h1 style="font-size:24px;margin:0 0 8px;">' + esc(p.id === 'guest' ? 'Orders' : p.name + ' · Orders') + '</h1>' +
      '<p style="margin:0 0 12px;">' + (p.id === 'guest' ? 'Connect a Demo wallet to see its orders.' : 'Wallet total ' + usd(getPersonaTotalPortfolio(st, p.id)) + ' · ' + orders.length + (orders.length === 1 ? ' order' : ' orders')) + '</p>' +
      '<a href="../your-coins/' + vf + '">Your coins</a> · <a href="../home/' + vf + '">Back to Home</a>' +
      (rows || '<p>No Demo orders placed yet in this wallet.</p>'));
  }

  function p383PerpNotices() {
    const path = location.pathname;
    const onShelf = /\/(perp-tokens|explore)\//.test(path);
    const homePerps = p383IsHome() && /^#\/perps\/tokens/.test(location.hash);
    if (!onShelf && !homePerps && !/\/(ivol|vol|bear)\//.test(path)) return;
    document.querySelectorAll('article[data-coin^="pt-"]').forEach((tile) => {
      const c = resolveCoin(tile.dataset.coin);
      if (!c || !c.isPerp) return;
      let note = tile.querySelector('[data-p383-shutdown]');
      if (!note) {
        note = document.createElement('p');
        note.setAttribute('data-p383-shutdown', c.id);
        note.style.cssText = 'margin:8px 0 0;padding:8px;border-radius:8px;background:#fff;color:#1b1a1f;font-size:12px;line-height:1.35;position:relative;z-index:2;';
        note.textContent = P383_SHUTDOWN;
        tile.appendChild(note);
      }
      if (onShelf) {
        const look = tile.querySelector('a.w-tile__look');
        const dest = ['pt-ivol', 'pt-vol', 'pt-bear'].includes(c.id)
          ? '../' + c.dest + '/' + viewFile()
          : '../home/' + viewFile() + '#/perps/tokens/' + encodeURIComponent(c.sym);
        if (look && look.getAttribute('href') !== dest) look.setAttribute('href', dest);
      }
    });
  }

  var p383HeroUserScrolled = false;
  function p383HeroScroll() {
    if (!p383IsHome()) return;
    const hero = document.querySelector('section.p-picks');
    if (!hero) return;
    // The storefront can replace the hero after a wallet connects. Restore its ranking.
    const persona = loadState().personaId || 'guest';
    const current = [...hero.querySelectorAll('article[data-coin]')].map((t) => t.dataset.coin).join(',');
    if (hero.querySelectorAll('article[data-coin]').length > 1 &&
        (hero.dataset.p383HeroPersona !== persona || hero.dataset.p37HeroRanked !== current || !hero.dataset.p383Floor)) {
      syncHomePage(loadState());
    }
    if (!loadState().personaId || loadState().personaId === 'guest') {
      const tiles = [...hero.querySelectorAll('article[data-coin]')];
      const container = tiles[0] && tiles[0].parentElement;
      if (container) {
        const sorted = tiles.slice().sort((a, b) => {
          const ai = P383_FIXED_HERO.indexOf(a.dataset.coin), bi = P383_FIXED_HERO.indexOf(b.dataset.coin);
          return (ai < 0 ? 99 : ai) - (bi < 0 ? 99 : bi);
        });
        if (sorted.some((t, i) => t !== tiles[i])) sorted.forEach((t) => container.appendChild(t));
      }
    }
    if (isPhone() && !p383HeroUserScrolled) {
      if (hero.scrollLeft !== 0) hero.scrollLeft = 0;
      hero.querySelectorAll('*').forEach((el) => {
        if (el.scrollLeft && el.querySelector('article[data-coin]')) el.scrollLeft = 0;
      });
    }
  }

  function p383CategoryMenus() {
    const vf = viewFile();
    // A selected category must not show the old, unrelated Blue chips content below it.
    const selected = document.getElementById('p38-cat-panel');
    if (selected && location.pathname.includes('/category/')) {
      const main = selected.parentElement;
      [...main.children].forEach((ch) => {
        if (ch === selected || ch.matches('nav.w-hop, script, style')) return;
        if (ch.style.display !== 'none') ch.style.display = 'none';
      });
    }

    document.querySelectorAll('a[href*="category/"], a[href^="#/cat/"], a[href^="#/category/"]').forEach((a) => {
      const label = (a.textContent || '').trim().toLowerCase().replace(/\s+/g, ' ');
      const slug = CAT_SLUGS[label];
      if (!slug) return;
      const want = slug === 'perp-tokens' ? pagesPrefix() + 'perp-tokens/' + vf : pagesPrefix() + 'category/' + vf + '?cat=' + encodeURIComponent(slug);
      if (a.getAttribute('href') !== want) a.setAttribute('href', want);
    });
    // Wallet navigation on every unified page opens the active wallet.
    document.querySelectorAll('a[href]').forEach((a) => {
      const h = a.getAttribute('href') || '';
      const m = h.match(/^(?:.*\/)?(?:home\/(?:desktop|phone)\.html)?#\/(portfolio|orders)$/);
      if (!m) return;
      const target = pagesPrefix() + (m[1] === 'portfolio' ? 'your-coins' : 'order-and-receipt') + '/' + vf;
      if (a.getAttribute('href') !== target) a.setAttribute('href', target);
    });
  }

  let p383Running = false;
  function p383Sync() {
    if (p383Running || !document.body) return;
    p383Running = true;
    try {
      p383Header();
      p383CategoryMenus();
      p383CoinDetails();
      p383HomeQuotes();
      p383SyncPrices();
      p383Orders();
      p383PerpNotices();
      p383HeroScroll();
      if (document.querySelector('button[data-act="trio"]')) {
        // Only rewrite pack cards when their displayed quote or logo is stale.
        const st = loadState();
        const p = PERSONAS[st.personaId] || PERSONAS.guest;
        let stale = false;
        document.querySelectorAll('section.s-box button[data-act="trio"]').forEach((btn) => {
          let legs = [];
          try { legs = JSON.parse(btn.dataset.a || '[]'); } catch (_) {}
          if (!Array.isArray(legs) || !legs.length) return;
          const total = roundCents(legs.reduce((sum, l) => {
            const c = resolveCoin(l.id);
            return sum + calcItemEconomics({ id: l.id, usd: Number(l.usd) || 0, side: 'buy', chain: c ? resolveChainForPersona(c, p, l.chain || '') : l.chain }).buyLeaves;
          }, 0));
          const box = btn.closest('section.s-box');
          if (btn.dataset.p37Allin !== total.toFixed(2) || btn.textContent !== 'Add all 3 · $' + total.toFixed(2)) stale = true;
          const totalEl = box && box.querySelector('.s-total');
          if (totalEl && !totalEl.textContent.trim().startsWith('$' + total.toFixed(2) + ' with fees')) stale = true;
          if (box) [...box.querySelectorAll('.s-items > span')].forEach((item, i) => {
            const c = legs[i] && resolveCoin(legs[i].id);
            const img = item.querySelector('.w-coin__f img');
            if (c && c.logo && img && !img.src.endsWith('/' + c.logo)) stale = true;
          });
        });
        if (stale) syncHomePackPrices();
      }
      p383SnapshotLabels();
      p383NavOnly();
    } finally {
      p383Running = false;
    }
  }

  function p383SnapshotLabels() {
    const main = document.querySelector('main');
    if (!main) return;
    const path = location.pathname;
    const hash = location.hash || '';
    const perps = /\/(perps(-[a-z]+)?|markets|market-grid|positions|swing|limit|partial-stop|ivol|vol|bear|perp-tokens)\//.test(path)
      || (p383IsHome() && /^#\/perps(?:\/|$)/.test(hash));
    let note = document.getElementById('p383-snapshot');
    if (!note) {
      note = document.createElement('div');
      note.id = 'p383-snapshot';
      note.style.cssText = 'padding:8px 16px;background:#fff;color:#191622;text-align:center;font-size:13px;font-weight:600;line-height:1.4;border-bottom:1px solid #ebe5da;';
      main.parentElement.insertBefore(note, main);
    } else if (note.nextElementSibling !== main && note.parentElement !== main.parentElement) {
      main.parentElement.insertBefore(note, main);
    }
    const genericPt = path.includes('/coin/') && (new URLSearchParams(location.search).get('coin') || '').startsWith('pt-');
    const isPerps = perps || genericPt;
    if (genericPt) {
      const id = new URLSearchParams(location.search).get('coin');
      if (COINS[id] && !document.getElementById('p383-generic-pt-shutdown')) {
        const warning = document.createElement('p');
        warning.id = 'p383-generic-pt-shutdown';
        warning.style.cssText = 'margin:12px 16px;padding:10px;background:#fff;color:#191622;font-size:13px;line-height:1.4;';
        warning.textContent = P383_SHUTDOWN;
        main.insertBefore(warning, main.firstChild);
      }
    }
    const primary = isPerps ? 'Perps snapshot: Dec 25' : 'Spot snapshot: Dec 23';
    const secondary = isPerps ? 'Spot snapshot: Dec 23' : 'Perps snapshot: Dec 25';
    p383Html(note, '<strong data-p383-primary-snapshot="' + (isPerps ? 'perps' : 'spot') + '">' + primary + '</strong>' +
      '<span style="font-weight:400;color:#5a5762;"> · ' + secondary + '</span>');
  }

  function p383NavOnly() {
    const old = [...document.querySelectorAll('.sim14')];
    old.forEach((sim) => {
      const m = (location.hash || '').match(/^#\/perps\/tokens\/([^/?]+)/);
      let sym = m ? decodeURIComponent(m[1]) : '';
      if (!PT_SIM_DATA[sym]) {
        const pt = new URLSearchParams(location.search).get('pt') || '';
        const fromQuery = Object.keys(PT_SIM_DATA).find((k) => PT_SIM_DATA[k].id === pt);
        const selected = sim.querySelector('#sim-token');
        const initial = fromQuery || sim.dataset.p383NavToken || (selected && selected.value);
        sym = PT_SIM_DATA[initial] ? initial : 'iVOL';
      }
      const box = document.createElement('section');
      box.className = 'p38-sim p383-nav-only';
      if (!document.getElementById('p38-hedge-sim')) box.id = 'p38-hedge-sim';
      box.style.cssText = 'margin:16px 0;padding:16px;background:#fff;border:1px solid #e6e0d4;border-radius:16px;font-family:Figtree,system-ui,sans-serif;color:#191622;box-sizing:border-box;';
      let win = '30D';
      let request = 0;
      const render = () => {
        const req = ++request;
        const d = PT_SIM_DATA[sym];
        const w = d[win];
        const button = (attr, value, label, active) => '<button type="button" ' + attr + '="' + esc(value) + '" aria-pressed="' + active + '" style="padding:6px 10px;border-radius:8px;border:1px solid ' + (active ? '#9e1b32' : '#d9d2c5') + ';background:' + (active ? '#9e1b32' : '#fff') + ';color:' + (active ? '#fff' : '#191622') + ';font-weight:700;font-size:12px;cursor:pointer;">' + esc(label) + '</button>';
        box.innerHTML =
          '<h3 style="margin:0 0 4px;font-size:16px;font-weight:800;">Historical NAV</h3>' +
          '<p style="margin:0 0 12px;font-size:12px;color:#6b6679;">Perps snapshot: Dec 25. Historical NAV and percent change only. Past NAV changes do not predict future results.</p>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">' +
            Object.keys(PT_SIM_DATA).map((k) => button('data-p38-sim', 'sym:' + k, k, k === sym)).join('') +
          '</div>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">' +
            ['1D', '7D', '30D', 'Sep30'].map((k) => button('data-p38-sim', 'win:' + k, k === 'Sep30' ? 'Since Sep 30' : k, k === win)).join('') +
          '</div>' +
          '<div data-p38-sim-output style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;background:#faf8f4;border:1px solid #ebe5da;border-radius:12px;padding:12px;">' +
            '<div><small style="color:#6b6679;font-size:11px;display:block;">' + esc(sym) + ' · Start NAV → Current NAV</small><strong>' + p383Nav(w.base) + ' → ' + p383Nav(d.nav) + '</strong></div>' +
            '<div><small style="color:#6b6679;font-size:11px;display:block;">Historical NAV Change (' + (win === 'Sep30' ? 'Since Sep 30' : win) + ')</small><strong style="color:' + (w.pct >= 0 ? '#0d7a5f' : '#b91c1c') + ';">' + p383Signed(w.pct, 2) + '</strong></div>' +
          '</div>' +
          '<svg role="img" aria-label="' + esc(sym) + ' historical NAV" viewBox="0 0 540 106" preserveAspectRatio="none" style="display:block;width:100%;height:106px;margin-top:12px;color:#9e1b32;"><path d="" fill="none" stroke="currentColor" stroke-width="2.6" vector-effect="non-scaling-stroke"></path></svg>' +
          ((document.querySelector('.s-token') && (document.querySelector('.s-token').textContent || '').includes('If this vault is shut down'))
            ? ''
            : '<p style="margin:10px 0 0;font-size:12px;line-height:1.4;">' + esc(P383_SHUTDOWN) + '</p>');
        const heroCard = document.querySelector('.s-token');
        if (heroCard && (heroCard.textContent || '').includes('If this vault is shut down')) {
          document.querySelectorAll('.w-prisk--shutdown').forEach((el) => { el.style.display = 'none'; });
        }
        p383LoadPtHistory().then((history) => {
          if (req !== request || !box.isConnected) return;
          const svg = box.querySelector('svg');
          p383DrawNav(svg, p383Series(history, sym, win), 540, 106);
          svg.setAttribute('aria-label', sym + ' historical NAV · ' + (win === 'Sep30' ? 'Since Sep 30' : win));
        });
      };
      box.addEventListener('click', (ev) => {
        const b = ev.target.closest('button[data-p38-sim]');
        if (!b) return;
        ev.preventDefault(); ev.stopPropagation();
        const [k, v] = b.dataset.p38Sim.split(':');
        if (k === 'sym' && PT_SIM_DATA[v]) sym = v;
        if (k === 'win') win = v;
        render();
      });
      sim.replaceWith(box);
      render();
    });
  }

  let p383PtHistory = null;
  function p383LoadPtHistory() {
    if (window.WD && window.WD.ptok) return Promise.resolve(window.WD.ptok);
    if (!p383PtHistory) {
      p383PtHistory = fetch(p383Root() + 'store/data/ptok.js').then((r) => r.text()).then((txt) => {
        const start = txt.indexOf('{');
        const end = txt.lastIndexOf('}');
        return JSON.parse(txt.slice(start, end + 1));
      }).catch(() => null);
    }
    return p383PtHistory;
  }
  function p383Nav(n) {
    if (n >= 1) return '$' + Number(n).toFixed(4);
    return '$' + Number(n).toPrecision(4);
  }
  function p383DrawNav(svg, values, width, height) {
    if (!svg || !values || values.length < 2) return;
    const step = Math.max(1, Math.ceil(values.length / 160));
    const pts = values.filter((_, i) => i % step === 0);
    if (pts[pts.length - 1] !== values[values.length - 1]) pts.push(values[values.length - 1]);
    const lo = Math.min(...pts), hi = Math.max(...pts);
    const range = hi - lo || 1;
    const d = pts.map((v, i) => (i ? 'L' : 'M') + (i / (pts.length - 1) * width).toFixed(2) + ' ' + (height - 5 - (v - lo) / range * (height - 10)).toFixed(2)).join('');
    const path = svg.querySelector('path');
    if (path) path.setAttribute('d', d);
    svg.setAttribute('data-points', String(pts.length));
  }
  function p383Series(history, sym, period) {
    const t = history && history.t && history.t[sym];
    const d = PT_SIM_DATA[sym];
    if (!d) return [];
    const key = { d: '1D', w: '7D', m: '30D', y: 'Sep30', '1D': '1D', '7D': '7D', '30D': '30D', sinceSep30: 'Sep30', Sep30: 'Sep30' }[period] || '1D';
    const hours = { '1D': 24, '7D': 168, '30D': 720, Sep30: Infinity }[key];
    let values = [];
    if (t && Array.isArray(t.h) && t.h.length) {
      const end = t.h[t.h.length - 1][0];
      values = t.h.filter((x) => Array.isArray(x) && Number.isFinite(Number(x[1])) && (hours === Infinity || x[0] >= end - hours * 3600000)).map((x) => Number(x[1]));
    }
    const w = d[key];
    if (values.length < 2) values = [w.base, d.nav];
    else {
      values[0] = w.base;
      values[values.length - 1] = d.nav;
    }
    return values;
  }

  function p383InitPerpControls() {
    if (!/\/(ivol|vol|bear|perp-tokens|explore)\//.test(location.pathname) && !p383IsHome()) return;
    const periods = {
      d: { label: '24H', key: '1D', start: 'Dec 24' },
      w: { label: '7D', key: '7D', start: 'Dec 18' },
      m: { label: '30D', key: '30D', start: 'Nov 25' },
      y: { label: 'Since Sep 30', key: 'Sep30', start: 'Sep 30' }
    };
    let chartRequest = 0;
    const setPeriod = async (period) => {
      const info = periods[period];
      if (!info) return;
      const request = ++chartRequest;
      document.querySelectorAll('[data-act="ptSpan"]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.a === period ? 'true' : 'false'));
      const history = await p383LoadPtHistory();
      if (request !== chartRequest) return;
      document.querySelectorAll('article[data-coin^="pt-"]').forEach((tile) => {
        const c = resolveCoin(tile.dataset.coin);
        if (!c || !PT_SIM_DATA[c.sym]) return;
        const d = PT_SIM_DATA[c.sym], w = d[info.key];
        const svg = tile.querySelector('svg.nav-tape');
        if (svg) {
          const vb = (svg.getAttribute('viewBox') || '0 0 300 100').split(/\s+/).map(Number);
          p383DrawNav(svg, p383Series(history, c.sym, period), vb[2] || 300, vb[3] || 100);
          svg.setAttribute('aria-label', c.sym + ' NAV · ' + info.label + ' · ' + p383Signed(w.pct, 2));
          svg.setAttribute('data-p383-period', period);
        }
        p383Text(tile.querySelector('.s-nav'), 'NAV $' + d.nav + ' · ' + info.label + ' ' + p383Signed(w.pct, 2));
        tile.querySelectorAll('.nav-mark').forEach((m) => m.classList.toggle('selected', m.dataset.period === period));
      });
    };
    document.addEventListener('click', (ev) => {
      const b = ev.target && ev.target.closest && ev.target.closest('[data-act="ptSpan"]');
      if (!b) return;
      ev.preventDefault(); ev.stopImmediatePropagation();
      setPeriod(b.dataset.a);
    }, true);

  }

  function p383Init() {
    p383InitPerpControls();

    const markHeroInteraction = (ev) => {
      if (!ev.isTrusted) return;
      const hero = ev.target && ev.target.closest && ev.target.closest('section.p-picks');
      if (!hero) return;
      if (ev.type === 'wheel' && Math.abs(ev.deltaX) <= Math.abs(ev.deltaY)) return;
      if (ev.type === 'keydown' && !['ArrowLeft', 'ArrowRight', 'Home', 'End', 'Tab'].includes(ev.key)) return;
      p383HeroUserScrolled = true;
    };
    ['pointerdown', 'touchstart', 'wheel', 'keydown'].forEach((type) => document.addEventListener(type, markHeroInteraction, { capture: true, passive: true }));
    document.addEventListener('scroll', (ev) => {
      if (ev.target && ev.target.matches && ev.target.matches('section.p-picks')) p383HeroScroll();
    }, true);

    // Explicit network choice on Home's coin page.
    document.addEventListener('click', (ev) => {
      const t = ev.target;
      if (!t || !t.closest) return;
      const land = t.closest('[data-act="coin.land"]');
      if (land && p383IsHome()) {
        ev.preventDefault(); ev.stopImmediatePropagation();
        const [id, ch] = String(land.dataset.a || '').split(':');
        const c = resolveCoin(id);
        if (c && ch) {
          const st = loadState();
          p383ChainChoices[(st.personaId || 'guest') + ':' + c.id] = chainKey(ch);
          p383HomeQuotes();
        }
        return;
      }
      const copy = t.closest('[data-p383-copy], [data-act="pt.copy"]');
      if (copy) {
        ev.preventDefault(); ev.stopImmediatePropagation();
        const value = copy.dataset.p383Copy || copy.dataset.a || (copy.previousElementSibling && copy.previousElementSibling.textContent ? copy.previousElementSibling.textContent.trim() : '');
        const showManualCopy = () => {
          showToast('Copy manually: ' + value);
          let box = document.getElementById('p387-manual-copy');
          if (!box) {
            box = document.createElement('div');
            box.id = 'p387-manual-copy';
            box.setAttribute('data-p387-manual-copy', '1');
            box.style.cssText = 'position:fixed;bottom:76px;left:50%;transform:translateX(-50%);z-index:99999;background:#1b1a1f;color:#fff;padding:10px 14px;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,0.35);font:600 12px/1.4 Figtree,system-ui,sans-serif;max-width:92vw;display:flex;flex-direction:column;gap:6px;';
            document.body.appendChild(box);
          }
          box.innerHTML = '<span>Clipboard unavailable — copy manually:</span>' +
            '<div style="display:flex;gap:6px;align-items:center;">' +
              '<input type="text" readonly value="' + esc(value) + '" style="width:min(360px,72vw);padding:5px 8px;border-radius:8px;border:1px solid #444;background:#111;color:#fff;font:500 12px ui-monospace,monospace;">' +
              '<button type="button" onclick="this.closest(\'#p387-manual-copy\').remove()" style="padding:5px 8px;border-radius:8px;border:0;background:#333;color:#fff;cursor:pointer;">Close</button>' +
            '</div>';
          const inp = box.querySelector('input');
          if (inp) { try { inp.focus(); inp.select(); } catch (_) {} }
        };
        const tryExecCopy = () => {
          try {
            if (typeof document.execCommand !== 'function') return false;
            const ta = document.createElement('textarea');
            ta.value = value;
            ta.setAttribute('readonly', '');
            ta.style.cssText = 'position:fixed;top:-9999px;left:-9999px;';
            document.body.appendChild(ta);
            ta.select();
            const ok = Boolean(document.execCommand('copy'));
            ta.remove();
            return ok;
          } catch (_) { return false; }
        };
        if (value) {
          if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            Promise.resolve(navigator.clipboard.writeText(value)).then(
              () => showToast('Contract copied: ' + shortAddr(value)),
              () => { if (tryExecCopy()) showToast('Contract copied: ' + shortAddr(value)); else showManualCopy(); }
            );
          } else if (tryExecCopy()) {
            showToast('Contract copied: ' + shortAddr(value));
          } else {
            showManualCopy();
          }
        }
        return;
      }
      const a = t.closest('a[href]');
      if (a) {
        const h = a.getAttribute('href') || '';
        const m = h.match(/^#\/(portfolio|orders)(?:[/?].*)?$/);
        if (m) {
          ev.preventDefault(); ev.stopImmediatePropagation();
          location.href = pagesPrefix() + (m[1] === 'portfolio' ? 'your-coins' : 'order-and-receipt') + '/' + viewFile();
          return;
        }
        const label = (a.textContent || '').trim().toLowerCase().replace(/\s+/g, ' ');
        if (/category\//.test(h) && CAT_SLUGS[label]) {
          const want = pagesPrefix() + 'category/' + viewFile() + '?cat=' + encodeURIComponent(CAT_SLUGS[label]);
          if (CAT_SLUGS[label] !== 'perp-tokens' && h !== want) a.setAttribute('href', want);
        }
      }
    }, true);

    let timer = null;
    const schedule = () => {
      if (timer) return;
      timer = setTimeout(() => { timer = null; p383Sync(); }, 60);
    };
    document.addEventListener('input', (ev) => {
      if (p383IsHome() && ev.target.matches && ev.target.matches('.w-buy input[data-in="pt.type"], .w-buy input[data-in="coin.type"]')) schedule();
    });
    document.addEventListener('click', (ev) => {
      if (p383IsHome() && ev.target.closest && ev.target.closest('.w-buy [data-act="pt.usd"], .w-buy [data-act="coin.amt"]')) {
        const b = ev.target.closest('.w-buy [data-act="pt.usd"], .w-buy [data-act="coin.amt"]');
        const box = b.closest('.w-buy');
        const isPt = b.dataset.act === 'pt.usd';
        const inp = box.querySelector(isPt ? 'input[data-in="pt.type"]' : 'input[data-in="coin.type"]');
        const val = Number(String(b.dataset.a || '').split(':').pop());
        setTimeout(() => {
          const current = box.isConnected ? inp : document.querySelector(isPt ? '.w-buy input[data-in="pt.type"]' : '.w-buy input[data-in="coin.type"]');
          if (current && val > 0) current.value = String(val);
          p383HomeQuotes();
        }, 0);
      }
    }, true);
    window.addEventListener('hashchange', () => {
      if (p383IsHome() && (!location.hash || location.hash === '#/')) p383HeroUserScrolled = false;
      p383Sync();
      schedule();
    });
    window.addEventListener('pageshow', schedule);
    window.addEventListener('load', schedule);
    // Pass 38.9 (Gemini P2): synchronously hydrate newly inserted Home hero before first paint so legacy store pools never flash.
    window.__p389SyncHomeImmediate = () => {
      if (!p383IsHome()) return;
      const hero = document.querySelector('section.p-picks');
      if (hero) hero.dataset.p389Synced = '1';
      p383Sync();
      syncHomePage(loadState());
    };
    new MutationObserver((records) => {
      if (p383Running) return;
      if (!records.length) return;
      if (p383IsHome()) {
        const hero = document.querySelector('section.p-picks');
        if (hero && hero.dataset.p389Synced !== '1') {
          hero.dataset.p389Synced = '1';
          p383Sync();
          syncHomePage(loadState());
          return;
        }
      }
      schedule();
    }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });

    const previous = syncAll;
    syncAll = function () {
      previous();
      if (p383CoinOrderSync) p383CoinOrderSync();
      p383Sync();
    };
    window.removeEventListener('wl:state', previous);
    window.addEventListener('wl:state', syncAll);
    p383Sync();
    [200, 700, 1500, 3000].forEach((ms) => setTimeout(p383Sync, ms));
  }

  function syncAll() {
    ensureCss();
    watchCss();
    const state = loadState();
    expireChangedRisk(state);
    syncHeader(state);
    syncHomePage(state);
    syncCartPage(state);
    if (typeof perpsRefreshFn === 'function') perpsRefreshFn();
    if (typeof syncPartialStopPage === 'function') syncPartialStopPage({ fromRestore: true });
    if (typeof syncPositionsOpenOrder === 'function') syncPositionsOpenOrder();
    if (typeof p384SyncPtQuote === 'function') p384SyncPtQuote();
    syncHomePackPrices();
  }

  window.addEventListener('wl:state', syncAll);
  window.addEventListener('storage', (e) => { if (e.key === STORAGE_KEY) { syncAll(); try { window.dispatchEvent(new CustomEvent('wl:wallet-sync')); } catch (_) {} } });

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
    if (hero && (!loadState().personaId || loadState().personaId === 'guest')) reorderContainer(hero, P383_FIXED_HERO);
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
      const sellId = sellBtn.dataset.p33Sell;
      const sellUsd = Number(sellBtn.dataset.p33Usd || 25);
      const sellChain = sellBtn.dataset.p33Chain || '';
      const wasFocused = document.activeElement === sellBtn;
      addToCart(sellId, sellUsd, 'sell', false, null, sellChain);
      if (wasFocused) {
        const sel = '[data-p33-sell="' + (typeof CSS !== 'undefined' && CSS.escape ? CSS.escape(sellId) : sellId) + '"]' +
          (sellChain ? '[data-p33-chain="' + (typeof CSS !== 'undefined' && CSS.escape ? CSS.escape(sellChain) : sellChain) + '"]' : '');
        const nextBtn = document.querySelector(sel);
        if (nextBtn && typeof nextBtn.focus === 'function') nextBtn.focus({ preventScroll: true });
      }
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
        if (!isCoinTradable(coin)) { showToast((coin ? coin.sym : item.id) + ': Trading unavailable · Sell check failed.'); return; }
        if ((item.side || 'buy') === 'buy' && coin.isPerp) {
          const cap = enforceVaultCap(coin, item.usd, p.id, st);
          if (item.usd > cap.maxUsd + 0.001) { showToast('Order blocked: ' + coin.sym + ' exceeds remaining 10% vault cap ($' + cap.maxUsd.toFixed(2) + ' left)'); return; }
        }
      }
      if (!swapGroupsComplete(st.cart)) {
        showToast('Order blocked: a swap is missing one of its legs. Remove the swap and quote it again. Nothing was changed.');
        return;
      }
      const buys = st.cart.filter((i) => (i.side || 'buy') !== 'sell');
      const sells = st.cart.filter((i) => i.side === 'sell');
      const nextHoldings = getPersonaHoldings(st, p.id).map((h) => ({ ...h }));
      let reserve = getPersonaCashReserve(st, p.id);
      const perpsEqBefore = getPersonaPerpsEquity(st, p.id);
      const beforeTotal = roundCents(nextHoldings.reduce((acc, h) => acc + (Number(h.usd) || 0), 0) + reserve + perpsEqBefore);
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
        showToast('Not enough balance ($' + fundsAvailable.toFixed(2) + ' available). This order needs $' + buyLeaves.toFixed(2) + '. Nothing was changed.');
        return;
      }
      const lolGain = roundCents(st.cart.reduce((acc, i) => acc + calcItemEconomics(i).lol, 0));
      const count = st.cart.length;

      // 3) Pass 38.3 (ChatGPT P0-4): settle cash per funding position. Never pool USDC and USDT
      // together and never rewrite the remaining cash as a different asset or chain.
      const creditFunding = (id, chain, amount) => {
        if (!(amount > 0.004)) return;
        const ch = chainKey(chain || (id === 'tether' ? 'Ethereum' : 'Base'));
        const idx = nextHoldings.findIndex((h) => h.id === id && chainKey(h.chain) === ch);
        if (idx >= 0) nextHoldings[idx].usd = roundCents(nextHoldings[idx].usd + amount);
        else nextHoldings.push({ id, usd: roundCents(amount), chain: ch, contract: contractFor(id, ch) });
      };
      for (const sItem of sells) {
        const proceeds = calcItemEconomics(sItem).sellArrives;
        if (!(proceeds > 0.004)) continue;
        if (sItem.destId && sItem.destChain) {
          creditFunding(sItem.destId, sItem.destChain, proceeds);
          continue;
        }
        const usdc = nextHoldings.find((h) => h.id === 'usd-coin');
        const usdt = nextHoldings.find((h) => h.id === 'tether');
        if (usdc) creditFunding('usd-coin', usdc.chain, proceeds);
        else if (usdt) creditFunding('tether', usdt.chain, proceeds);
        else if (reserve > 0.004) reserve = roundCents(reserve + proceeds);
        else { const destFund = resolveFundingChainForPersona(p, nextHoldings); creditFunding(destFund.id, destFund.chain, proceeds); }
      }
      let need = roundCents(buyLeaves);
      if (reserve > 0.004 && need > 0.004) {
        const take = Math.min(reserve, need);
        reserve = roundCents(reserve - take);
        need = roundCents(need - take);
      }
      const fundingOrder = nextHoldings
        .map((h, i) => ({ h, i }))
        .filter((x) => FUNDING_IDS.has(x.h.id) && x.h.usd > 0.004)
        .sort((a, b) => (b.h.usd - a.h.usd) || (a.h.id === 'usd-coin' ? -1 : 1));
      for (const { h } of fundingOrder) {
        if (need <= 0.004) break;
        const take = Math.min(h.usd, need);
        h.usd = roundCents(h.usd - take);
        need = roundCents(need - take);
      }
      for (let k = nextHoldings.length - 1; k >= 0; k--) if (FUNDING_IDS.has(nextHoldings[k].id) && nextHoldings[k].usd <= 0.005) nextHoldings.splice(k, 1);
      if (need > 0.001) { showToast('Order blocked: outstanding debit of $' + Math.abs(need).toFixed(2) + '. Nothing was changed.'); return; }

      // 4) Credit buys on the chain/contract of the order leg.
      let vaultHaircut = 0;
      for (const item of buys) {
        const coin = resolveCoin(item.id) || {};
        const creditUsd = coin.isPerp ? roundCents(item.usd * (1 - (coin.depositFeeRate || 0.001))) : roundCents(item.usd);
        if (coin.isPerp) vaultHaircut += item.usd - creditUsd;
        const chain = chainKey(item.chain || resolveChainForPersona(coin, p));
        const resolvedContract = contractFor(item.id, chain);
        const legContract = (resolvedContract && !resolvedContract.startsWith('demo:')) ? resolvedContract : (item.contract || resolvedContract);
        const idx = nextHoldings.findIndex((h) => h.id === item.id && chainKey(h.chain) === chain);
        if (idx >= 0) { nextHoldings[idx].usd = roundCents(nextHoldings[idx].usd + creditUsd); nextHoldings[idx].contract = legContract; }
        else nextHoldings.push({ id: item.id, usd: creditUsd, chain, contract: legContract });
      }

      // 5) Assert portfolio conservation before committing: integer-cent fee allocation matches exact wallet debit/credit.
      const totalFeeCents = buys.reduce((acc, i) => acc + calcItemEconomics(i).totalFeeCents, 0)
        + sells.reduce((acc, i) => acc + calcItemEconomics(i).totalFeeCents, 0);
      const fees = totalFeeCents / 100;
      const afterTotal = roundCents(nextHoldings.reduce((acc, h) => acc + (Number(h.usd) || 0), 0) + reserve + perpsEqBefore);
      const expected = roundCents(beforeTotal - fees - vaultHaircut);
      if (Math.abs(afterTotal - expected) > 0.02) {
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
      st.orders.unshift({ id: orderId, at: new Date().toISOString(), persona: p.id, personaName: p.name, items: st.cart.map((x) => ({ ...x })), buyLeaves, sellArrives, fees: roundCents(fees), vaultHaircut: roundCents(vaultHaircut), lolGain, beforeTotal, afterTotal, remainingCash: getPersonaCash({ holdingsByPersona: st.holdingsByPersona, balances: st.balances }, p.id) });
      st.cart = [];
      saveState(st);
      pruneUnfundedPerpOrder(p.walletId || p.id, p.id, getPersonaCash(st, p.id));
      syncAll();
      return;
    }

    const catAdd = t.closest('button[data-act="add"][data-a], button[data-act="coin.add"][data-a]');
    if (catAdd) {
      ev.preventDefault(); ev.stopImmediatePropagation();
      if (catAdd.disabled) return;
      const parts = String(catAdd.dataset.a).split(':');
      const isTileAdd = catAdd.dataset.act === 'add';
      const selAmt = isTileAdd ? document.querySelector('select[data-on="amt"]') : null;
      const selVisible = !!(selAmt && selAmt.offsetParent !== null && getComputedStyle(selAmt).display !== 'none');
      const phoneAmtEl = isTileAdd ? document.querySelector('.p-option b') : null;
      const phoneAmtMatch = phoneAmtEl && phoneAmtEl.offsetParent !== null ? (phoneAmtEl.textContent || '').match(/Each tap adds \$(\d+)/i) : null;
      const wAmt = (isTileAdd && window.W && window.W.S && Number(window.W.S.amt) > 0) ? Number(window.W.S.amt) : 0;
      let usd = selVisible && Number(selAmt.value) > 0
        ? Number(selAmt.value)
        : (phoneAmtMatch ? Number(phoneAmtMatch[1]) : (wAmt || Number(parts[1] || 25)));
      const side = catAdd.dataset.p33Side === 'sell' ? 'sell' : 'buy';
      let chain = '';
      if (p383IsHome() && catAdd.dataset.act === 'coin.add') {
        const box = catAdd.closest('.w-buy');
        const inp = box && box.querySelector('input[data-in="coin.type"]');
        if (inp && Number(inp.value) > 0) usd = Number(inp.value);
        chain = p383SelectedChain(parts[0]);
      }
      addToCart(parts[0], usd, side, false, null, chain);
      return;
    }

    const directBtn = t.closest('button[data-act="direct"][data-a], button[data-act="pt.buy"][data-a]');
    if (directBtn) {
      ev.preventDefault(); ev.stopImmediatePropagation();
      if (directBtn.disabled) return;
      const parts = String(directBtn.dataset.a).split(':');
      if (Number(parts[1]) <= 0 && !/\/(ivol|vol|bear)\//.test(location.pathname)) return;
      if (/\/(ivol|vol|bear)\//.test(location.pathname) && document.body.dataset.p383PtAmt === '0') return;
      let side = directBtn.dataset.p33Side === 'sell' ? 'sell' : 'buy';
      if (/\/(ivol|vol|bear)\//.test(location.pathname) && document.body.dataset.p383PtSide === 'sell') side = 'sell';
      if (/\/(ivol|vol|bear)\//.test(location.pathname)) {
        const clampedAmt = Number(document.body.dataset.p383PtAmt || 0);
        const boxInp = document.querySelector('.w-buy input[data-in="pt.type"]');
        if (clampedAmt > 0) parts[1] = String(clampedAmt);
        else if (boxInp && Number(boxInp.value) > 0) parts[1] = String(Number(boxInp.value));
      }
      const isBuyNow = directBtn.dataset.act === 'direct' || directBtn.dataset.act === 'pt.buy';
      let chain = '';
      if (p383IsHome()) {
        const box = directBtn.closest('.w-buy');
        const inp = box && box.querySelector(directBtn.dataset.act === 'pt.buy' ? 'input[data-in="pt.type"]' : 'input[data-in="coin.type"]');
        if (inp && Number(inp.value) > 0) parts[1] = String(Number(inp.value));
        if (directBtn.dataset.act === 'direct') chain = p383SelectedChain(parts[0]);
      }
      addToCart(parts[0], Number(parts[1] || 25), side, false, (ok) => {
        if (ok && isBuyNow) location.href = pagesPrefix() + 'checkout/' + viewFile();
      }, chain);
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
      const packState = loadState();
      const packPersona = PERSONAS[packState.personaId] || PERSONAS.guest;
      const econs = legs.map((l) => {
        const c = resolveCoin(l.id);
        return calcItemEconomics({ id: l.id, usd: Number(l.usd) || 0, side: 'buy', chain: c ? resolveChainForPersona(c, packPersona, l.chain || '') : l.chain });
      });
      const lol = econs.reduce((acc, e) => acc + e.lol, 0);
      const allIn = roundCents(econs.reduce((acc, e) => acc + e.buyLeaves, 0));
      const label = '$' + allIn.toFixed(2);
      btn.textContent = 'Add all 3 · ' + label;
      btn.setAttribute('data-p37-allin', allIn.toFixed(2));
      const box = btn.closest('section.s-box');
      if (box) {
        [...box.querySelectorAll('.s-items > span')].forEach((item, i) => {
          const leg = legs[i];
          const c = leg && resolveCoin(leg.id);
          if (!c) return;
          const img = item.querySelector('.w-coin__f img');
          if (img && c.logo) {
            const want = p383Root() + 'assets/logos/' + c.logo;
            if (img.dataset.p383Logo !== c.id || (img.getAttribute('src') || '').indexOf('blob:') !== 0 && !img.src.endsWith('/' + c.logo)) {
              img.src = want;
              img.dataset.p383Logo = c.id;
            }
          }
        });
      }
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

  function getPerpStats(sym) {
    const key = String(sym || 'BTC').toUpperCase();
    const map = {
      BTC:  { chg: '+1.12%', up: true,  vol: '$2.94B',   fund: '0.00032%',  maxLev: 40 },
      ETH:  { chg: '+1.82%', up: true,  vol: '$614.92M', fund: '0.00125%',  maxLev: 25 },
      SOL:  { chg: '+0.17%', up: true,  vol: '$135.03M', fund: '0.00125%',  maxLev: 20 },
      HYPE: { chg: '−0.21%', up: false, vol: '$152.30M', fund: '0.00125%',  maxLev: 10 },
      XRP:  { chg: '+0.97%', up: true,  vol: '$42.42M',  fund: '0.00102%',  maxLev: 20 },
      DOGE: { chg: '+0.54%', up: true,  vol: '$5.22M',   fund: '0.00125%',  maxLev: 10 },
      LINK: { chg: '+0.26%', up: true,  vol: '$3.32M',   fund: '0.00125%',  maxLev: 10 },
      SUI:  { chg: '+1.14%', up: true,  vol: '$3.27M',   fund: '-0.00031%', maxLev: 10 },
    };
    const base = { ...(map[key] || map.BTC) };
    const rec = (CATALOG.perps || {})[key];
    if (rec && typeof rec.d1 === 'number') {
      base.chg = (rec.d1 >= 0 ? '+' : '−') + Math.abs(rec.d1).toFixed(2) + '%';
      base.up = rec.d1 >= 0;
    }
    if (rec && rec.maxLev) base.maxLev = rec.maxLev;
    return base;
  }

  function resolvePerpMarket(explicitSym) {
    const m = location.pathname.match(/\/perps-([a-z0-9]+)\//i);
    const qs = new URLSearchParams(location.search);
    const sym = String(explicitSym || qs.get('market') || (m ? m[1] : 'BTC')).toUpperCase();
    const rec = (CATALOG.perps || {})[sym];
    const stats = getPerpStats(sym);
    const spot = resolveCoin(rec && rec.coinId ? rec.coinId : sym);
    const mark = P383_FOUNDER_CHOICES.Q1_spotData === 'dec23' && rec ? rec.mark : (spot && spot.price > 0) ? spot.price : (rec ? rec.mark : (sym === 'ETH' ? 1499.62 : sym === 'SOL' ? 58.57 : 46764));
    const d1 = rec && typeof rec.d1 === 'number' ? rec.d1 : (spot && typeof spot.move24h === 'number') ? spot.move24h : 2.12;
    return { sym, coinId: (spot && spot.id) || (rec && rec.coinId) || '', mark, d1, maxLev: (rec && rec.maxLev) || stats.maxLev || 20, stats };
  }

  function roundPerpPriceTick(px) {
    const n = Number(px);
    if (!Number.isFinite(n)) return 0;
    if (n >= 100) return Math.round(n * 100) / 100;
    if (n >= 1) return Math.round(n * 1000) / 1000;
    if (n >= 0.01) return Math.round(n * 1000000) / 1000000;
    return Number(n.toPrecision(6));
  }
  function portfolioPerpPrice(px) {
    const n = Number(px);
    if (!Number.isFinite(n) || n <= 0) return '—';
    const maxFrac = n >= 100 ? 2 : n >= 1 ? 3 : n >= 0.01 ? 4 : 6;
    const minFrac = n >= 100 ? 2 : n >= 1 ? 2 : 4;
    return '$' + n.toLocaleString('en-US', {
      minimumFractionDigits: minFrac, maximumFractionDigits: maxFrac
    });
  }

  function formatPerpTickPrice(px) {
    const n = Number(px);
    if (!Number.isFinite(n)) return '$0.00';
    if (n >= 1000) return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (n >= 100) return '$' + n.toFixed(2);
    if (n >= 1) return '$' + n.toFixed(3);
    if (n >= 0.01) return '$' + n.toFixed(6);
    return '$' + n.toPrecision(6);
  }

  function readStoredPerpOrder(walletId) {
    try {
      const stored = JSON.parse(localStorage.getItem('wl_p38_open_order_v1') || 'null');
      if (!stored || !stored.byWallet || typeof stored.byWallet !== 'object') return null;
      const ctx = stored.byWallet[walletId] || null;
      if (!ctx || !ctx.market) return null;
      const sym = String(ctx.market).toUpperCase();
      if (!(CATALOG.perps || {})[sym] && !getPerpStats(sym)) return null;
      return {
        walletId,
        market: sym,
        side: ctx.side === 'Short' || String(ctx.side).toLowerCase() === 'short' ? 'Short' : 'Long',
        lev: Math.max(1, Number(ctx.lev) || 5),
        collat: Math.max(10, Number(ctx.collat) || 100),
        maxLev: ctx.maxLev || null,
        rev: Math.max(0, Number(ctx.rev) || 0),
      };
    } catch (_) { return null; }
  }

  // Pass 38.9 (ChatGPT P0-1): read per-wallet pruned/invalidated revision high-water mark so old URLs never resurrect removed orders.
  function readPrunedPerpRev(walletId) {
    try {
      const stored = JSON.parse(localStorage.getItem('wl_p38_open_order_v1') || 'null');
      if (!stored || !stored.prunedRevByWallet || typeof stored.prunedRevByWallet !== 'object') return 0;
      return Math.max(0, Number(stored.prunedRevByWallet[walletId]) || 0);
    } catch (_) { return 0; }
  }

  // Pass 38.8 / 38.9 (ChatGPT P0-1): explicit preview persistence with monotonic revision ID (never reset on prune).
  function saveExplicitPerpOrder(ctx) {
    try {
      if (!ctx || !ctx.walletId || !ctx.market) return 0;
      const prevRaw = JSON.parse(localStorage.getItem('wl_p38_open_order_v1') || '{}');
      const byWallet = (prevRaw && typeof prevRaw === 'object' && prevRaw.byWallet && typeof prevRaw.byWallet === 'object') ? prevRaw.byWallet : {};
      const prunedRevByWallet = (prevRaw && typeof prevRaw === 'object' && prevRaw.prunedRevByWallet && typeof prevRaw.prunedRevByWallet === 'object') ? prevRaw.prunedRevByWallet : {};
      let maxRev = Math.max(0, Number(prevRaw && prevRaw.revSeq) || 0);
      Object.values(byWallet).forEach((entry) => {
        const r = Number(entry && entry.rev) || 0;
        if (r > maxRev) maxRev = r;
      });
      Object.values(prunedRevByWallet).forEach((r) => {
        const n = Number(r) || 0;
        if (n > maxRev) maxRev = n;
      });
      const nextRev = maxRev + 1;
      byWallet[ctx.walletId] = { ...ctx, rev: nextRev };
      localStorage.setItem('wl_p38_open_order_v1', JSON.stringify({ revSeq: nextRev, byWallet, prunedRevByWallet }));
      return nextRev;
    } catch (_) { return 0; }
  }

  // Pass 38.7 (ChatGPT P1-5): single collateral eligibility rule across stored orders, URL-derived orders, Positions, and Partial Stop.
  function isPerpOrderEligible(order, personaId, availUsd) {
    if (!order || !order.market) return false;
    const collat = Number(order.collat) || 0;
    if (collat < 10) return false;
    if (personaId === 'guest') return true;
    return Number(availUsd || 0) >= collat;
  }
  function pruneUnfundedPerpOrder(walletId, personaId, availUsd) {
    try {
      const raw = JSON.parse(localStorage.getItem('wl_p38_open_order_v1') || 'null');
      if (!raw || !raw.byWallet || !raw.byWallet[walletId]) return;
      if (!isPerpOrderEligible(raw.byWallet[walletId], personaId, availUsd)) {
        const prunedRevByWallet = (raw.prunedRevByWallet && typeof raw.prunedRevByWallet === 'object') ? raw.prunedRevByWallet : {};
        const prevPruned = Math.max(0, Number(prunedRevByWallet[walletId]) || 0);
        const orderRev = Math.max(0, Number(raw.byWallet[walletId].rev) || 0);
        const revSeq = Math.max(0, Number(raw.revSeq) || 0, orderRev, prevPruned);
        const highWater = Math.max(1, prevPruned, orderRev, revSeq);
        prunedRevByWallet[walletId] = highWater;
        delete raw.byWallet[walletId];
        localStorage.setItem('wl_p38_open_order_v1', JSON.stringify({ revSeq: Math.max(revSeq, highWater), byWallet: raw.byWallet, prunedRevByWallet }));
      }
    } catch (_) {}
  }

  function buildPartialStopHref(ctx, vf) {
    const sym = String((ctx && ctx.market) || 'BTC').toUpperCase();
    const side = (ctx && (ctx.side === 'Short' || String(ctx.side).toLowerCase() === 'short')) ? 'short' : 'long';
    const lev = Math.max(1, Number((ctx && ctx.lev) || 5));
    const collat = Math.max(10, Number((ctx && ctx.collat) || 100));
    const w = ctx && ctx.walletId ? '&wallet=' + encodeURIComponent(ctx.walletId) : '';
    const r = ctx && Number(ctx.rev) > 0 ? '&rev=' + encodeURIComponent(String(Number(ctx.rev))) : '';
    return '../../pages/partial-stop/' + (vf || viewFile()) + '?market=' + encodeURIComponent(sym) + '&side=' + encodeURIComponent(side) + '&lev=' + encodeURIComponent(String(lev)) + '&collat=' + encodeURIComponent(String(collat)) + w + r;
  }

  var perpsRefreshFn = null;
  var p384SyncPtQuote = null;
  // Pass 38.3 (ChatGPT P1-9): price axis labels must match the candles actually drawn.
  // Gridlines sit at y = 20, 87, 154, 221, 288 in the 360-high plot. Derive the axis from the
  // candle wick coordinates and the OHLC values in each candle's title.
  function syncPerpChartAxes(rootEl) {
    const scope = rootEl || document;
    scope.querySelectorAll('figure.chart48').forEach((fig) => {
      const svg = fig.querySelector('svg');
      const scale = fig.querySelector('.scale48');
      if (!svg || !scale) return;
      const pts = [];
      svg.querySelectorAll('g > title').forEach((t) => {
        const m = /O\s+([\d.]+)\s+H\s+([\d.]+)\s+L\s+([\d.]+)\s+C\s+([\d.]+)/.exec(t.textContent || '');
        const wick = t.parentElement && t.parentElement.querySelector('path[d^="M"]');
        if (!m || !wick) return;
        const d = /M[\d.]+\s+([\d.]+)V([\d.]+)/.exec(wick.getAttribute('d') || '');
        if (!d) return;
        pts.push({ hi: Number(m[2]), lo: Number(m[3]), yHi: Number(d[1]), yLo: Number(d[2]) });
      });
      const pairs = [];
      pts.forEach((c) => {
        if (Math.abs(c.yLo - c.yHi) > 0.01 && c.hi !== c.lo) { pairs.push({ y: c.yHi, p: c.hi }); pairs.push({ y: c.yLo, p: c.lo }); }
      });
      if (pairs.length < 2) return;
      let a = pairs[0], b = pairs[pairs.length - 1];
      for (let i = 0; i < pairs.length && Math.abs(b.y - a.y) < 0.5; i++) b = pairs[i];
      for (let i = pairs.length - 1; i >= 0 && Math.abs(b.y - a.y) < 0.5; i--) a = pairs[i];
      if (Math.abs(b.y - a.y) < 0.5) return;
      const slope = (b.p - a.p) / (b.y - a.y);
      const priceAt = (y) => a.p + (y - a.y) * slope;
      const labels = [...scale.querySelectorAll('span')];
      const gridY = [20, 87, 154, 221, 288];
      labels.forEach((el, i) => {
        if (i >= gridY.length) return;
        const v = priceAt(gridY[i]);
        if (!(v > 0)) return;
        el.textContent = v >= 1000 ? '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : v >= 1 ? '$' + v.toFixed(v >= 100 ? 2 : 3) : '$' + v.toPrecision(4);
      });
      const titles = [...svg.querySelectorAll('g > title')];
      for (let i = titles.length - 1; i >= 0; i--) {
        const cm = /C\s+([\d.]+)/.exec(titles[i].textContent || '');
        if (cm) {
          const lc = Number(cm[1]);
          const capStrong = fig.querySelector('figcaption strong');
          if (capStrong && lc > 0) {
            capStrong.textContent = lc >= 1000
              ? '$' + lc.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
              : lc >= 100 ? '$' + lc.toFixed(2)
              : lc >= 1 ? '$' + lc.toFixed(3)
              : '$' + lc.toPrecision(5);
          }
          break;
        }
      }
      fig.setAttribute('data-p383-axis', 'synced');
    });
  }

  function initPerpsPage() {
    const isPerpsRoute = location.pathname.includes('/perps') || location.pathname.includes('/swing/') || location.pathname.includes('/limit/');
    if (!isPerpsRoute) return;
    syncPerpChartAxes(document);
    const vf = viewFile();
    const phone = isPhone();
    const st = loadState();
    const p = PERSONAS[st.personaId] || PERSONAS.guest;
    const market = resolvePerpMarket();

    document.querySelectorAll('[data-field$=".15"], .price48 strong').forEach((el) => {
      if (/\$[\d,]+\.\d{2}/.test(el.textContent || '')) el.textContent = formatPerpTickPrice(market.mark);
    });
    document.querySelectorAll('figure.chart48 figcaption').forEach((cap) => {
      if (!/\b1m\b/i.test(cap.textContent || '')) return;
      const strong = cap.querySelector('strong');
      if (strong && /\$[\d,]+\.\d{2}/.test(strong.textContent || '')) strong.textContent = formatPerpTickPrice(market.mark);
    });
    // Pass 38.2: main Perp 24h change uses the synced Dec 25 spot change (SOL +2.32%).
    if (typeof market.d1 === 'number') {
      document.querySelectorAll('[data-field$=".11"]').forEach((el) => {
        const label = el.parentElement && el.parentElement.querySelector('small');
        if (!label || !/24h change/i.test(label.textContent || '')) return;
        el.textContent = (market.d1 >= 0 ? '+' : '−') + Math.abs(market.d1).toFixed(2) + '%';
        el.classList.toggle('up48', market.d1 >= 0);
        el.classList.toggle('dn48', market.d1 < 0);
      });
    }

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
        return cp.id === 'guest' ? 0 : getPersonaCash(cur, cp.id);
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
      document.querySelectorAll('a.cta48[href*="partial-stop"]').forEach((a) => a.setAttribute('data-p387-cta', 'partial-stop'));
      const updatePreview = () => {
        const cur = loadState();
        const cp = PERSONAS[cur.personaId] || PERSONAS.guest;
        const availUsd = getAvail();
        const isGuest = cp.id === 'guest';
        const cashStrongs = document.querySelectorAll('.cash48 strong');
        if (cashStrongs.length >= 2) {
          cashStrongs[0].textContent = '$' + availUsd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
          cashStrongs[1].textContent = '$' + (isGuest ? 0 : getPersonaTotalPortfolio(cur, cp.id)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        }
        // Pass 38.7 (ChatGPT P0-2): disable 50% shortcut when half of available balance cannot meet the $10 minimum.
        const halfUsd = roundCents(availUsd * 0.5);
        const halfDisabled = isGuest || halfUsd < 10;
        if (halfBtn) {
          halfBtn.textContent = '50% ($' + Math.round(halfUsd).toLocaleString() + ')';
          halfBtn.disabled = halfDisabled;
          halfBtn.setAttribute('aria-disabled', halfDisabled ? 'true' : 'false');
          halfBtn.style.opacity = halfDisabled ? '0.45' : '';
          if (halfDisabled) halfBtn.classList.remove('is-active');
        }
        // Apply $10 minimum BEFORE rendering preview so input, notional, fee, LOL, URL, and saved order match identically.
        const validCollat = Math.max(10, Number(collateral) || 10);
        collateral = validCollat;
        if (document.activeElement !== input) input.value = String(validCollat);
        // Pass 38.7 (ChatGPT P1-4): sync .ticket48 .row48 Market/Limit direction row with active side.
        document.querySelectorAll('.ticket48 .row48 span').forEach((sp) => {
          if (/·\s*(Long|Short)\b/i.test(sp.textContent || '')) {
            sp.textContent = market.sym + ' · ' + (side === 'short' ? 'Short' : 'Long');
          }
        });
        const L = getLev();
        const notional = roundCents(validCollat * L);
        const builderFee = roundCents(notional * 0.001);
        const lol = roundCents((notional / 100) * 10);
        const canFund = !isGuest && availUsd >= validCollat;
        prevEl.innerHTML =
          '<span>' + (side === 'long' ? 'Long ' : 'Short ') + esc(market.sym) + ' <strong>$' + notional.toLocaleString() + '</strong> (' + L + '×)</span>' +
          '<span>Mark <strong>' + formatPerpTickPrice(market.mark) + '</strong> · 0.10% fee ($' + builderFee.toFixed(2) + ') · <strong>+' + lol + ' LOL</strong></span>';
        document.querySelectorAll('a.cta48[data-p387-cta="partial-stop"], a.cta48[href*="partial-stop"]').forEach((a) => {
          a.setAttribute('data-p387-cta', 'partial-stop');
          if (!canFund) {
            a.removeAttribute('href');
            a.setAttribute('aria-disabled', 'true');
            a.style.pointerEvents = 'none';
            a.style.opacity = '0.45';
          } else {
            a.href = buildPartialStopHref({ market: market.sym, side, lev: L, collat: validCollat, walletId: cp.walletId || cp.id }, vf);
            a.removeAttribute('aria-disabled');
            a.style.pointerEvents = '';
            a.style.opacity = '';
          }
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
          if (qb.disabled || qb.getAttribute('aria-disabled') === 'true') return;
          const rawVal = qb.dataset.p33Q === 'half' ? Math.round(getAvail() * 0.5) : Number(qb.dataset.p33Q);
          collateral = Math.max(10, Number(rawVal) || 10);
          input.value = String(collateral);
          wrap.querySelectorAll('[data-p33-q]').forEach((x) => x.classList.toggle('is-active', x === qb));
          updatePreview();
        }
      });
      // Pass 38.8 (ChatGPT P1-2): normalize visible collateral input on blur, change, and immediately before Preview navigation.
      const normalizeCollateralInput = () => {
        const raw = Number(input.value);
        const valid = Math.max(10, Number.isFinite(raw) && raw > 0 ? raw : 10);
        collateral = valid;
        input.value = String(valid);
        updatePreview();
        return valid;
      };
      input.addEventListener('input', () => {
        const parsed = Math.max(10, Number(input.value) || 10);
        collateral = parsed;
        updatePreview();
      });
      input.addEventListener('blur', normalizeCollateralInput);
      input.addEventListener('change', normalizeCollateralInput);
      if (range) range.addEventListener('input', updatePreview);
      // Pass 38.8 (ChatGPT P0-1 & P1-2): persist explicit preview order on initiating click with monotonic rev.
      document.querySelectorAll('a.cta48[data-p387-cta="partial-stop"], a.cta48[href*="partial-stop"]').forEach((a) => {
        a.addEventListener('click', (ev) => {
          const validCollat = normalizeCollateralInput();
          const cur = loadState();
          const cp = PERSONAS[cur.personaId] || PERSONAS.guest;
          const availUsd = getAvail();
          const canFund = cp.id === 'guest' || availUsd >= validCollat;
          if (!canFund || a.getAttribute('aria-disabled') === 'true') {
            ev.preventDefault();
            return;
          }
          const L = getLev();
          const notional = roundCents(validCollat * L);
          const normSide = side === 'short' ? 'Short' : 'Long';
          const stopPct = Math.min(0.03, 0.45 / Math.max(1, L)); const stopPx = normSide === 'Short' ? roundPerpPriceTick(market.mark * (1 + stopPct)) : roundPerpPriceTick(market.mark * (1 - stopPct));
          const walletId = cp.walletId || cp.id;
          const rev = saveExplicitPerpOrder({
            walletId,
            market: market.sym,
            side: normSide,
            lev: L,
            collat: validCollat,
            notional,
            mark: market.mark,
            stop: stopPx,
            maxLev: market.maxLev || null,
          });
          a.href = buildPartialStopHref({ market: market.sym, side, lev: L, collat: validCollat, walletId, rev }, vf);
        });
      });
      updatePreview();
    }
    syncHeader(loadState());
  }

  // Pass 38.11 (ChatGPT Pass 38.10 P1-1): immediately clear mismatched market charts on switch
  // and render clean market-specific loading / unavailable (+ Retry) states on Positions & Partial Stop.
  function setPerpChartStatus(kind, sym, opts) {
    const o = opts || {};
    if (o.clearPosBody) document.body.dataset.p383PosChart = '';
    const marketLabel = String(sym || '').toUpperCase() + '-PERP';
    document.querySelectorAll('figure.chart48').forEach((fig) => {
      if (o.attrName) fig.removeAttribute(o.attrName);
      fig.removeAttribute('data-p383-axis');
      fig.setAttribute('data-p3811-chart-state', kind);
      fig.setAttribute('data-p3811-chart-sym', String(sym || '').toUpperCase());
      const period = fig.getAttribute('data-period') || '';
      const periodSuffix = period ? ' · ' + period : '';
      if (kind === 'loading') {
        fig.innerHTML =
          '<figcaption><strong>' + marketLabel + '</strong> <span>Loading ' + marketLabel + ' chart…' + periodSuffix + '</span></figcaption>' +
          '<div class="p3811-chart-status p3811-chart-loading" role="status" aria-live="polite" style="display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:220px;gap:8px;border:1px dashed var(--rule48,rgba(255,255,255,.16));border-radius:12px;padding:20px;text-align:center;color:var(--muted48,#9aa0a6);">' +
            '<strong style="font-size:15px;color:inherit;">Loading ' + marketLabel + ' chart…</strong>' +
            '<span style="font-size:13px;">Fetching ' + String(sym || '').toUpperCase() + ' candles' + (period ? ' (' + period + ')' : '') + '.</span>' +
          '</div>';
      } else {
        fig.innerHTML =
          '<figcaption><strong>' + marketLabel + '</strong> <span>' + marketLabel + ' chart unavailable' + periodSuffix + '</span></figcaption>' +
          '<div class="p3811-chart-status p3811-chart-error" role="alert" style="display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:220px;gap:10px;border:1px solid rgba(239,68,68,.35);border-radius:12px;padding:20px;text-align:center;background:rgba(239,68,68,.06);">' +
            '<strong style="font-size:15px;">' + marketLabel + ' chart unavailable</strong>' +
            '<span style="font-size:13px;color:var(--muted48,#9aa0a6);">Could not load ' + String(sym || '').toUpperCase() + ' candles right now.</span>' +
            '<button type="button" class="p3811-chart-retry" data-p3811-retry="' + String(sym || '').toUpperCase() + '" style="margin-top:4px;padding:8px 16px;border-radius:999px;border:1px solid currentColor;background:transparent;color:inherit;font:600 13px/1.2 inherit;cursor:pointer;">Retry</button>' +
          '</div>';
        const btn = fig.querySelector('.p3811-chart-retry');
        if (btn && typeof o.onRetry === 'function') {
          btn.addEventListener('click', () => o.onRetry());
        }
      }
    });
  }

  // Pass 38.13 (ChatGPT Pass 38.12 P1-1): strictly validate complete OHLC candle groups
  // for every required timeframe (60 Day / 1m candles, 96 Swing / 1h candles) before accepting
  // or mutating any target chart slot. Rejects truncated candle sets, background grid-only SVGs,
  // malformed candle groups, duplicate data-period figures, or missing/empty SVGs.
  const PERP_CHART_EXPECTED_CANDLES = { '1m': 60, '1h': 96 };
  const PERP_STRICT_NUM_RE = /^-?\d+(?:\.\d+)?$/;

  function readStrictPerpNumAttr(el, attr) {
    if (!el) return null;
    const raw = el.getAttribute(attr);
    if (raw === null) return null;
    const trimmed = raw.trim();
    if (!trimmed || !PERP_STRICT_NUM_RE.test(trimmed)) return null;
    const n = Number(trimmed);
    return Number.isFinite(n) ? n : null;
  }

  function isValidPerpCandleGroup(g) {
    if (!g || !(g.classList.contains('up48') || g.classList.contains('dn48'))) return null;
    const titleEl = g.querySelector('title');
    if (!titleEl) return null;
    const ohlc = /\bO\s+([\d.]+)\s+H\s+([\d.]+)\s+L\s+([\d.]+)\s+C\s+([\d.]+)/.exec(titleEl.textContent || '');
    if (!ohlc) return null;
    const o = Number(ohlc[1]);
    const h = Number(ohlc[2]);
    const l = Number(ohlc[3]);
    const c = Number(ohlc[4]);
    if (!(o > 0 && h > 0 && l > 0 && c > 0) || !(h >= l && h >= o && h >= c && l <= o && l <= c)) return null;

    const wick = g.querySelector('path[d]');
    if (!wick) return null;
    const rawD = wick.getAttribute('d');
    if (rawD === null || !rawD.trim()) return null;
    const wickM = /^M\s*([-+]?\d+(?:\.\d+)?)\s+([-+]?\d+(?:\.\d+)?)\s*V\s*([-+]?\d+(?:\.\d+)?)$/.exec(rawD.trim());
    if (!wickM) return null;
    const wx = Number(wickM[1]);
    const wy1 = Number(wickM[2]);
    const wy2 = Number(wickM[3]);
    if (!Number.isFinite(wx) || !Number.isFinite(wy1) || !Number.isFinite(wy2)) return null;

    const rects = [...g.querySelectorAll('rect')];
    const bodyRect = rects.find((r) => !r.classList.contains('vol48'));
    if (!bodyRect) return null;
    const rx = readStrictPerpNumAttr(bodyRect, 'x');
    const ry = readStrictPerpNumAttr(bodyRect, 'y');
    const rw = readStrictPerpNumAttr(bodyRect, 'width');
    const rh = readStrictPerpNumAttr(bodyRect, 'height');
    if (rx === null || ry === null || rw === null || rh === null || !(rw > 0) || !(rh >= 0)) return null;

    return { wickX: wx, rectX: rx };
  }

  function isValidPerpChartFigure(fig, period, expectedSym) {
    const expectedCount = PERP_CHART_EXPECTED_CANDLES[period];
    if (!expectedCount || !fig) return false;
    const svg = fig.querySelector('svg');
    if (!svg) return false;
    if (expectedSym) {
      const wantSym = String(expectedSym).trim().toUpperCase();
      const aria = (svg.getAttribute('aria-label') || '').trim();
      if (!new RegExp('^' + wantSym + '\\s+candles\\b', 'i').test(aria)) return false;
    }
    const allGroups = svg.querySelectorAll('g');
    const candleGroups = svg.querySelectorAll('g.up48, g.dn48');
    if (allGroups.length !== expectedCount || candleGroups.length !== expectedCount) return false;
    let prevWickX = -Infinity;
    let prevRectX = -Infinity;
    for (let i = 0; i < candleGroups.length; i++) {
      const pos = isValidPerpCandleGroup(candleGroups[i]);
      if (!pos) return false;
      if (!(pos.wickX > prevWickX) || !(pos.rectX > prevRectX)) return false;
      prevWickX = pos.wickX;
      prevRectX = pos.rectX;
    }
    return true;
  }

  function matchesPerpSourceMarket(doc, expectedSym) {
    const wantSym = String(expectedSym || '').trim().toUpperCase();
    if (!doc || !wantSym || !/^[A-Z0-9]+$/.test(wantSym)) return false;
    const titleText = (doc.querySelector('title')?.textContent || '').trim();
    if (!new RegExp('(?:^|[^A-Z0-9])' + wantSym + '(?:[^A-Z0-9]|$)', 'i').test(titleText)) return false;
    const pickText = (doc.querySelector('.pick48 > summary')?.textContent || '').replace(/\s+/g, ' ').trim();
    if (!new RegExp('^' + wantSym + '\\s+Perp\\b', 'i').test(pickText)) return false;
    return true;
  }

  function matchPerpChartFigures(doc, dstFigs, expectedSym) {
    if (!doc || !dstFigs || !dstFigs.length) return null;
    const wantSym = String(expectedSym || '').trim().toUpperCase();
    if (!matchesPerpSourceMarket(doc, wantSym)) return null;
    const srcByPeriod = new Map();
    const srcFigs = doc.querySelectorAll('figure.chart48');
    for (let i = 0; i < srcFigs.length; i++) {
      const sf = srcFigs[i];
      const period = (sf.getAttribute('data-period') || '').trim();
      if (!period) return null;
      if (srcByPeriod.has(period)) return null;
      if (!isValidPerpChartFigure(sf, period, wantSym)) return null;
      srcByPeriod.set(period, sf);
    }
    const matched = [];
    const seenDstPeriods = new Set();
    for (let i = 0; i < dstFigs.length; i++) {
      const dst = dstFigs[i];
      const period = (dst.getAttribute('data-period') || '').trim();
      if (!period || seenDstPeriods.has(period)) return null;
      seenDstPeriods.add(period);
      const src = srcByPeriod.get(period);
      if (!src) return null;
      matched.push({ dst, src, period });
    }
    return matched.length === dstFigs.length ? matched : null;
  }

  var p386PartialStopDefaults;
  var p387PartialStopKey;
  function syncPartialStopPage(opts) {
    if (!location.pathname.includes('/partial-stop/')) return;
    const fromRestore = Boolean(opts && opts.fromRestore);
    const navEntries = (typeof performance !== 'undefined' && performance.getEntriesByType) ? performance.getEntriesByType('navigation') : [];
    const isHistoryRestore = fromRestore || Boolean(navEntries && navEntries[0] && navEntries[0].type === 'back_forward');
    const st = loadState();
    const p = PERSONAS[st.personaId] || PERSONAS.guest;
    const activeWalletId = p.walletId || p.id;
    const vf = viewFile();
    const availUsd = p.id === 'guest' ? 0 : getPersonaCash(st, p.id);
    const equityUsd = p.id === 'guest' ? 0 : getPersonaTotalPortfolio(st, p.id);
    const fmtUsd2 = (v) => '$' + Number(v || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const availEl0 = document.querySelector('[data-field="partial-stop.39"]');
    if (availEl0) availEl0.textContent = fmtUsd2(availUsd);
    const eqEl0 = document.querySelector('[data-field="partial-stop.40"]');
    if (eqEl0) eqEl0.textContent = fmtUsd2(equityUsd);
    const cashStrongs0 = document.querySelectorAll('.cash48 strong');
    if (cashStrongs0.length >= 2) {
      cashStrongs0[0].textContent = fmtUsd2(availUsd);
      cashStrongs0[1].textContent = fmtUsd2(equityUsd);
    }
    if (!p386PartialStopDefaults) {
      const sb0 = document.querySelector('aside.stop48');
      const pick0 = document.querySelector('.pick48 > summary');
      const figs0 = [...document.querySelectorAll('figure.chart48')];
      p386PartialStopDefaults = {
        stopHtml: sb0 ? sb0.innerHTML : '',
        pickHtml: pick0 ? pick0.innerHTML : '',
        figsHtml: figs0.map((f) => f.innerHTML),
      };
    }

    // Pass 38.7 / 38.9 (ChatGPT P0-1, P1-1, P1-5): prune any unfunded stored order, reject pruned/removed URL revisions,
    // and select any newer stored revision BEFORE building banner, summary, slider, and links.
    pruneUnfundedPerpOrder(activeWalletId, p.id, availUsd);
    const qs = new URLSearchParams(location.search);
    const qMarket = qs.get('market');
    const qWallet = qs.get('wallet');
    const qRev = Math.max(0, Number(qs.get('rev') || 0));
    const prunedRev = readPrunedPerpRev(activeWalletId);
    const storedCtx = readStoredPerpOrder(activeWalletId);
    const eligibleStored = (storedCtx && isPerpOrderEligible(storedCtx, p.id, availUsd)) ? storedCtx : null;
    const storedRev = eligibleStored ? (Number(eligibleStored.rev) || 0) : 0;
    const qsMatchesWallet = Boolean(qMarket && (!qWallet || qWallet === activeWalletId));
    let activeCtx = null;
    if (qsMatchesWallet) {
      if (eligibleStored && storedRev > qRev) {
        activeCtx = { fromUrl: false, ...eligibleStored };
      } else if (prunedRev > 0 && qRev <= prunedRev) {
        activeCtx = eligibleStored ? { fromUrl: false, ...eligibleStored } : null;
      } else {
        const cand = {
          fromUrl: true,
          market: String(qMarket).toUpperCase(),
          side: String(qs.get('side') || 'long').toLowerCase() === 'short' ? 'Short' : 'Long',
          lev: Math.max(1, Number(qs.get('lev') || 5)),
          collat: Math.max(10, Number(qs.get('collat') || 100)),
          rev: qRev,
        };
        if (isPerpOrderEligible(cand, p.id, availUsd)) activeCtx = cand;
      }
    } else if (eligibleStored) {
      activeCtx = { fromUrl: false, ...eligibleStored };
    }

    const stopBanner0 = document.querySelector('aside.stop48');
    const ticket0 = document.querySelector('.ticket48');
    if (!activeCtx) {
      p387PartialStopKey = activeWalletId + ':EMPTY';
      p388PsPendingKey = '';
      p387PartialStopFetchSeq++;
      // Pass 38.6 / 38.7 (ChatGPT P0-2, P1-6): empty / unfunded wallet restores EVERY canonical BTC field (chg, vol, funding, maxLev, slider max).
      document.title = 'world.lol · Perps · No pending stop';
      const staleSum = document.getElementById('p36-partial-summary');
      if (staleSum) staleSum.remove();
      const pickSum0 = document.querySelector('.pick48 > summary');
      if (pickSum0 && p386PartialStopDefaults.pickHtml) pickSum0.innerHTML = p386PartialStopDefaults.pickHtml;
      const btcMkt = resolvePerpMarket('BTC');
      const btcStats = btcMkt.stats || getPerpStats('BTC');
      const chg0 = document.querySelector('[data-field="partial-stop.11"]');
      if (chg0 && typeof btcMkt.d1 === 'number') {
        chg0.textContent = (btcMkt.d1 >= 0 ? '+' : '−') + Math.abs(btcMkt.d1).toFixed(2) + '%';
        chg0.className = btcMkt.d1 >= 0 ? 'up48' : 'dn48';
      }
      const vol0 = document.querySelector('[data-field="partial-stop.12"]');
      if (vol0 && btcStats) vol0.textContent = btcStats.vol;
      const fund0 = document.querySelector('[data-field="partial-stop.13"]');
      if (fund0 && btcStats) fund0.textContent = btcStats.fund;
      const max0 = document.querySelector('[data-field="partial-stop.44"]');
      if (max0) max0.textContent = (btcMkt.maxLev || 40) + '× market max';
      const dstFigs0 = [...document.querySelectorAll('figure.chart48')];
      p386PartialStopDefaults.figsHtml.forEach((h, i) => { if (dstFigs0[i]) { dstFigs0[i].innerHTML = h; dstFigs0[i].removeAttribute('data-p37-market'); dstFigs0[i].removeAttribute('data-p3811-chart-state'); dstFigs0[i].removeAttribute('data-p3811-chart-sym'); } });
      if (stopBanner0) {
        const sm = stopBanner0.querySelector('small');
        if (sm) sm.textContent = 'No pending stop';
        const h2 = stopBanner0.querySelector('h2');
        if (h2) h2.textContent = 'No pending stop in this wallet';
        const pEl = stopBanner0.querySelector('p');
        if (pEl) pEl.textContent = 'No open or partially filled Perps order for this wallet. Fund your wallet or pick a market to preview a Demo Perps order.';
      }
      if (ticket0) {
        ticket0.querySelectorAll('.row48 span').forEach((sp) => {
          if (/BTC|ETH|SOL|HYPE|DOGE|LINK|SUI|XRP|Long|Short|active order/i.test(sp.textContent || '')) sp.textContent = 'No active order';
        });
        const staleLevHint = document.getElementById('p388-ps-lev-hint');
        if (staleLevHint) staleLevHint.remove();
        const levOut0 = ticket0.querySelector('[data-field="partial-stop.41"], .lev48 output');
        if (levOut0) levOut0.textContent = '—';
        const levInp0 = ticket0.querySelector('[data-field="partial-stop.42"], .lev48 input[type="range"]');
        if (levInp0) {
          levInp0.max = String(btcMkt.maxLev || 40);
          levInp0.value = '5';
          levInp0.disabled = true;
          levInp0.setAttribute('aria-disabled', 'true');
          levInp0.setAttribute('data-p388-readonly', '1');
          levInp0.style.opacity = '0.45';
          levInp0.style.cursor = 'not-allowed';
        }
      }
      document.querySelectorAll('a[href*="positions/"]').forEach((a) => {
        if (/Review open orders/i.test(a.textContent || '')) a.setAttribute('href', '../../pages/positions/' + vf);
      });
      syncPerpChartAxes(document);
      syncHeader(st);
      return;
    }

    if (stopBanner0 && p386PartialStopDefaults.stopHtml) stopBanner0.innerHTML = p386PartialStopDefaults.stopHtml;
    const sym = String(activeCtx.market).toUpperCase();
    const market = resolvePerpMarket(sym);
    const side = String(activeCtx.side).toLowerCase() === 'short' ? 'Short' : 'Long';
    const lev = Math.min(market.maxLev || 40, Math.max(1, Number(activeCtx.lev || 5)));
    const collat = Math.max(10, Number(activeCtx.collat || 100));
    const notional = roundCents(collat * lev);
    const coinObj = resolveCoin(sym) || COINS.ethereum;
    const markPx = market.mark || coinObj.price || 1499.62;
    const roundPriceTick = roundPerpPriceTick;
    const formatTickPrice = formatPerpTickPrice;
    const maintRate = lev >= 40 ? 0.0125 : (lev >= 20 ? 0.02 : 0.025);
    const liqDist = Math.max(0.004, (1 / lev) - maintRate);
    const stopDist = Math.min(0.03, liqDist * 0.5);
    const stopPx = side === 'Short' ? roundPriceTick(markPx * (1 + stopDist)) : roundPriceTick(markPx * (1 - stopDist));

    document.title = 'world.lol · ' + sym + ' ' + side + ' ' + lev + '× · Stop pending';

    // 1. Update ticker picker summary
    const pickSum = document.querySelector('.pick48 > summary');
    if (pickSum) {
      pickSum.innerHTML = '<img width="31" height="31" alt="" src="../../assets/logos/' + esc(coinObj.logo || 'ethereum.webp') + '">' + esc(sym) + ' <span>Perp</span> <span>⌄</span>';
    }
    const chgEl = document.querySelector('[data-field="partial-stop.11"]');
    if (chgEl && typeof market.d1 === 'number') {
      chgEl.textContent = (market.d1 >= 0 ? '+' : '−') + Math.abs(market.d1).toFixed(2) + '%';
      chgEl.className = market.d1 >= 0 ? 'up48' : 'dn48';
    }

    // 2. Update stop-pending status banner with exact market, side, leverage & collateral
    const stopBanner = document.querySelector('aside.stop48');
    if (stopBanner) {
      const sm = stopBanner.querySelector('small');
      if (sm) sm.textContent = sym + ' · ' + side + ' ' + lev + '× · $' + collat.toLocaleString() + ' collateral · Partly filled';
      const pEl = stopBanner.querySelector('p');
      if (pEl) pEl.textContent = 'Part of your ' + sym + ' ' + side + ' ' + lev + '× ($' + notional.toLocaleString() + ' notional at ' + formatTickPrice(markPx) + ') filled. Attached stop (' + formatTickPrice(stopPx) + ') is not active on the filled slice yet.';
    }

    // 3. Re-anchor chart captions & candle tooltips to actual market price (NEVER $50,042 BTC replay!)
    const cap1m = document.querySelector('[data-field="partial-stop.15"]');
    if (cap1m) cap1m.textContent = formatTickPrice(markPx);
    const cap1h = document.querySelector('[data-field="partial-stop.26"]');
    if (cap1h) cap1h.textContent = formatTickPrice(roundPriceTick(markPx * 0.9968));
    document.querySelectorAll('.chart48 svg').forEach((svg) => {
      svg.setAttribute('aria-label', sym + ' candles in UTC');
    });
    const levRange = document.querySelector('input[type="range"]');
    if (levRange && market.maxLev) {
      levRange.max = String(market.maxLev);
      if (Number(levRange.value) > market.maxLev) levRange.value = String(market.maxLev);
    }

    // Pass 38.7 (ChatGPT P0-3 & P1-7): restore cached BTC figures when resolved market is BTC;
    // tag async chart fetches with (reqSeq, activeWalletId, sym) and discard stale responses;
    // run syncPerpChartAxes(document) after async figure replacement.
    const nextPsKey = activeWalletId + ':' + sym;
    if (sym !== 'BTC') {
      const psFigsNow = [...document.querySelectorAll('figure.chart48')];
      const alreadyLoaded = psFigsNow.length > 0 && psFigsNow.every((f) => f.getAttribute('data-p37-market') === sym);
      if (!alreadyLoaded && p388PsPendingKey !== nextPsKey) {
        // Pass 38.11 (ChatGPT Pass 38.10 P1-1): immediately clear mismatched chart before fetch completes.
        setPerpChartStatus('loading', sym, { attrName: 'data-p37-market' });
        p388PsPendingKey = nextPsKey;
        const reqSeq = ++p387PartialStopFetchSeq;
        const pageSlug = 'perps-' + sym.toLowerCase();
        const srcUrl = '../' + pageSlug + '/' + (location.pathname.includes('phone') ? 'phone.html' : 'desktop.html');
        fetch(srcUrl).then((r) => {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          return r.text();
        }).then((html) => {
          const curSt = loadState();
          const curP = PERSONAS[curSt.personaId] || PERSONAS.guest;
          const curWalletId = curP.walletId || curP.id;
          if (reqSeq !== p387PartialStopFetchSeq || curWalletId !== activeWalletId || p388PsPendingKey !== nextPsKey) return;
          const doc = new DOMParser().parseFromString(html || '', 'text/html');
          const dstFigs = [...document.querySelectorAll('figure.chart48')];
          const matchedFigs = matchPerpChartFigures(doc, dstFigs, sym);
          if (!matchedFigs) {
            throw new Error('Incomplete or invalid chart figures');
          }
          matchedFigs.forEach(({ dst, src }) => {
            dst.innerHTML = src.innerHTML;
            dst.removeAttribute('data-p3811-chart-state');
            dst.removeAttribute('data-p3811-chart-sym');
            dst.querySelectorAll('[data-field]').forEach((el) => {
              el.setAttribute('data-field', String(el.getAttribute('data-field')).replace(/^[a-z0-9-]+\./, 'partial-stop.'));
            });
          });
          const fund = [...doc.querySelectorAll('small')].find((el) => /Funding/.test(el.textContent || ''));
          const volDst = document.querySelector('[data-field="partial-stop.12"]');
          const fundDst = document.querySelector('[data-field="partial-stop.13"]');
          const srcVol = [...doc.querySelectorAll('small')].find((el) => /Est\. volume/.test(el.textContent || ''));
          if (volDst && srcVol && srcVol.nextElementSibling) volDst.textContent = srcVol.nextElementSibling.textContent;
          if (fundDst && fund && fund.nextElementSibling) fundDst.textContent = fund.nextElementSibling.textContent;
          const dstMax = document.querySelector('[data-field="partial-stop.44"]');
          if (dstMax && market.maxLev) dstMax.textContent = market.maxLev + '× market max';
          document.querySelectorAll('figure.chart48').forEach((f) => f.setAttribute('data-p37-market', sym));
          p387PartialStopKey = nextPsKey;
          syncPerpChartAxes(document);
        }).catch(() => {
          const curSt = loadState();
          const curP = PERSONAS[curSt.personaId] || PERSONAS.guest;
          const curWalletId = curP.walletId || curP.id;
          if (reqSeq !== p387PartialStopFetchSeq || curWalletId !== activeWalletId || p388PsPendingKey !== nextPsKey) return;
          setPerpChartStatus('error', sym, {
            attrName: 'data-p37-market',
            onRetry: () => {
              p388PsPendingKey = '';
              syncPartialStopPage();
            },
          });
        }).finally(() => {
          // Pass 38.10 (ChatGPT P1-1): require BOTH reqSeq and pending key to match so an obsolete overlapping request never clears a newer request's pending key.
          if (reqSeq === p387PartialStopFetchSeq && p388PsPendingKey === nextPsKey) p388PsPendingKey = '';
        });
      } else if (alreadyLoaded) {
        p387PartialStopFetchSeq++;
        p388PsPendingKey = '';
        p387PartialStopKey = nextPsKey;
      }
    } else {
      p387PartialStopKey = nextPsKey;
      p388PsPendingKey = '';
      p387PartialStopFetchSeq++;
      const dstFigs = [...document.querySelectorAll('figure.chart48')];
      p386PartialStopDefaults.figsHtml.forEach((h, i) => {
        if (dstFigs[i]) {
          dstFigs[i].innerHTML = h;
          dstFigs[i].removeAttribute('data-p3811-chart-state');
          dstFigs[i].removeAttribute('data-p3811-chart-sym');
          dstFigs[i].setAttribute('data-p37-market', 'BTC');
        }
      });
      const btcStats = market.stats || getPerpStats('BTC');
      const volDst = document.querySelector('[data-field="partial-stop.12"]');
      const fundDst = document.querySelector('[data-field="partial-stop.13"]');
      const dstMax = document.querySelector('[data-field="partial-stop.44"]');
      if (volDst && btcStats) volDst.textContent = btcStats.vol;
      if (fundDst && btcStats) fundDst.textContent = btcStats.fund;
      if (dstMax) dstMax.textContent = (market.maxLev || 40) + '× market max';
      syncPerpChartAxes(document);
    }

    // 4. Update Order preview ticket: side, leverage, collateral, notional, Available & Equity
    const ticket = document.querySelector('.ticket48');
    if (ticket) {
      ticket.querySelectorAll('.row48 span').forEach((sp) => {
        if (/BTC|ETH|SOL|HYPE|DOGE|LINK|SUI|XRP|Long|Short|No active order/i.test(sp.textContent || '')) {
          sp.textContent = sym + ' · ' + side + ' ' + lev + '×';
        }
      });
      const levOut = ticket.querySelector('[data-field="partial-stop.41"], .lev48 output');
      if (levOut) levOut.textContent = lev + '×';
      // Pass 38.8 (ChatGPT P1-3): Partial Stop leverage control is strictly read-only so slider cannot desync from order summary.
      const levInp = ticket.querySelector('[data-field="partial-stop.42"], .lev48 input[type="range"]');
      if (levInp) {
        if (market.maxLev) levInp.max = String(market.maxLev);
        levInp.value = String(lev);
        levInp.disabled = true;
        levInp.setAttribute('aria-disabled', 'true');
        levInp.setAttribute('data-p388-readonly', '1');
        levInp.style.opacity = '0.55';
        levInp.style.cursor = 'not-allowed';
        const levBox = levInp.closest('.lev48');
        if (levBox && !levBox.querySelector('#p388-ps-lev-hint')) {
          const hint = document.createElement('small');
          hint.id = 'p388-ps-lev-hint';
          hint.style.cssText = 'display:block;margin-top:4px;font-size:11px;color:#6b6679;';
          hint.textContent = 'Leverage locked on partial fill · Edit leverage in Positions';
          levBox.appendChild(hint);
        }
      }
      let sumBox = document.getElementById('p36-partial-summary');
      if (!sumBox) {
        sumBox = document.createElement('div');
        sumBox.id = 'p36-partial-summary';
        sumBox.className = 'p33-order-preview';
        sumBox.style.margin = '8px 0';
        const cashSec = ticket.querySelector('.cash48');
        if (cashSec && cashSec.parentElement) cashSec.parentElement.insertBefore(sumBox, cashSec.nextSibling);
      }
      sumBox.innerHTML =
        '<span><strong>' + esc(sym) + ' ' + esc(side) + ' ' + lev + '×</strong> · $' + collat.toLocaleString() + ' collat ($' + notional.toLocaleString() + ' notional)</span>' +
        '<span>Mark <strong>' + formatTickPrice(markPx) + '</strong> · Pending stop <strong>' + formatTickPrice(stopPx) + '</strong></span>';
    }

    const volNow = document.querySelector('[data-field="partial-stop.12"]');
    const fundNow = document.querySelector('[data-field="partial-stop.13"]');
    const maxNow = document.querySelector('[data-field="partial-stop.44"]');
    if (market.stats) {
      if (volNow) volNow.textContent = market.stats.vol;
      if (fundNow) fundNow.textContent = market.stats.fund;
      if (maxNow) maxNow.textContent = (market.maxLev || market.stats.maxLev) + '× market max';
    }
    const availEl = document.querySelector('[data-field="partial-stop.39"]');
    if (availEl) availEl.textContent = '$' + availUsd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const eqEl = document.querySelector('[data-field="partial-stop.40"]');
    if (eqEl) eqEl.textContent = '$' + equityUsd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    // Pass 38.9 (ChatGPT P0-1): Perps orders are persisted EXCLUSIVELY via explicit preview actions (saveExplicitPerpOrder).
    // Never recreate or mutate wl_p38_open_order_v1 during Partial Stop URL restoration or reload.
    const effectiveRev = activeCtx.fromUrl ? (qRev > 0 ? qRev : storedRev) : storedRev;
    const q = '?market=' + encodeURIComponent(sym) + '&side=' + encodeURIComponent(side.toLowerCase()) + '&lev=' + encodeURIComponent(String(lev)) + '&collat=' + encodeURIComponent(String(collat)) + '&wallet=' + encodeURIComponent(activeWalletId) + (effectiveRev > 0 ? '&rev=' + encodeURIComponent(String(effectiveRev)) : '');
    document.querySelectorAll('a[href*="positions/"]').forEach((a) => {
      if (/Review open orders/i.test(a.textContent || '')) a.setAttribute('href', '../../pages/positions/' + viewFile() + q);
    });
    syncPerpChartAxes(document);
    syncHeader(st);
  }

  var p385PosDefaults;
  function syncPositionsOpenOrder() {
    if (!location.pathname.includes('/positions/')) return;
    const st = loadState();
    const p = PERSONAS[st.personaId] || PERSONAS.guest;
    const activeWalletId = p.walletId || p.id;
    const vf = viewFile();
    const availUsd = p.id === 'guest' ? 0 : getPersonaCash(st, p.id);
    const equityUsd = p.id === 'guest' ? 0 : getPersonaTotalPortfolio(st, p.id);

    // Snapshot static BTC defaults once so wallet switches can cleanly restore them without reload.
    if (!p385PosDefaults) {
      const pickSum0 = document.querySelector('.pick48 > summary');
      const stop0 = document.querySelector('aside.stop48');
      const figs0 = [...document.querySelectorAll('figure.chart48')].map((f) => f.innerHTML);
      const btc0 = resolvePerpMarket('BTC');
      const btcStats0 = btc0.stats || getPerpStats('BTC');
      const rowPosSpan0 = [...document.querySelectorAll('.ticket48 .row48 span')].find((el) => /·\s*(Long|Short)/.test(el.textContent || ''));
      const openListRow0 = [...document.querySelectorAll('.row48')].find((r) => r.querySelector('b') && /·\s*Limit/.test(r.querySelector('b').textContent || ''));
      p385PosDefaults = {
        pickHtml: pickSum0 ? pickSum0.innerHTML : '',
        stopHtml: stop0 ? stop0.innerHTML : '',
        figsHtml: figs0,
        chgText: typeof btc0.d1 === 'number' ? ((btc0.d1 >= 0 ? '+' : '−') + Math.abs(btc0.d1).toFixed(2) + '%') : '+3.29%',
        chgClass: (typeof btc0.d1 === 'number' ? btc0.d1 >= 0 : true) ? 'up48' : 'dn48',
        volText: btcStats0.vol || '$2.94B',
        fundText: btcStats0.fund || '0.00032%',
        maxText: (btc0.maxLev || 40) + '× market max',
        openListHtml: openListRow0 ? openListRow0.innerHTML : '',
        rowPosSpanEl: rowPosSpan0 || null,
        openListRowEl: openListRow0 || null,
      };
    }

    // Pass 38.7 (ChatGPT P0-1): ALWAYS clear old slider handler on every wallet switch & tag preview CTA links.
    const ticketInit = document.querySelector('.ticket48');
    if (ticketInit) {
      const oldInp = ticketInit.querySelector('input[type="range"]');
      if (oldInp) oldInp.oninput = null;
    }
    document.querySelectorAll('a.cta48[href*="partial-stop"]').forEach((a) => a.setAttribute('data-p387-cta', 'partial-stop'));

    // Pass 38.5 (ChatGPT P0-2): ALWAYS bind Available & Total equity directly to current wallet ledger.
    const fmtUsd2 = (v) => '$' + Number(v || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const availEl = document.querySelector('[data-field="positions.39"]');
    if (availEl) availEl.textContent = fmtUsd2(availUsd);
    const eqEl = document.querySelector('[data-field="positions.40"]');
    if (eqEl) eqEl.textContent = fmtUsd2(equityUsd);
    const cashStrongs = document.querySelectorAll('.cash48 strong');
    if (cashStrongs.length >= 2) {
      cashStrongs[0].textContent = fmtUsd2(availUsd);
      cashStrongs[1].textContent = fmtUsd2(equityUsd);
    }

    // Pass 38.7 / 38.9 (ChatGPT P0-1, P1-5): prune unfunded orders & reject pruned/removed URL revisions.
    pruneUnfundedPerpOrder(activeWalletId, p.id, availUsd);
    const qs = new URLSearchParams(location.search);
    const prunedRev = readPrunedPerpRev(activeWalletId);
    const stored = readStoredPerpOrder(activeWalletId);
    const eligibleStored = (stored && isPerpOrderEligible(stored, p.id, availUsd)) ? stored : null;
    let ctx = null;
    if (qs.get('market')) {
      const qWallet = qs.get('wallet');
      const qRev = Math.max(0, Number(qs.get('rev') || 0));
      if (!qWallet || qWallet === activeWalletId) {
        if (eligibleStored && (Number(eligibleStored.rev) || 0) > qRev) {
          ctx = eligibleStored;
        } else if (prunedRev > 0 && qRev <= prunedRev) {
          ctx = eligibleStored;
        } else {
          const cand = { walletId: activeWalletId, market: qs.get('market').toUpperCase(), side: (qs.get('side') || 'long').toLowerCase() === 'short' ? 'Short' : 'Long', lev: Math.max(1, Number(qs.get('lev') || 5)), collat: Math.max(10, Number(qs.get('collat') || 100)) };
          if (isPerpOrderEligible(cand, p.id, availUsd)) ctx = cand;
        }
      } else {
        ctx = eligibleStored;
      }
    } else {
      ctx = eligibleStored;
    }

    const pickSum = document.querySelector('.pick48 > summary');
    const stopBanner = document.querySelector('aside.stop48');
    const ticket = document.querySelector('.ticket48');
    const chgEl = document.querySelector('[data-field="positions.11"]');
    const volEl = document.querySelector('[data-field="positions.12"]');
    const fundEl = document.querySelector('[data-field="positions.13"]');
    const maxEl = document.querySelector('[data-field="positions.44"]');

    if (!ctx || !ctx.market) {
      p387PosFetchSeq++;
      p388PosPendingKey = '';
      // Pass 38.7 (ChatGPT P0-1 & P1-6): canonical BTC restore + bind live empty-order leverage slider + disable preview if wallet cannot fund $10 min.
      const stale = document.getElementById('p383-open-order');
      if (stale) stale.remove();
      document.body.dataset.p383PosChart = '';
      document.title = 'world.lol · Open orders';
      const btcMkt = resolvePerpMarket('BTC');
      const btcStats = btcMkt.stats || getPerpStats('BTC');
      const btcMaxLev = btcMkt.maxLev || 40;
      if (pickSum && p385PosDefaults.pickHtml) pickSum.innerHTML = p385PosDefaults.pickHtml;
      if (chgEl && typeof btcMkt.d1 === 'number') {
        chgEl.textContent = (btcMkt.d1 >= 0 ? '+' : '−') + Math.abs(btcMkt.d1).toFixed(2) + '%';
        chgEl.className = btcMkt.d1 >= 0 ? 'up48' : 'dn48';
      }
      if (volEl && btcStats) volEl.textContent = btcStats.vol;
      if (fundEl && btcStats) fundEl.textContent = btcStats.fund;
      if (maxEl) maxEl.textContent = btcMaxLev + '× market max';
      const dstFigs = [...document.querySelectorAll('figure.chart48')];
      p385PosDefaults.figsHtml.forEach((h, i) => { if (dstFigs[i]) { dstFigs[i].innerHTML = h; dstFigs[i].removeAttribute('data-p383-market'); dstFigs[i].removeAttribute('data-p3811-chart-state'); dstFigs[i].removeAttribute('data-p3811-chart-sym'); } });
      if (stopBanner) {
        const sm = stopBanner.querySelector('small');
        if (sm) sm.textContent = 'No open orders';
        const h2 = stopBanner.querySelector('h2');
        if (h2) h2.textContent = 'No open orders in this wallet';
        const pEl = stopBanner.querySelector('p');
        if (pEl) pEl.textContent = 'Switch to a market to preview a Demo Perps order.';
      }
      if (p385PosDefaults.openListRowEl) {
        p385PosDefaults.openListRowEl.innerHTML = '<b>No open orders</b><span>—</span>';
      }
      if (p385PosDefaults.rowPosSpanEl) {
        p385PosDefaults.rowPosSpanEl.textContent = 'Empty';
      }
      const canFund = p.id === 'guest' || availUsd >= 10;
      const emptyCollat = canFund ? (p.id === 'guest' ? 100 : Math.min(100, Math.max(10, Math.floor(availUsd)))) : 0;
      const syncEmptyTicket = (liveLev) => {
        const curLev = Math.min(btcMaxLev, Math.max(1, Number(liveLev) || 5));
        if (ticket) {
          const levOut = ticket.querySelector('[data-field$=".41"], .lev48 output');
          if (levOut) levOut.textContent = curLev + '×';
        }
        document.querySelectorAll('a.cta48[data-p387-cta="partial-stop"], a.cta48[href*="partial-stop"]').forEach((a) => {
          a.setAttribute('data-p387-cta', 'partial-stop');
          if (!canFund) {
            a.removeAttribute('href');
            a.setAttribute('aria-disabled', 'true');
            a.style.pointerEvents = 'none';
            a.style.opacity = '0.45';
            a.onclick = (ev) => { ev.preventDefault(); };
          } else {
            a.href = buildPartialStopHref({ market: 'BTC', side: 'long', lev: curLev, collat: emptyCollat, walletId: activeWalletId }, vf);
            a.removeAttribute('aria-disabled');
            a.style.pointerEvents = '';
            a.style.opacity = '';
            a.onclick = (ev) => {
              if (a.getAttribute('aria-disabled') === 'true') { ev.preventDefault(); return; }
              const stopPx = roundPerpPriceTick(btcMkt.mark * 0.97);
              const rev = saveExplicitPerpOrder({
                walletId: activeWalletId,
                market: 'BTC',
                side: 'Long',
                lev: curLev,
                collat: emptyCollat,
                notional: roundCents(emptyCollat * curLev),
                mark: btcMkt.mark,
                stop: stopPx,
                maxLev: btcMaxLev,
              });
              a.href = buildPartialStopHref({ market: 'BTC', side: 'long', lev: curLev, collat: emptyCollat, walletId: activeWalletId, rev }, vf);
            };
          }
        });
      };
      if (ticket) {
        const levInp = ticket.querySelector('input[type="range"]');
        if (levInp) {
          levInp.max = String(btcMaxLev);
          levInp.value = '5';
          levInp.oninput = () => syncEmptyTicket(Number(levInp.value));
        }
      }
      syncEmptyTicket(5);
      syncPerpChartAxes(document);
      return;
    }

    const sym = String(ctx.market).toUpperCase();
    const market = resolvePerpMarket(sym);
    const side = ctx.side === 'Short' || String(ctx.side).toLowerCase() === 'short' ? 'Short' : 'Long';
    const lev = Math.min(market.maxLev || 40, Math.max(1, Number(ctx.lev) || 5));
    const collat = Math.max(10, Number(ctx.collat) || 100);
    const notional = roundCents(collat * lev);
    const builder = roundCents(notional * 0.001);
    document.title = 'world.lol · ' + sym + ' · Open orders';

    // Restore banner & open-order list structure before writing active market values
    if (stopBanner && p385PosDefaults.stopHtml) stopBanner.innerHTML = p385PosDefaults.stopHtml;
    if (p385PosDefaults.openListRowEl && p385PosDefaults.openListHtml) p385PosDefaults.openListRowEl.innerHTML = p385PosDefaults.openListHtml;

    if (stopBanner) {
      const sm = stopBanner.querySelector('small');
      if (sm) sm.textContent = sym + ' · Partly filled';
    }
    if (p385PosDefaults.openListRowEl) {
      const bEl = p385PosDefaults.openListRowEl.querySelector('b');
      if (bEl) bEl.textContent = sym + ' · Limit';
    }
    if (p385PosDefaults.rowPosSpanEl) {
      p385PosDefaults.rowPosSpanEl.textContent = sym + ' · ' + side;
    }

    if (pickSum) {
      const coinObj = resolveCoin(sym);
      pickSum.innerHTML = '<img width="31" height="31" alt="" src="../../assets/logos/' + esc((coinObj && coinObj.logo) || 'bitcoin.webp') + '">' + esc(sym) + ' <span>Perp</span> <span>⌄</span>';
    }
    // Pass 38.6 (ChatGPT P1-10 & P1-11): canonical Dec 25 Perps 24H % and market max leverage.
    const stats = market.stats || getPerpStats(sym);
    if (chgEl && typeof market.d1 === 'number') {
      chgEl.textContent = (market.d1 >= 0 ? '+' : '−') + Math.abs(market.d1).toFixed(2) + '%';
      chgEl.className = market.d1 >= 0 ? 'up48' : 'dn48';
    } else if (chgEl && stats) {
      chgEl.textContent = stats.chg;
      chgEl.className = stats.up ? 'up48' : 'dn48';
    }
    if (volEl && stats) volEl.textContent = stats.vol;
    if (fundEl && stats) fundEl.textContent = stats.fund;
    if (maxEl) maxEl.textContent = (market.maxLev || (stats && stats.maxLev) || 40) + '× market max';

    const maxLev = market.maxLev || ctx.maxLev || (stats ? stats.maxLev : 40);
    let box = document.getElementById('p383-open-order');
    if (!box) {
      box = document.createElement('div');
      box.id = 'p383-open-order';
      box.className = 'p33-order-preview';
      box.style.cssText = 'margin:10px 0;padding:10px 12px;border:1px solid #e6e0d4;border-radius:12px;display:flex;flex-direction:column;gap:4px;font:600 13px/1.4 Figtree,system-ui,sans-serif;';
      const anchor = document.querySelector('.ticket48') || document.querySelector('main');
      if (anchor) anchor.insertBefore(box, anchor.firstChild);
    }
    const applyPositionsTicket = (liveLev, liveSide) => {
      const curLev = Math.min(maxLev || 40, Math.max(1, Number(liveLev) || lev));
      const curSide = liveSide || side;
      const curNotional = roundCents(collat * curLev);
      const curBuilder = roundCents(curNotional * 0.001);
      if (ticket) {
        const levOut = ticket.querySelector('[data-field$=".41"], .lev48 output');
        if (levOut) levOut.textContent = curLev + '×';
      }
      box.innerHTML = '<span data-p383-open-order-title><strong>' + esc(sym) + ' ' + esc(curSide) + ' ' + curLev + '×</strong> · Partly filled · Stop pending</span>' +
        '<span>$' + collat.toLocaleString('en-US') + ' collateral · $' + curNotional.toLocaleString('en-US') + ' notional · Builder fee $' + curBuilder.toFixed(2) + (maxLev ? ' · ' + maxLev + '× market max' : '') + '</span>';
      box.setAttribute('data-p383-market', sym);
      box.setAttribute('data-p383-side', curSide);
      document.querySelectorAll('a.cta48[data-p387-cta="partial-stop"], a.cta48[href*="partial-stop"]').forEach((a) => {
        a.setAttribute('data-p387-cta', 'partial-stop');
        a.href = buildPartialStopHref({ market: sym, side: curSide, lev: curLev, collat, walletId: activeWalletId }, vf);
        a.removeAttribute('aria-disabled');
        a.style.pointerEvents = '';
        a.style.opacity = '';
        a.onclick = (ev) => {
          if (a.getAttribute('aria-disabled') === 'true') { ev.preventDefault(); return; }
          const stopPx = curSide === 'Short' ? roundPerpPriceTick(market.mark * 1.03) : roundPerpPriceTick(market.mark * 0.97);
          const rev = saveExplicitPerpOrder({
            walletId: activeWalletId,
            market: sym,
            side: curSide,
            lev: curLev,
            collat,
            notional: curNotional,
            mark: market.mark,
            stop: stopPx,
            maxLev: maxLev || null,
          });
          a.href = buildPartialStopHref({ market: sym, side: curSide, lev: curLev, collat, walletId: activeWalletId, rev }, vf);
        };
      });
    };
    if (ticket) {
      const levInp = ticket.querySelector('input[type="range"]');
      if (levInp) {
        levInp.max = String(maxLev || 40);
        levInp.value = String(lev);
        // Pass 38.6 (ChatGPT P0-3): bind Positions leverage slider directly to live notional & CTA href.
        levInp.oninput = () => applyPositionsTicket(Number(levInp.value), box.getAttribute('data-p383-side') || side);
      }
      ticket.querySelectorAll('button').forEach((b) => {
        if (/Short|Long/.test(b.textContent || '') && b.textContent.trim().split(/\s+/).length <= 3) {
          const isShortBtn = /Short/.test(b.textContent);
          b.setAttribute('aria-pressed', (isShortBtn ? side === 'Short' : side === 'Long') ? 'true' : 'false');
        }
      });
    }
    applyPositionsTicket(lev, side);

    // Pass 38.8 (ChatGPT P1-1): track pending (walletId:sym) and rendered (p383PosChart) separately;
    // set p383PosChart ONLY after successfully applying the fetched chart to the DOM.
    const nextPosKey = activeWalletId + ':' + sym;
    const posFigsNow = [...document.querySelectorAll('figure.chart48')];
    const posAlreadyRendered = document.body.dataset.p383PosChart === sym && posFigsNow.length > 0 && posFigsNow.every((f) => f.getAttribute('data-p383-market') === sym);
    if (sym !== 'BTC' && !posAlreadyRendered && p388PosPendingKey !== nextPosKey) {
      // Pass 38.11 (ChatGPT Pass 38.10 P1-1): immediately clear mismatched chart before fetch completes.
      setPerpChartStatus('loading', sym, { attrName: 'data-p383-market', clearPosBody: true });
      p388PosPendingKey = nextPosKey;
      const reqSeq = ++p387PosFetchSeq;
      const srcUrl = '../perps-' + sym.toLowerCase() + '/' + vf;
      fetch(srcUrl).then((r) => {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.text();
      }).then((html) => {
        if (reqSeq !== p387PosFetchSeq || p388PosPendingKey !== nextPosKey) return;
        const curSt = loadState();
        const curP = PERSONAS[curSt.personaId] || PERSONAS.guest;
        if ((curP.walletId || curP.id) !== activeWalletId) return;
        const doc = new DOMParser().parseFromString(html || '', 'text/html');
        const dstFigs = [...document.querySelectorAll('figure.chart48')];
        const matchedFigs = matchPerpChartFigures(doc, dstFigs, sym);
        if (!matchedFigs) {
          throw new Error('Incomplete or invalid chart figures');
        }
        matchedFigs.forEach(({ dst, src }) => {
          dst.innerHTML = src.innerHTML;
          dst.removeAttribute('data-p3811-chart-state');
          dst.removeAttribute('data-p3811-chart-sym');
        });
        document.querySelectorAll('figure.chart48').forEach((f) => f.setAttribute('data-p383-market', sym));
        document.querySelectorAll('small').forEach((el) => { if (/market max/.test(el.textContent || '')) el.textContent = (maxLev || 40) + '× market max'; });
        const srcVol = doc.querySelector('[data-field$=".12"]');
        const dstVol = document.querySelector('[data-field="positions.12"]');
        if (srcVol && dstVol) dstVol.textContent = srcVol.textContent;
        const srcFund = doc.querySelector('[data-field$=".13"]');
        const dstFund = document.querySelector('[data-field="positions.13"]');
        if (srcFund && dstFund) dstFund.textContent = srcFund.textContent;
        document.body.dataset.p383PosChart = sym;
        syncPerpChartAxes(document);
      }).catch(() => {
        if (reqSeq !== p387PosFetchSeq || p388PosPendingKey !== nextPosKey) return;
        const curSt = loadState();
        const curP = PERSONAS[curSt.personaId] || PERSONAS.guest;
        if ((curP.walletId || curP.id) !== activeWalletId) return;
        setPerpChartStatus('error', sym, {
          attrName: 'data-p383-market',
          clearPosBody: true,
          onRetry: () => {
            p388PosPendingKey = '';
            syncPositionsOpenOrder();
          },
        });
      }).finally(() => {
        // Pass 38.10 (ChatGPT P1-1): require BOTH reqSeq and pending key to match so an obsolete overlapping request never clears a newer request's pending key.
        if (reqSeq === p387PosFetchSeq && p388PosPendingKey === nextPosKey) p388PosPendingKey = '';
      });
    } else if (sym === 'BTC') {
      p387PosFetchSeq++;
      p388PosPendingKey = '';
      document.body.dataset.p383PosChart = 'BTC';
      const dstFigs = [...document.querySelectorAll('figure.chart48')];
      p385PosDefaults.figsHtml.forEach((h, i) => { if (dstFigs[i]) { dstFigs[i].innerHTML = h; dstFigs[i].removeAttribute('data-p3811-chart-state'); dstFigs[i].removeAttribute('data-p3811-chart-sym'); dstFigs[i].setAttribute('data-p383-market', 'BTC'); } });
      syncPerpChartAxes(document);
    } else {
      // Pass 38.9 (ChatGPT P1-2): invalidate any pending fetch when switching back to an already-rendered chart.
      if (posAlreadyRendered) {
        p387PosFetchSeq++;
        p388PosPendingKey = '';
      }
      syncPerpChartAxes(document);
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

    const flowList = document.querySelector('ol.w-frt');
    const flowOrigItems = flowList ? [...flowList.children] : [];
    const flowOrigSmalls = flowOrigItems.map((li) => {
      const sm = li.querySelector('small');
      return sm ? sm.textContent : '';
    });

    let lastRawAmt = 25;
    let ptInputInvalid = false;
    const recalc = (rawAmt, sideOverride) => {
      if (rawAmt !== undefined && rawAmt !== null) {
        const rawStr = String(rawAmt).trim();
        const parsed = Number(rawStr);
        if (rawStr === '' || !Number.isFinite(parsed) || parsed <= 0) {
          ptInputInvalid = true;
          lastRawAmt = 0;
        } else {
          ptInputInvalid = false;
          lastRawAmt = parsed;
        }
      }
      const side = (sideOverride || document.body.dataset.p383PtSide || 'buy') === 'sell' ? 'sell' : 'buy';
      const st = loadState();
      const reqAmt = ptInputInvalid ? 0 : Math.max(1, roundCents(lastRawAmt || 25));
      const queuedBuyUsd = roundCents((st.cart || []).filter((c) => c.id === coin.id && (c.side || 'buy') === 'buy').reduce((s, c) => s + (Number(c.usd) || 0), 0));
      const queuedSellUsd = roundCents((st.cart || []).filter((c) => c.id === coin.id && c.side === 'sell').reduce((s, c) => s + (Number(c.usd) || 0), 0));
      const capNow = enforceVaultCap(coin, 0, st.personaId, st);
      const remainBuyRoom = Number.isFinite(capNow.maxUsd) ? Math.max(0, roundCents(capNow.maxUsd - queuedBuyUsd)) : Infinity;
      const heldUsd = getPersonaHoldingUsd(st.personaId, coin.id, st);
      const remainSellRoom = Math.max(0, roundCents(heldUsd - queuedSellUsd));
      const amt = ptInputInvalid
        ? 0
        : side === 'buy'
          ? (remainBuyRoom > 0 ? Math.min(reqAmt, remainBuyRoom) : 0)
          : (remainSellRoom > 0 ? Math.min(reqAmt, remainSellRoom) : 0);
      const econ = calcItemEconomics({ id: coinId, usd: amt, isPerp: true, side, chain: 'HyperEVM' });
      const leaves = econ.buyLeaves;
      const arrives = econ.sellArrives;
      const netPrincipal = amt * (1 - 0.001);
      const shares = Math.round((netPrincipal / coin.price) * 100) / 100;
      const minShares = Math.round(shares * 0.985 * 100) / 100;
      const fmtAmt = (v) => v.toLocaleString('en-US', Math.abs(v - Math.round(v)) >= 0.005 ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : { maximumFractionDigits: 0 });
      const fmtMoney2 = (v) => v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

      document.body.dataset.p383PtSide = side;
      document.body.dataset.p383PtAmt = String(amt);

      const setField = (sel, txt) => { const el = document.querySelector(sel); if (el) el.textContent = txt; };
      // Pass 38.5 (Gemini P2-1): toggle Order Box heading & reverse flow diagram on Sell mode.
      const orderHeading = document.querySelector('[data-field="' + prefix + '.w-h2.3"]');
      if (orderHeading) {
        const baseTitle = (orderHeading.textContent || coin.name).replace(/^(Buy|Sell)\s+/i, '');
        orderHeading.textContent = (side === 'sell' ? 'Sell ' : 'Buy ') + baseTitle;
      }
      if (flowList && flowOrigItems.length === 4) {
        const ordered = side === 'sell'
          ? [flowOrigItems[3], flowOrigItems[2], flowOrigItems[1], flowOrigItems[0]]
          : flowOrigItems;
        ordered.forEach((li) => flowList.appendChild(li));
        const sellSmalls = ['from your wallet', 'redeems on HyperEVM', 'to USDC', 'to your wallet'];
        ordered.forEach((li, i) => {
          const sm = li.querySelector('small');
          if (sm) sm.textContent = side === 'sell' ? sellSmalls[i] : flowOrigSmalls[i];
        });
      }

      setField('[data-field="' + prefix + '.is-sum.1"]', side === 'sell'
        ? ('$' + arrives.toFixed(2) + ' USDC')
        : (shares.toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' ' + coin.sym));
      setField('[data-field="' + prefix + '.w-bill.11"]', side === 'sell'
        ? ('$' + roundCents(arrives * 0.997).toFixed(2) + ' USDC')
        : minShares.toLocaleString('en-US', { maximumFractionDigits: 2 }));

      const depNote = document.querySelector('[data-p37-dep-note]');
      if (depNote) {
        depNote.textContent = side === 'sell'
          ? ('Ensemble withdrawal · 0.30%: $' + econ.redeemFeeUsd.toFixed(2) + ' (charged separately by Ensemble on sells)')
          : ('Ensemble deposit · 0.10%: $' + (amt * 0.001).toFixed(3) + ' (deducted inside vault from $' + fmtAmt(amt) + ' principal)');
      }
      const remain = Number.isFinite(remainBuyRoom) ? Math.max(0, remainBuyRoom) : null;
      if (remain != null) {
        document.querySelectorAll('small, span, p, div').forEach((el) => {
          if (el.children.length === 0 && /Up to \$[\d,.]+ more · 10% vault limit/.test(el.textContent || '')) {
            el.textContent = 'Up to $' + fmtAmt(remain) + ' more · 10% vault limit';
          }
        });
        document.querySelectorAll('input[type="number"], input[inputmode="decimal"]').forEach((inp) => {
          if (inp.closest('.sim14')) return;
          if (side === 'buy') inp.max = String(remain); else inp.removeAttribute('max');
        });
      }
      if (depDd) depDd.textContent = side === 'sell' ? ('$' + econ.redeemFeeUsd.toFixed(2)) : ('$' + (amt * 0.001).toFixed(3));
      [['15', 'Network & bridge (HyperEVM route)', '$' + (amt > 0 ? econ.networkBridgeFeeUsd : 0).toFixed(2)],
       ['16', side === 'sell' ? 'Ensemble withdrawal · 0.30%' : 'Wallet reserve · not charged in this Demo', side === 'sell' ? ('$' + econ.redeemFeeUsd.toFixed(2)) : '$0.00']].forEach(([n, label, val]) => {
        const dd = document.querySelector('[data-field="' + prefix + '.w-bill.' + n + '"]');
        if (!dd) return;
        dd.textContent = val;
        const dt = dd.parentElement && dd.parentElement.querySelector('dt');
        if (dt) dt.textContent = label;
      });
      setField('[data-field="' + prefix + '.w-bill.17"]', '$' + econ.rawFeeUsd.toFixed(4));
      // Pass 38.5 (ChatGPT P1-3): side-aware LOL multiplier label (2x Buy, 1x Sell).
      setField('[data-field="' + prefix + '.w-bill.18"]', side === 'sell' ? '1× Demo LOL' : '2× Demo LOL');
      setField('[data-field="' + prefix + '.w-bill.19"]', '+' + econ.lol.toFixed(2).replace(/\.00$/, ''));
      const totalDd = document.querySelector('[data-field="' + prefix + '.w-bill.20"]');
      if (totalDd) {
        totalDd.textContent = side === 'sell' ? ('$' + fmtMoney2(arrives)) : ('$' + fmtMoney2(leaves));
        const totalDt = totalDd.parentElement && totalDd.parentElement.querySelector('dt');
        if (totalDt) totalDt.textContent = side === 'sell' ? 'Arrives in your wallet' : 'Leaves your wallet';
      }
      const capFull = side === 'buy' && remainBuyRoom < 10;
      const sellsAll = side === 'sell' && remainSellRoom > 0 && reqAmt >= remainSellRoom - 0.004;
      const belowMin = !ptInputInvalid && !capFull && !sellsAll && reqAmt > 0 && reqAmt < 10;
      const ptDisabled = ptInputInvalid || belowMin || capFull || amt <= 0;
      const disabledCtaText = ptInputInvalid
        ? 'Enter an amount'
        : belowMin
          ? '$10 minimum order'
          : side === 'buy'
            ? '10% vault cap reached'
            : (heldUsd > 0 ? ('All ' + coin.sym + ' already queued in cart') : ('No ' + coin.sym + ' held to sell'));
      let minHint = document.querySelector('[data-p3821-min-hint]');
      const buyForm = document.querySelector('.w-buy');
      if (buyForm) {
        if (!minHint) {
          minHint = document.createElement('small');
          minHint.setAttribute('data-p3821-min-hint', '1');
          minHint.style.cssText = 'display:block;margin-top:4px;font-size:12px;font-weight:600;color:#b42318;';
          const inpWrap = buyForm.querySelector('input[type="number"], input[inputmode="decimal"]');
          if (inpWrap && inpWrap.parentElement) inpWrap.parentElement.insertAdjacentElement('afterend', minHint);
          else buyForm.appendChild(minHint);
        }
        minHint.textContent = belowMin ? '$10 minimum order required.' : '';
        minHint.style.display = belowMin ? 'block' : 'none';
      }
      const ctaText = ptDisabled
        ? disabledCtaText
        : side === 'sell'
          ? ('Sell $' + fmtAmt(amt) + ' ' + coin.sym + ' · +$' + fmtMoney2(arrives) + ' net')
          : ('Add $' + fmtAmt(amt) + ' to the cart · You pay $' + fmtMoney2(leaves));
      document.querySelectorAll('button[data-act="pt.buy"], button[data-act="addUsd"], button[data-act="coin.add"]').forEach((b) => {
        if (b.dataset.a && !String(b.dataset.a).startsWith(coinId)) return;
        b.dataset.a = coinId + ':' + amt;
        b.dataset.p33Side = side;
        b.disabled = ptDisabled;
        b.style.opacity = ptDisabled ? '0.45' : '';
        const span = b.querySelector('span');
        if (span) span.textContent = ctaText; else b.textContent = ctaText;
      });
      const sellDirect = document.querySelector('[data-p38-pt-sell]');
      if (sellDirect) {
        const sellAmtDirect = ptInputInvalid ? 0 : (remainSellRoom > 0 ? Math.min(reqAmt, remainSellRoom) : 0);
        const sellDirectDisabled = ptInputInvalid || sellAmtDirect <= 0;
        sellDirect.dataset.p33Usd = String(sellAmtDirect);
        sellDirect.disabled = sellDirectDisabled;
        sellDirect.style.opacity = sellDirectDisabled ? '0.45' : '';
        sellDirect.textContent = sellDirectDisabled
          ? (ptInputInvalid ? 'Enter an amount' : (heldUsd > 0 ? ('All ' + coin.sym + ' already queued in cart') : ('No ' + coin.sym + ' held to sell')))
          : ('Sell $' + fmtAmt(sellAmtDirect) + ' ' + coin.sym + ' (0.25% shop + 0.30% Ensemble · 1× LOL)');
      }
    };
    p384SyncPtQuote = (rawAmt, sideOverride) => recalc(rawAmt, sideOverride);

    recalc(25);
    document.addEventListener('input', (ev) => {
      // Pass 38.3: simulator inputs (including the historical hedge simulator) never drive the buy box.
      if (ev.target.closest('.sim14, .p38-sim, #p38-hedge-sim, [data-p38-sim-amt]')) return;
      const inp = ev.target.closest('input[type="number"], input[inputmode="decimal"], input[data-on="amt"]');
      if (inp) recalc(inp.value);
    });
    document.addEventListener('click', (ev) => {
      if (ev.target.closest('.sim14, .p38-sim, #p38-hedge-sim')) return;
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
    syncPartialStopPage();
    syncPositionsOpenOrder();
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

  // Pass 38.3 (ChatGPT P0-7): every legacy #/... route lands on the canonical one-shop page,
  // which reads the same wl_p29_state_v1 wallet, cart, and receipts.
  const HASH_ROUTE_MAP = {
    portfolio: 'your-coins', 'your-coins': 'your-coins', wallet: 'your-coins', wallets: 'your-coins', you: 'your-coins', positions: 'your-coins',
    orders: 'order-and-receipt', receipts: 'order-and-receipt', cart: 'cart', checkout: 'checkout',
    'pack-cart': 'cart', 'pack-checkout': 'checkout',
  };
  function canonicalForHash(hash) {
    const h = String(hash || '').replace(/^#\/?/, '');
    if (!h) return null;
    const head = h.split(/[\/?]/)[0];
    return HASH_ROUTE_MAP[head] || null;
  }
  function pagesPrefix() {
    return location.pathname.includes('/store/') ? '../pages/' : '../';
  }
  function quotedCartItems(l, groupId) {
    const items = [];
    const usd = roundCents(Number(l.usd) || 0);
    if (l.from && !FUNDING_IDS.has(l.from.id)) {
      const coin = resolveCoin(l.from.id);
      const chain = chainKey(l.from.chain || (coin && coin.chain) || 'Ethereum');
      const directStable = l.to && FUNDING_IDS.has(l.to.id);
      const destId = directStable ? l.to.id : 'usd-coin';
      const destChain = chainKey(directStable ? (l.to.chain || chain) : chain);
      items.push({
        id: coin ? coin.id : l.from.id, sym: coin ? coin.sym : l.from.id, name: coin ? coin.name : l.from.id,
        chain, contract: contractFor(coin ? coin.id : l.from.id, chain),
        destId, destSymbol: destId === 'tether' ? 'USDT' : 'USDC', destChain,
        logo: coin ? coin.logo : '', isPerp: !!(coin && coin.isPerp), sector: (coin && coin.sector) || 'defi',
        side: 'sell', usd, swapGroup: groupId,
      });
    }
    if (l.to && !FUNDING_IDS.has(l.to.id)) {
      const coin = resolveCoin(l.to.id);
      const chain = chainKey(l.to.chain || (coin && coin.chain) || 'Ethereum');
      let buyUsd = usd;
      if (coin && l.from) {
        const st = loadState();
        const funds = getPersonaCash(st, st.personaId) + (items[0] ? calcItemEconomics(items[0]).sellArrives : 0);
        const e = calcItemEconomics({ id: coin.id, usd, isPerp: !!coin.isPerp, sector: coin.sector, side: 'buy', chain });
        if (e.buyLeaves > funds && funds > e.networkBridgeFeeUsd) buyUsd = Math.max(1, Math.floor((funds - e.networkBridgeFeeUsd) / (1 + e.rawFeeUsd / usd) * 100) / 100);
      }
      items.push({
        id: coin ? coin.id : l.to.id, sym: coin ? coin.sym : l.to.id, name: coin ? coin.name : l.to.id,
        chain, contract: contractFor(coin ? coin.id : l.to.id, chain),
        logo: coin ? coin.logo : '', isPerp: !!(coin && coin.isPerp), sector: (coin && coin.sector) || 'defi',
        side: 'buy', usd: buyUsd, swapGroup: groupId,
      });
    }
    return items;
  }

  window.__wlQuotedEconomics = function (l) {
    const items = quotedCartItems(l, '');
    return items.map((item) => {
      const e = calcItemEconomics(item);
      return { side: item.side, usd: item.usd, chain: item.chain, fee: e.allocatedShopFeeCents, network: e.networkBridgeCents, redeem: item.side === 'sell' ? e.redeemFeeCents : 0, total: e.totalFeeCents, lol: e.lol };
    });
  };

  function swapGroupsComplete(cart) {
    const groups = new Map();
    for (const item of cart || []) {
      if (!item.swapGroup) continue;
      if (!groups.has(item.swapGroup)) groups.set(item.swapGroup, []);
      groups.get(item.swapGroup).push(item);
    }
    for (const items of groups.values()) {
      const expected = Number(items[0].swapLegCount) || items.length;
      if (items.length !== expected) return false;
    }
    return true;
  }

  function initOneShopBridge() {
    const onHome = location.pathname.includes('/home/');
    const onStore = /\/store\/(index|home)\.html$/.test(location.pathname) || /\/store\/?$/.test(location.pathname);
    if (!onHome && !onStore) return;
    const hookOldOrders = () => {
      const pay = window.WP;
      if (!pay || typeof pay.ask !== 'function') return setTimeout(hookOldOrders, 120);
      pay.ask = (req) => {
        const legs = (req && req.q && req.q.legs) || [];
        const requestedState = loadState();
        const requestedPersona = requestedState.personaId;
        const requestedEpoch = Number((requestedState.resetEpochsByPersona || {})[requestedPersona]) || 0;
        const fill = () => {
          const st = loadState();
          const p = PERSONAS[st.personaId] || PERSONAS.guest;
          const reject = (reason) => {
            showToast((req && req.kind === 'sell' ? 'Sale' : req && req.kind === 'rebalance' ? 'Rebalance' : 'Swap') + ' not added: ' + reason + '. Nothing was added to your cart.');
            return false;
          };
          if (st.personaId !== requestedPersona || (Number((st.resetEpochsByPersona || {})[st.personaId]) || 0) !== requestedEpoch) return reject('the wallet changed');
          if (!legs.length) return reject('there are no quoted items');
          const cart = JSON.parse(JSON.stringify(st.cart || []));
          const holdings = getPersonaHoldings(st, p.id);
          const requestId = 'Q-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 9);
          for (let li = 0; li < legs.length; li++) {
            const l = legs[li];
            if (!l || !l.from || !l.to || !(Number(l.usd) > 0)) return reject('the quote is invalid');
            const items = quotedCartItems(l, requestId + '-' + li);
            if (!items.length) return reject('the quote has no tradable items');
            for (const item of items) {
              const coin = resolveCoin(item.id);
              if (!coin || !isCoinTradable(coin)) return reject((coin ? coin.sym : item.id) + ' is unavailable for trading');
              if (item.side === 'sell') {
                const held = holdings.filter((h) => h.id === item.id && chainKey(h.chain) === item.chain);
                const heldUsd = roundCents(held.reduce((s, h) => s + (Number(h.usd) || 0), 0));
                const queued = roundCents(cart.filter((c) => c.id === item.id && c.side === 'sell' && chainKey(c.chain) === item.chain).reduce((s, c) => s + (Number(c.usd) || 0), 0));
                if (item.usd + queued > heldUsd + 0.001) return reject('not enough ' + coin.sym + ' on ' + item.chain);
                if (held[0] && held[0].contract) item.contract = held[0].contract;
              } else {
                if (l.from && FUNDING_IDS.has(l.from.id)) {
                  const cashAvail = getPersonaCash(st, p.id);
                  const e = calcItemEconomics({ id: coin.id, usd: item.usd, isPerp: !!coin.isPerp, sector: coin.sector, side: 'buy', chain: item.chain });
                  if (e.buyLeaves > cashAvail && cashAvail > e.networkBridgeFeeUsd) {
                    item.usd = Math.max(1, Math.floor((cashAvail - e.networkBridgeFeeUsd) / (1 + e.rawFeeUsd / item.usd) * 100) / 100);
                  }
                }
                const total = roundCents(cart.filter((c) => c.id === item.id && (c.side || 'buy') === 'buy').reduce((s, c) => s + (Number(c.usd) || 0), 0) + item.usd);
                const cap = enforceVaultCap(coin, total, p.id, st);
                if (cap.capped && cap.usd + 0.001 < total) return reject(coin.sym + ' exceeds the remaining vault limit');
                if (coin.isPerp && total < 10) return reject(coin.sym + ' requires at least $10');
              }
              item.swapLegCount = items.length;
              cart.push(item);
            }
          }
          st.cart = cart;
          st.cartsByPersona = st.cartsByPersona || {};
          st.cartsByPersona[st.personaId] = cart;
          if (saveState(st) === false) return reject('the wallet changed');
          syncAll();
          location.href = '../cart/' + viewFile();
          return true;
        };
        const perpTokens = legs.map((l) => l.to && resolveCoin(l.to.id)).filter((c) => c && c.isPerp);
        if (perpTokens.length) confirmPerpTokenRisk(perpTokens, fill); else fill();
      };
    };
    const clearOldWallet = () => {
      if (!window.W || !window.W.S || !window.W.draw) return setTimeout(clearOldWallet, 120);
      window.__wlSyncCanonicalToHomeWallet(true);
    };
    if (onHome) { hookOldOrders(); clearOldWallet(); }
    const checkHash = () => {
      const target = canonicalForHash(location.hash);
      if (target) location.replace(pagesPrefix() + target + '/' + viewFile());
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    document.addEventListener('click', (ev) => {
      const a = ev.target && ev.target.closest && ev.target.closest('a[href^="#/"], [data-act="go"][data-a="checkout"], [data-act="go"][data-a="cart"]');
      if (!a) return;
      const href = a.getAttribute('href') || ('#/' + (a.dataset.a || ''));
      const target = canonicalForHash(href);
      if (!target) return;
      ev.preventDefault(); ev.stopImmediatePropagation();
      location.href = pagesPrefix() + target + '/' + viewFile();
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
        const label = 'Chainlink · $7.63 · 24H +1.3% · from ≈$7.53 · ethereum';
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
      if (price) price.textContent = '$7.63';
      const ch = tile.querySelector('[data-testid="tile-change"], .p-change');
      if (ch) { ch.textContent = '+1.3%'; ch.classList.remove('down'); ch.classList.add('up'); }
      const from = tile.querySelector('.p-window small');
      if (from) from.textContent = 'from $7.53';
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

  // Pass 38.3 (Item 29): connected $0 wallets get starter recommendations on the empty Portfolio.
  function emptyStarterHtml(p, vf) {
    const perps = p.id === 'empty_perps';
    const ids = perps ? ['pt-ivol', 'pt-vol', 'pt-bear'] : ['bitcoin', 'ethereum', 'solana'];
    const cards = ids.map((id) => {
      const c = resolveCoin(id);
      if (!c) return '';
      const href = c.isPerp ? ('../' + (c.dest || 'perp-tokens') + '/' + vf) : ('../coin/' + vf + '?coin=' + encodeURIComponent(c.id));
      return '<a class="p29-btn p29-btn--sm" style="margin:4px 6px 4px 0;" href="' + href + '">' + esc(c.sym) + ' · ' + formatPrice(c.price) + '</a>';
    }).join('');
    return '<div id="p383-empty-starters" data-p383-empty="' + esc(p.id) + '" style="padding:14px 16px;border-top:1px solid #ebe5da;">' +
      '<strong>' + (perps ? 'Perps starter shelf' : 'Starter recommendations') + '</strong>' +
      '<p style="margin:4px 0 8px;color:#6b6679;font-size:13px;">This connected Demo wallet has $0.00 and no coins yet. ' + (perps ? 'Explore Perps and Ensemble Perp Tokens, then fund the wallet to trade.' : 'Start with these major coins.') + '</p>' +
      cards +
      (perps ? '<a class="p29-btn p29-btn--sm" href="../perps/' + vf + '">Open Perps →</a>' : '<a class="p29-btn p29-btn--sm" href="../home/' + vf + '">Browse Shop →</a>') +
      '</div>';
  }

  function syncLegacyPackPreview(st, p) {
    if (!/\/(pack-cart|pack-checkout)\//.test(location.pathname)) return;
    const cash = p.id === 'guest' ? 0 : getPersonaCash(st, p.id);
    const totalEl = [...document.querySelectorAll('*')].find((el) => el.children.length === 0 && /^\$[\d,.]+$/.test((el.textContent || '').trim()) && /Cart total/i.test((el.previousElementSibling && el.previousElementSibling.textContent) || ''));
    const packTotal = totalEl ? Number(totalEl.textContent.replace(/[^0-9.]/g, '')) : 100.28;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    const nodes = [];
    while ((node = walker.nextNode())) nodes.push(node);
    nodes.forEach((n) => {
      const parent = n.parentElement;
      if (!parent) return;
      const label = (parent.previousElementSibling && parent.previousElementSibling.textContent) || '';
      if (/^\s*Available\s*$/i.test(label) && /\$/.test(n.nodeValue || '')) n.nodeValue = '$' + cash.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      if (/After this preview/i.test(label) && /\$/.test(n.nodeValue || '')) n.nodeValue = '$' + Math.max(0, roundCents(cash - packTotal)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    });
    if (!document.getElementById('p383-pack-bridge')) {
      const main = document.querySelector('main') || document.body;
      const note = document.createElement('p');
      note.id = 'p383-pack-bridge';
      note.style.cssText = 'margin:10px 0;font:600 13px/1.4 Figtree,system-ui,sans-serif;';
      const vf = viewFile();
      note.innerHTML = 'This preview uses your live Demo wallet' + (p.id === 'guest' ? '' : ' (<strong>' + esc(p.name) + '</strong>)') + '. <a href="../cart/' + vf + '">Open your cart</a> · <a href="../checkout/' + vf + '">Open Demo checkout</a>';
      main.insertBefore(note, main.firstChild);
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
    syncLegacyPackPreview(st, p);

    if (/\/(positions|swing|limit|partial-stop|explore|pack-cart|pack-checkout|wallet-pack)\//.test(location.pathname)) {
      const fmt2 = (v) => '$' + Number(v || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      const availDisp = p.id === 'guest' ? 0 : cash;
      const totalDisp = p.id === 'guest' ? 0 : total;
      const f39 = document.querySelector('[data-field$=".39"]');
      if (f39) f39.textContent = fmt2(availDisp);
      const f40 = document.querySelector('[data-field$=".40"]');
      if (f40) f40.textContent = fmt2(totalDisp);
      const cashStrongs = document.querySelectorAll('.cash48 strong');
      if (cashStrongs.length >= 2) {
        cashStrongs[0].textContent = fmt2(availDisp);
        cashStrongs[1].textContent = fmt2(totalDisp);
      }
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        const txt = node.nodeValue || '';
        if (/\$4,140(\.00)?/.test(txt)) node.nodeValue = txt.replace(/\$4,140(\.00)?/g, () => fmt2(availDisp));
        else if (/\$5,867\.59|\$5,868/.test(txt)) node.nodeValue = txt.replace(/\$5,867\.59|\$5,868/g, () => fmt2(totalDisp));
      }
    }

    if (!location.pathname.includes('/your-coins/')) return;
    const main = document.querySelector('main') || document.body;
    Array.from(main.children).forEach((ch) => {
      if (ch.id !== 'p38-portfolio-root' && ch.id !== 'p383-snapshot-note') ch.style.display = 'none';
    });
    let root = document.getElementById('p38-portfolio-root');
    if (!root) {
      root = document.createElement('section');
      root.id = 'p38-portfolio-root';
      main.insertBefore(root, main.firstChild);
    }

    const perpsState = getPersonaPerpsState(st, p.id);
    const perpsEq = getPersonaPerpsEquity(st, p.id);
    const perpsMargin = roundCents(Number(perpsState && perpsState.margin) || 0);
    const perpsReserved = roundCents(Number(perpsState && perpsState.reserved) || 0);
    const perpsPostedEq = roundCents(Math.max(0, perpsEq - perpsReserved));
    const perpsPositions = (perpsState && perpsState.book && Array.isArray(perpsState.book.positions)) ? perpsState.book.positions : [];
    const perpsOrders = (perpsState && perpsState.book && Array.isArray(perpsState.book.orders)) ? perpsState.book.orders : [];
    const invested = roundCents(holdings.filter((h) => !FUNDING_IDS.has(h.id)).reduce((s, h) => s + (Number(h.usd) || 0), 0) + perpsPostedEq);
    const exactTotal = roundCents(holdings.reduce((s, h) => s + (Number(h.usd) || 0), 0) + getPersonaCashReserve(st, p.id) + perpsEq);

    // Pass 38.7 (ChatGPT P1-9): if any held non-stablecoin has missing/0 move metadata and series files aren't loaded yet, load them and refresh Portfolio.
    const needsSeries = holdings.some((h) => {
      const c = resolveCoin(h.id);
      return c && !FUNDING_IDS.has(c.id) && c.sector !== 'stable' && (!c.move24h || !c.move7d || !c.move30d);
    });
    if (needsSeries && !(window.WD && window.WD.l1) && !window.__p387PortfolioLinesRequested) {
      window.__p387PortfolioLinesRequested = true;
      const tag = document.querySelector('script[src*="pass29.js"]');
      const rootUrl = tag ? new URL(tag.src, location.href).href.replace(/assets\/pass29\.js.*$/, '') : '../../';
      Promise.all(['lines-0', 'lines-1', 'lines-m'].map((f) => new Promise((res) => {
        const sc = document.createElement('script');
        sc.src = rootUrl + 'store/data/' + f + '.js';
        sc.onload = res; sc.onerror = res;
        document.head.appendChild(sc);
      }))).then(() => syncPortfolioAndSubpages());
    }
    // Pass 38.9 (ChatGPT P1-3): track historical data coverage per period; return null when no holding has recorded data,
    // and disclose incomplete coverage when only some holdings have recorded history for a period.
    const wChangeInfo = (field) => {
      if (exactTotal <= 0) return { value: null, coveredUsd: 0, totalUsd: 0, covPct: 0, partial: false };
      const tfKey = field === 'move7d' ? 'w' : field === 'move30d' ? 'm' : 'd';
      let weighted = 0;
      let coveredUsd = 0;
      let holdingsTotalUsd = 0;
      holdings.forEach((h) => {
        const usd = Math.max(0, Number(h.usd) || 0);
        if (usd <= 0) return;
        holdingsTotalUsd += usd;
        const c = resolveCoin(h.id) || {};
        const mv = resolveCoinPeriodMove(c, tfKey);
        if (mv !== null && Number.isFinite(mv)) {
          coveredUsd += usd;
          weighted += (usd / exactTotal) * mv;
        }
      });
      if (coveredUsd <= 0) return { value: null, coveredUsd: 0, totalUsd: holdingsTotalUsd, covPct: 0, covLabel: '0%', partial: false };
      const rawCovPct = holdingsTotalUsd > 0 ? (coveredUsd / holdingsTotalUsd) * 100 : 100;
      const covPct = Math.round(rawCovPct);
      const covLabel = rawCovPct <= 0 ? '0%' : rawCovPct >= 100 ? '100%' : rawCovPct < 1 ? '<1%' : rawCovPct > 99 ? '>99%' : (Math.round(rawCovPct) + '%');
      const partial = holdingsTotalUsd > 0 && coveredUsd < holdingsTotalUsd - 0.01;
      return { value: Math.round(weighted * 100) / 100, coveredUsd, totalUsd: holdingsTotalUsd, covPct, covLabel, partial };
    };
    const ch24Info = wChangeInfo('move24h'), ch7Info = wChangeInfo('move7d'), ch30Info = wChangeInfo('move30d');
    const ch24 = ch24Info.value, ch7 = ch7Info.value, ch30 = ch30Info.value;
    // Pass 38.10 (ChatGPT P2-2): format partial coverage with <1% and >99% boundary labels; reserve 0% and 100% strictly for exact states.
    const partialNotes = [
      ch24Info.partial ? ('24H: ' + ch24Info.covLabel) : '',
      ch7Info.partial ? ('7D: ' + ch7Info.covLabel) : '',
      ch30Info.partial ? ('30D: ' + ch30Info.covLabel) : '',
    ].filter(Boolean);
    const fmtChg = (v) => {
      if (v === null || v === undefined || !Number.isFinite(v)) {
        return '<span class="p38-unavail" style="color:#6b6679;">—</span>';
      }
      const absFmt = Math.abs(v) >= 1000
        ? Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
        : Math.abs(v).toFixed(2);
      return '<span class="' + (v >= 0 ? 'p38-up' : 'p38-dn') + '">' + (v >= 0 ? '+' : '−') + absFmt + '%</span>';
    };

    const byChain = {};
    holdings.forEach((h) => {
      const ch = chainKey(h.chain) || 'Other';
      byChain[ch] = roundCents((byChain[ch] || 0) + (Number(h.usd) || 0));
    });
    const reserveCash = getPersonaCashReserve(st, p.id);
    if (reserveCash > 0.01) byChain['Cash Reserve'] = roundCents((byChain['Cash Reserve'] || 0) + reserveCash);
    if (perpsPostedEq > 0.01) byChain['Perps Margin'] = roundCents((byChain['Perps Margin'] || 0) + perpsPostedEq);
    if (perpsReserved > 0.01) byChain['Reserved for Open Orders'] = roundCents((byChain['Reserved for Open Orders'] || 0) + perpsReserved);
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
        (() => {
          const resolvedC = (!h.contract || String(h.contract).startsWith('ensemble:') || String(h.contract).startsWith('demo:')) ? contractFor(c.id, h.chain) : h.contract;
          const canCopy = /^0x[0-9a-fA-F]{40}$/.test(resolvedC) || (resolvedC && !resolvedC.startsWith('demo:') && !resolvedC.startsWith('native:') && !resolvedC.startsWith('ensemble:'));
          return '<td><span class="p38-chip">' + esc(chainKey(h.chain || c.chain)) + '</span><div style="font-size:11px;color:#6b6679;margin-top:2px;display:flex;align-items:center;gap:4px;"><span title="' + esc(resolvedC) + '">' + esc(shortAddr(resolvedC)) + '</span>' + (canCopy ? '<button type="button" class="p29-btn p29-btn--sm" style="padding:1px 6px;font-size:10px;line-height:1.2;" data-p383-copy="' + esc(resolvedC) + '" aria-label="Copy contract ' + esc(resolvedC) + '">Copy</button>' : '') + '</div></td>';
        })() +
        '<td>' + formatPrice(c.price) + '</td>' +
        '<td>' + (qty >= 100 ? Math.round(qty).toLocaleString() : qty.toFixed(qty >= 1 ? 3 : 5)) + ' ' + esc(c.sym) + '</td>' +
        '<td><strong>$' + usd.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</strong></td>' +
        '<td>' + weight.toFixed(1) + '%</td>' +
        '<td>' + fmtChg(resolveCoinPeriodMove(c, 'd')) + '</td>' +
        '<td>' + fmtChg(resolveCoinPeriodMove(c, 'w')) + '</td>' +
        '<td>' + fmtChg(resolveCoinPeriodMove(c, 'm')) + '</td>' +
        '<td style="white-space:nowrap;">' +
          (!FUNDING_IDS.has(c.id) ? '<button type="button" class="p38-act-btn p38-act-btn--buy" data-p29-add="' + esc(c.id) + '" data-p29-chain="' + esc(chainKey(h.chain || c.chain)) + '" data-p29-usd="25">Buy $25</button> ' +
          '<button type="button" class="p38-act-btn p38-act-btn--sell" data-p33-sell="' + esc(c.id) + '" data-p33-chain="' + esc(chainKey(h.chain || c.chain)) + '" data-p33-usd="' + sellAmt.toFixed(2) + '">Sell $' + (Number.isInteger(sellAmt) ? String(sellAmt) : sellAmt.toFixed(2)) + '</button>' : '<span style="color:#6b6679;font-size:12px;">Funding</span>') +
        '</td>' +
      '</tr>';
    }).join('');

    const orders = (st.orders || []).filter((o) => o.persona === p.id);
    const ordersHtml = orders.length ? orders.slice(0, 10).map((o) =>
      '<tr>' +
        '<td><strong>' + esc(o.id || 'W-1053') + '</strong></td>' +
        '<td>' + (o.items || []).map((i) => (i.label ? esc(i.label) : ((i.side === 'sell') ? 'SELL ' : 'BUY ') + esc(i.sym || i.id)) + ' $' + Number(i.usd || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })).join(', ') + '</td>' +
        '<td>$' + Number(o.buyLeaves || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</td>' +
        '<td style="color:#6f4bd7;font-weight:700;">+' + Number(o.lolGain || 0).toFixed(2).replace(/\.00$/, '') + ' LOL</td>' +
        '<td>$' + Number(o.beforeTotal || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' → $' + Number(o.afterTotal || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</td>' +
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
          '<div class="p38-kpi"><small>Available cash</small><strong data-p38-port-cash>$' + cash.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</strong>' + (perpsReserved > 0.004 ? '<div data-p3816-perps-reserved style="font-size:11px;color:#6b6679;margin-top:3px;">$' + perpsReserved.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' reserved for open order' + (perpsOrders.length === 1 ? '' : 's') + '</div>' : '') + '</div>' +
          '<div class="p38-kpi"><small>Invested positions</small><strong data-p38-port-invested>$' + invested.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</strong>' + (perpsMargin > 0.004 ? '<div data-p3815-perps-margin style="font-size:11px;color:#6b6679;margin-top:3px;">Incl. $' + perpsMargin.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' Perps margin</div>' : '') + '</div>' +
          '<div class="p38-kpi"><small>Historical 24H / 7D / 30D</small><strong data-p389-port-chg style="font-size:15px;">' + fmtChg(ch24) + ' · ' + fmtChg(ch7) + ' · ' + fmtChg(ch30) + '</strong>' + (partialNotes.length ? '<div data-p389-coverage-note style="font-size:11px;color:#6b6679;margin-top:3px;">Partial history (' + esc(partialNotes.join(', ')) + ' of holdings)</div>' : '') + '</div>' +
          '<div class="p38-kpi"><small>LOL earned (this wallet)</small><strong data-p38-port-lol style="color:#6f4bd7;">' + lol.toFixed(2).replace(/\.00$/, '') + ' LOL</strong></div>' +
        '</div>' +
        '<div class="p38-alloc-bar">' +
          chainEntries.map(([ch, val], idx) => '<div title="' + esc(ch) + ': $' + val.toFixed(2) + '" style="width:' + (exactTotal > 0 ? ((val / exactTotal) * 100).toFixed(2) : 0) + '%;background:' + palette[idx % palette.length] + ';"></div>').join('') +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font-size:12px;color:#4a4558;">' +
          chainEntries.map(([ch, val], idx) => '<span><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:' + palette[idx % palette.length] + ';margin-right:4px;"></span><strong>' + esc(ch) + '</strong> $' + val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' (' + (exactTotal > 0 ? ((val / exactTotal) * 100).toFixed(1) : '0.0') + '%)</span>').join('') +
        '</div>' +
      '</div>' +
      '<div class="p38-table-wrap p383-holdings">' +
        '<div style="padding:14px 16px;border-bottom:1px solid #ebe5da;display:flex;justify-content:space-between;align-items:center;">' +
          '<h2 style="margin:0;font-size:16px;font-weight:800;">Holdings (' + (holdings.length + perpsPositions.length) + ')</h2>' +
          '<span style="font-size:12px;color:#6b6679;">Sum of holdings + cash = <strong>$' + exactTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</strong></span>' +
        '</div>' +
        '<table><thead><tr><th>Asset</th><th>Chain &amp; Contract</th><th>Price</th><th>Quantity</th><th>Value</th><th>Weight</th><th>24H</th><th>7D</th><th>30D</th><th>Actions</th></tr></thead><tbody>' +
          ((rowsHtml || '') + (perpsPositions.map((pos) => {
            const rawMargin = Number(pos.margin) || 0;
            const markPx = perpsState && perpsState.book && perpsState.book.marks && Number(perpsState.book.marks[pos.market]);
            const entryPx = Number(pos.entry) || 0;
            const units = Number(pos.units) || 0;
            const sideDir = pos.side === -1 ? -1 : 1;
            const posPnl = (Number.isFinite(markPx) && markPx > 0 && entryPx > 0 && units > 0)
              ? (markPx - entryPx) * units * sideDir
              : (perpsPositions.length === 1 ? (Number(perpsState && perpsState.openPnl) || 0) : 0);
            const pm = roundCents(Math.max(0, rawMargin + posPnl));
            const wt = exactTotal > 0 ? (pm / exactTotal) * 100 : 0;
            const sideTxt = pos.side === -1 ? 'Short' : 'Long';
            const levTxt = (pos.lev || 1) + '×';
            const deskHref = '../home/' + vf + '#/perps/' + encodeURIComponent(pos.market);
            return '<tr data-p3815-perps-pos="' + esc(pos.market) + '">' +
              '<td><a href="' + deskHref + '" style="display:flex;align-items:center;gap:8px;text-decoration:none;color:inherit;font-weight:700;"><span>' + esc(pos.market) + ' Perp <span class="p38-chip" style="background:#ede9fe;color:#5b21b6;">' + sideTxt + ' ' + levTxt + '</span></span></a></td>' +
              '<td><span class="p38-chip">Perps Margin</span></td>' +
              '<td>' + portfolioPerpPrice(pos.entry) + '</td>' +
              '<td>' + Number(pos.units || 0).toFixed(4) + ' ' + esc(pos.market) + '</td>' +
              '<td><strong>$' + pm.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</strong></td>' +
              '<td>' + wt.toFixed(1) + '%</td>' +
              '<td>—</td><td>—</td><td>—</td>' +
              '<td><a class="p29-btn p29-btn--sm" href="' + deskHref + '">Manage →</a></td>' +
            '</tr>';
          }).join('')) || (perpsOrders.length > 0 ? '<tr><td colspan="10" style="color:#6b6679;">No filled holdings yet — $' + perpsReserved.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' reserved in open Perps order' + (perpsOrders.length === 1 ? '' : 's') + ' below.</td></tr>' : '<tr><td colspan="10" style="color:#6b6679;">No holdings yet — browse the shop to add coins.</td></tr>')) +
        '</tbody></table>' +
        (perpsOrders.length > 0 ? (
          '<div data-p3816-open-orders style="border-top:1px solid #ebe5da;">' +
            '<div style="padding:12px 16px;border-bottom:1px solid #ebe5da;display:flex;justify-content:space-between;align-items:center;">' +
              '<h3 style="margin:0;font-size:14px;font-weight:800;">Open Perps Orders (' + perpsOrders.length + ')</h3>' +
              '<span style="font-size:12px;color:#6b6679;">Reserved cash: <strong>$' + perpsReserved.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</strong> · Posted margin: $' + perpsMargin.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</span>' +
            '</div>' +
            '<table><thead><tr><th>Market</th><th>Type</th><th>Limit Price</th><th>Reserved Cash</th><th>Actions</th></tr></thead><tbody>' +
              perpsOrders.map((ord) => {
                const sideTxt = ord.side === -1 ? 'Short' : 'Long';
                const levTxt = (ord.lev || 1) + '×';
                const bdg = roundCents(Number(ord.budget) || 0);
                const deskHref = '../home/' + vf + '#/perps/' + encodeURIComponent(ord.market) + '?tab=orders';
                return '<tr data-p3816-perps-order="' + esc(ord.market) + '">' +
                  '<td><a href="' + deskHref + '" style="font-weight:700;text-decoration:none;color:inherit;">' + esc(ord.market) + ' Perp <span class="p38-chip" style="background:#fef3c7;color:#92400e;">Limit ' + sideTxt + ' ' + levTxt + '</span></a></td>' +
                  '<td>Unfilled limit (reserved)</td>' +
                  '<td>' + portfolioPerpPrice(ord.limit) + '</td>' +
                  '<td><strong>$' + bdg.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</strong></td>' +
                  '<td><a class="p29-btn p29-btn--sm" href="' + deskHref + '">Manage →</a></td>' +
                '</tr>';
              }).join('') +
            '</tbody></table>' +
          '</div>'
        ) : '') +
        (p.id !== 'guest' && holdings.length === 0 && perpsPositions.length === 0 && perpsOrders.length === 0 && perpsReserved <= 0.004 ? emptyStarterHtml(p, vf) : '') +
        '<table style="display:none"><tbody>' +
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
    'real assets': 'rwa', 'real-world assets': 'rwa', 'real world assets': 'rwa',
    'infra': 'infrastructure', 'robinhood': 'robinhood', 'robinhood chain': 'robinhood',
    'stocks': 'stocks', 'tokenized stocks': 'stocks', 'gaming and nft': 'gaming',
    'layer 2': 'layer-2',
    'blue chips': 'blue-chips', 'memes': 'memes', 'defi': 'defi', 'ai': 'ai', 'ai agents': 'ai-agents',
    'layer 1': 'layer-1', 'solana': 'solana', 'base': 'base', 'ethereum': 'ethereum',
    'bnb': 'bnb', 'bnb chain': 'bnb', 'hyperevm': 'hyperevm', 'gaming': 'gaming', 'rwa': 'rwa',
    'stablecoins': 'stablecoins', 'dex': 'dex', 'lending': 'lending', 'perp dexs': 'perp-dexs',
    'depin': 'depin', 'stocks': 'stocks', 'infrastructure': 'infrastructure', 'solana memes': 'solana-memes',
    'all coins': 'all', 'perp tokens': 'perp-tokens'
  };

  // Pass 38.3 (Claude P0-7): category membership from the shop's original category data.
  const P383_CATEGORY_IDS = {"rwa":["figure-heloc","chainlink","tether-gold","ondo-finance","stellar","injective-protocol","algorand","pax-gold","dia-data","quant-network","usa","openeden","saturn","ravencoin","xdce-crowd-sale","zebec-network","ylds","plume","onyc","re","centrifuge-2","origintrail","collect-on-fanable","ondo-high-growth-powered-by-blackrock","ondo-big-5-core-allocation-portfolio","syrup","kernel-2","ondo-us-dollar-yield","reserve-rights-token","mantra","redstone-oracles","dusk-network","hashnote-usyc","spiko-amundi-overnight-swap-fund-eur","blackrock-usd-institutional-digital-liquidity-fund","superstate-short-duration-us-government-securities-fund-ustb","janus-henderson-anemoy-aaa-clo-fund","eutbl","hash-2","kinesis-gold","ousg","safo","tradable-na-rent-financing-platform-sstn","spiko-us-t-bills-money-market-fund","nest-blackopal-liquidstone-ii-vault","tradable-apac-diversified-finance-provider-sstn","kinesis-silver","tradable-latam-fintech-sstn","collector-crypt","tradable-latam-middle-market-lender-sstl","theo-short-duration-us-treasury-fund","tradable-singapore-fintech-ssl-2","alpha-bulgaria-warrants","securitize-tokenized-aaa-clo-fund","tradable-na-third-party-online-merchant-sstn","tradable-singapore-fintech-ssl","tradable-eu-latam-pos-financing-sstl","spiko-amundi-overnight-swap-fund-gbp","tradable-north-america-pos-lender-sstn","na-post-settlement-legal-financing-receivables","apollo-diversified-credit-securitize-fund","goldfish-gold","ondo-u-s-dollar-token","pleasing-gold","matrixdock-gold","vaneck-treasury-fund","tradable-na-legal-receivables-ssl","na-capital-as-a-service-sstn","midas-mtbill","anemoy-tokenized-apollo-diversified-credit-fund","blackrock-daily-reinvestment-stablecoin-reserve-vehicle","reental","sygnum-fiusd-liquidity-fund","latam-residential-sstl","tradable-latam-bnpl-sstn","emerald-security-token","fidelity-usd-digital-liquidity-fund-acc","ondo-magnificent-7-and-crypto-portfolio","ustbl-tokenized-u-s-treasury-bill"],"infrastructure":["starknet","litecoin","chainlink","arbitrum","bittensor","thorchain","dia-data","quant-network","towns","genlayer","filecoin","polygon-ecosystem-token","optimism","bittorrent","dgrid-ai","wink","render-token","internet-computer","initia","okb","mantle","lido-dao","grass","pha","qavvi","blockstack","eigenlayer","nillion","zora","pyth-network","opengradient","katana-network-token","api3","coti","block-street","zebec-network","zksync","beldex","linea","tellor","nervos-network","impossible-cloud-network-token","band-protocol","soon-2","zelcash","adi-token","aioz-network","bsquared-network","apro","immutable-x","derive","zkpass","iota","mind-network","jasmycoin","arweave","cyberconnect","stable-2","brevis","aethir","origintrail","zeus-network","radicle","zero-gravity","the-graph","citrea","enso","megaeth","ethgas-2","io","xyo-network","yei-finance","celo","celium","livepeer","orochi-network","succinct","ankr","deep","tea-protocol","taiko","iotex","kiichain","uma","sapien-2","altlayer","manta-network","redstone-oracles","saga-2","geodnet","unibase","theta-token","akash-network","stp-network","golem","doublezero","prometeus","seeker","railgun","yellow","espresso","gas","walrus-2","holotoken","venom","manadia","safe","peaq-2","theta-fuel","acurast","merlin-chain","helium","aztec","xpin-network","hermez-network-token","aleo","astar"],"layer-1":["bitcoin","ethereum","solana","zcash","ripple","hyperliquid","binancecoin","near","cardano","tron","sui","litecoin","avalanche-2","bittensor","stellar","thorchain","injective-protocol","bitcoin-cash","algorand","monero","hedera-hashgraph","filecoin","plasma","chiliz","monad","the-open-network","internet-computer","initia","sei-network","celestia","aptos","gala","ethereum-classic","sonic-3","kaspa","story-2","midnight-3","canton-network","ecash","pearl-2","kite-2","xdce-crowd-sale","beldex","zignaly","elrond-erd-2","particle-network","plume","nervos-network","aioz-network","crypto-com-chain","vechain","chain-2","mina-protocol","iota","ultima","arweave","somnia","stable-2","pharos-network","vaulta","g-token","zero-gravity","tezos","berachain-bera","digibyte","ark","zetachain","gno-land","kaia","flare-networks","ritual","mantra","saga-2","harmony","dusk-network","memecore","pi-network","hash-2","ozone-chain","gnosis","decred","theta-token","wemix-token","cross-2","dydx-chain","peaq-2","aria-chain","vethor-token","qubic-network","abey","zano","apex-4","splendor","aleo","astar"],"layer-2":["starknet","arbitrum","towns","genlayer","polygon-ecosystem-token","optimism","okb","mantle","pha","blockstack","zora","katana-network-token","coti","zksync","linea","nervos-network","soon-2","adi-token","bsquared-network","immutable-x","derive","mind-network","cyberconnect","citrea","megaeth","celo","taiko","kiichain","altlayer","manta-network","prometeus","merlin-chain","aztec","hermez-network-token","astar"],"stocks":["direxion-daily-semiconductor-bull-3x-shares-etf-rstock","semicon-bull-3x-etf-bstocks-tokenized-stock","nvidia-bstocks","nvidia-rstock-2","nvidia-coinbase-tokenized-stock","direxion-semiconductor-bear-3x-etf-bstocks-tokenized-stock","anthropic-bstocks-tokenized-stock","sandisk-bstocks-tokenized-stock","anthropic-pbc-coinbase-tokenized-stock","nvidia-robinhood-tokenized-stock","invesco-qqq-rstock","sandisk-coinbase-tokenized-stock","apple-reality-protocol","meta-coinbase-tokenized-stock","strategy-tokenized-bstocks","direxion-daily-semiconductor-bear-3x-shares-etf-rstock","proshares-ultrapro-qqq-bstocks-tokenized-stock","cea-industries-bstocks-tokenized-stock","spdr-s-p-500-etf-trust-robinhood-tokenized-stock","spacex-bstocks-tokenized-stock","microstrategy-coinbase-tokenized-stock","anthropic-pbc-robinhood-token","spacex-robinhood-tokenized-stock","spacex-coinbase-tokenized-stock","amazon-coinbase-tokenized-stock","micron-technology-bstock","alphabet-coinbase-tokenized-stock","alphabet-bstocks-tokenized-stock","circle-internet-group-bstock","nvidia-xstock","south-korea-bull-3x-etf-bstocks-tokenized-stock","alphabet-class-a-ondo-tokenized-stock","t-rex-2x-long-mstr-daily-target-etf-rstock","sandisk-rstock","coinbase-xstock","micron-technology-inc-coinbase-tokenized-stock","advanced-micro-devices-inc-coinbase-tokenized-stock","invesco-qqq-trust-bstocks-tokenized-stock","spacex-backpack-securities","roundhill-t-rex-2x-long-dram-daily-target-etf-rstock","tesla-coinbase-tokenized-stocks","ishares-china-large-cap-etf-ondo-tokenized","oracle-corporation-coinbase-tokenized-stock","spacex-xstocks","graniteshares-2x-short-nvda-daily-etf-rstock","apple-xstock","proshares-ultrapro-short-qqq-etf-rstock","circle-xstock","robinhood-markets-inc-coinbase-tokenized-stock","take-two-interactive-software-inc-coinbase-tokenized-stock","anthropic-xstock","nebius-bstocks-tokenized-stock","micron-technology-backpack-securities","intel-tokenized-bstocks","spacex-reality-protocol","apple-coinbase-tokenized-stock","sp500-xstock","proshares-ultrapro-qqq-etf-rstock","microstrategy-rstock","amazon-xstock","sk-hynix-rstock","robinhood-xstock","tesla-bstocks-tokenized-stock","nvidia-ondo-tokenized-stock","spdr-s-p-500-etf-ondo-tokenized-etf","alphabet-class-a-robinhood-tokenized-stock","micron-technology-robinhood-tokenized-stock","strategy-pp-variable-xstock","microstrategy-xstock","nasdaq-xstock","alphabet-xstock","ishares-core-s-p-500-etf-ondo-tokenized-etf","tesla-xstock","circle-internet-group-ondo-tokenized-stock","invesco-qqq-etf-ondo-tokenized-etf","strategy-stretch-preferred-ondo-tokenized"],"gaming":["fetch-ai","chiliz","memecoin-2","render-token","power-protocol","the-sandbox","gala","gmt-token","my-neighbor-alice","floki","zora","big-time","axie-infinity","apecoin","superrare","apenft","catizen","decentraland","blur","ethereum-name-service","notcoin","immutable-x","tensor","cyberconnect","beam-2","four","collect-on-fanable","doodles","stepn","xyo-network","pixels","portal-2","moonbirds","hunt-token","yield-guild-games","aria-ai","smooth-love-potion","non-playable-coin","superfarm","alien-worlds","mocaverse","geodnet","rollbit-coin","axycoin","wemix-token","cross-2","pentagon-chain","baby-doge-coin","ecomi","project-galaxy"],"depin":["bittensor","filecoin","bittorrent","render-token","grass","pha","zebec-network","beldex","impossible-cloud-network-token","zelcash","aioz-network","iota","jasmycoin","arweave","aethir","origintrail","radicle","the-graph","io","xyo-network","celium","livepeer","ankr","iotex","geodnet","theta-token","akash-network","golem","holotoken","peaq-2","theta-fuel","acurast","helium","xpin-network"]};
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
          'infrastructure': 'Infrastructure', 'robinhood': 'Robinhood Chain', 'solana-memes': 'Solana Memes'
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
          if (catSlug === 'robinhood') return [c.chain, ...(Array.isArray(c.chains) ? c.chains : [])].some((x) => String(x || '').toLowerCase().startsWith('robinhood'));
          if (catSlug === 'stocks') return c.aisle === 'tokenized_stock';
          if (P383_CATEGORY_IDS[catSlug]) return P383_CATEGORY_IDS[catSlug].includes(c.id);
          return true;
        };
        let list = allCoins.filter(matchCoin).sort((a, b) => (Number(b.vol24hUsd) || 0) - (Number(a.vol24hUsd) || 0));
        if (catSlug === 'stocks') {
          // Tokenized stocks are currently view-only. Show the actual stocks without enabling purchases.
          list = Object.values(COINS).filter((c) => c && !c.isPerp && c.aisle === 'tokenized_stock')
            .sort((a, b) => (Number(isCoinTradable(b)) - Number(isCoinTradable(a))) || ((Number(b.vol24hUsd) || 0) - (Number(a.vol24hUsd) || 0))).slice(0, 24);
        } else if (!list.length && !P383_CATEGORY_IDS[catSlug] && catSlug !== 'robinhood') list = allCoins.slice(0, 12);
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
              '<p style="margin:3px 0 0;font-size:13px;color:#6b6679;">' + (catSlug === 'stocks' && list.every((c) => !isCoinTradable(c)) ? 'View only · These tokenized stocks are not available to buy' : isMemeCat ? '1% shop fee · 100 LOL per $100 · Sell-tested meme coins' : '0.25% shop fee · 25 LOL per $100 · Sell-tested coins') + '</p></div>' +
              '<a class="p29-btn p29-btn--sm" href="../home/' + vf + '">← Back to Home</a>' +
            '</div>' +
            '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px;">' +
              list.map((c) => {
                const mv = Number(c.move24h) || 0;
                return '<div data-p383-category-coin="' + esc(c.id) + '" style="border:1px solid #ebe5da;border-radius:12px;padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
                  '<a href="../coin/' + vf + '?coin=' + encodeURIComponent(c.id) + '" style="display:flex;align-items:center;gap:8px;text-decoration:none;color:inherit;min-width:0;">' +
                    '<img src="' + rootPrefix() + 'logos/' + esc(c.logo || 'bitcoin.webp') + '" width="28" height="28" style="border-radius:50%;" alt="">' +
                    '<div style="min-width:0;"><strong style="display:block;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(c.name) + '</strong>' +
                    '<small style="color:#6b6679;">' + esc(c.sym) + ' · ' + formatPrice(c.price) + ' · <span style="color:' + (mv >= 0 ? '#0d7a5f' : '#b91c1c') + ';">' + (mv >= 0 ? '+' : '−') + Math.abs(mv).toFixed(1) + '%</span></small></div>' +
                  '</a>' +
                  (isCoinTradable(c) ? '<button type="button" class="p29-btn p29-btn--primary p29-btn--sm" data-p29-add="' + esc(c.id) + '" data-p29-usd="25">+$25</button>' : '<span class="p383-view-only" style="font-size:12px;color:#5a5762;white-space:nowrap;">View only</span>') +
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
        });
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
      // Pass 38.2: only the buy box's own amount field drives the buy box button (never the hedge simulator inputs).
      const inp = document.querySelector('.w-buy input[data-in="pt.type"]') || document.querySelector('input[data-in="pt.type"]');
      const syncPtBtn = () => {
        document.body.dataset.p383PtSide = side;
        if (typeof p384SyncPtQuote === 'function') {
          p384SyncPtQuote(amt, side);
          return;
        }
        const st = loadState();
        const coin = resolveCoin(defaultId);
        const effAmt = side === 'buy' ? enforceVaultCap(coin, amt, st.personaId, st).usd : amt;
        document.body.dataset.p383PtAmt = String(effAmt);
        const econ = calcItemEconomics({ id: defaultId, usd: effAmt, isPerp: true, side, chain: 'HyperEVM' });
        const fmtAmt = (v) => v.toLocaleString('en-US', Math.abs(v - Math.round(v)) >= 0.005 ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : { maximumFractionDigits: 0 });
        const ctaText = side === 'sell'
          ? ('Sell $' + fmtAmt(effAmt) + ' ' + defaultSym + ' · +$' + econ.sellArrives.toFixed(2) + ' net')
          : ('Add $' + fmtAmt(effAmt) + ' to the cart · You pay $' + econ.buyLeaves.toFixed(2));
        document.querySelectorAll('.w-buy button[data-act="addUsd"]').forEach((b) => {
          b.dataset.p33Side = side;
          b.dataset.a = defaultId + ':' + effAmt;
          const span = b.querySelector('span');
          if (span) span.textContent = ctaText; else b.textContent = ctaText;
        });
        if (buyBtn) {
          buyBtn.dataset.a = defaultId + ':' + effAmt;
          buyBtn.dataset.p33Side = side;
          buyBtn.textContent = ctaText;
        }
        const sellDirect = document.querySelector('[data-p38-pt-sell]');
        if (sellDirect) {
          sellDirect.dataset.p33Usd = String(effAmt);
          sellDirect.textContent = 'Sell $' + fmtAmt(effAmt) + ' ' + defaultSym + ' (0.25% shop + 0.30% Ensemble · 1× LOL)';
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
          const raw = String(inp.value || '').trim();
          const v = Number(raw);
          if (raw === '' || !Number.isFinite(v) || v <= 0) {
            amt = 0;
            if (typeof p384SyncPtQuote === 'function') p384SyncPtQuote(raw, side);
            else syncPtBtn();
          } else {
            amt = roundCents(v);
            syncPtBtn();
          }
        });
      }
      document.addEventListener('click', (ev) => {
        const preset = ev.target && ev.target.closest && ev.target.closest('button[data-act="pt.amt"], button[data-act="pt.usd"], button[data-amt]');
        if (!preset) return;
        if (preset.closest('.sim14, .p38-sim, #p38-hedge-sim')) return;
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

  }

  const _origSyncAll = syncAll;
  syncAll = function() {
    _origSyncAll();
    syncPortfolioAndSubpages();
  };
  window.removeEventListener('wl:state', _origSyncAll);
  window.addEventListener('wl:state', syncAll);


  // Pass 38.2: Your coins header search goes to the Search page, and stray iVOL back-link is removed.
  function initPass3820() {
    const path = location.pathname;
    const vf = viewFile();

    // P0.1: Clear stand-in desk wallet whenever leaving #/perps on Home
    if (path.includes('/home/')) {
      const clearStandInIfOffPerps = () => {
        const h = location.hash || '';
        if (!/^#\/perps(\b|\/)/i.test(h)) {
          if (window.W && window.W.S && window.W.S.wallet && (window.W.S.wallet.__p3815StandIn || window.W.S.wallet.__p3815Key)) {
            if (typeof window.__wlSyncCanonicalToHomeWallet === 'function') window.__wlSyncCanonicalToHomeWallet();
            else window.W.S.wallet = null;
            try { window.W.draw && window.W.draw(true); } catch (_) {}
          }
        }
      };
      window.addEventListener('hashchange', clearStandInIfOffPerps);
      setTimeout(clearStandInIfOffPerps, 120);

      // P1.9 / Pass 38.22 (ChatGPT P2-1): fill ?list=... once core.js mounts, and stop immediately on basket render or user edit/Escape
      const listQ = new URLSearchParams(location.search).get('list');
      if (listQ) {
        let applied = false;
        let userTouched = false;
        let retryTimer = null;
        const cancelFill = () => {
          userTouched = true;
          applied = true;
          if (retryTimer) { clearTimeout(retryTimer); retryTimer = null; }
        };
        const onUserEdit = (ev) => {
          const tgt = ev.target;
          if (!tgt) return;
          if (ev.type === 'keydown' && ev.key === 'Escape') { cancelFill(); return; }
          if (tgt.id === 'find' || (tgt.matches && tgt.matches('input[type="search"]'))) {
            if (ev.isTrusted || (tgt.value !== listQ && applied)) cancelFill();
          }
        };
        document.addEventListener('input', onUserEdit, true);
        document.addEventListener('keydown', onUserEdit, true);
        const tryFillList = (tries) => {
          if (applied || userTouched) return;
          const coreReady = document.documentElement.dataset.ready === '1';
          const inp = document.getElementById('find') || document.querySelector('input[type="search"]');
          if (coreReady && inp) {
            if (inp.value && inp.value !== listQ) { cancelFill(); return; }
            inp.focus();
            inp.value = listQ;
            inp.dispatchEvent(new Event('input', { bubbles: true }));
            inp.dispatchEvent(new Event('change', { bubbles: true }));
            const hasBasket = !!(document.querySelector('[data-act="find.list"], .w-find__bill, .w-list, [data-act="list.add"], [data-act="addList"]') || /Add all \d+|Add 1 coin|Add \d+ to cart/i.test(document.body.innerText || ''));
            if (hasBasket || tries <= 1) { applied = true; return; }
          }
          if (tries > 0 && !userTouched && !applied) retryTimer = setTimeout(() => tryFillList(tries - 1), 150);
        };
        retryTimer = setTimeout(() => tryFillList(45), 150);
      }
    }

    // P1.10: Point Perps nav links, Cart -> Perps -> Open orders, and Market Grid tiles to Home's canonical Perps desk
    document.querySelectorAll('a[href]').forEach((a) => {
      const href = a.getAttribute('href') || '';
      if (/\bpositions\/(?:desktop|phone)\.html/i.test(href) || /Your positions/i.test((a.textContent || '').trim())) {
        a.setAttribute('href', '../home/' + vf + '#/portfolio');
      } else if (/^\.\.\/(?:perps|market-grid|markets)\/(?:desktop|phone)\.html$/i.test(href) || /\.\.\/\.\.\/pages\/(?:perps|market-grid|markets)\/(?:desktop|phone)\.html$/i.test(href)) {
        a.setAttribute('href', '../home/' + vf + '#/perps');
      } else {
        const mSym = href.match(/\/(?:perps)-([a-z0-9]+)\/(?:desktop|phone)\.html/i);
        if (mSym) {
          a.setAttribute('href', '../home/' + vf + '#/perps/' + mSym[1].toUpperCase());
        }
      }
    });

    // P1.7: Wire Perp Tokens filters on /perp-tokens/ so zero buttons open design-review modal
    if (path.includes('/perp-tokens/')) {
      const tiles = Array.from(document.querySelectorAll('.s-token, [data-coin^="pt-"]'));
      document.querySelectorAll('button').forEach((btn) => {
        const txt = (btn.textContent || '').trim();
        if (['All', 'Long', 'Short', 'BTC', 'Multi-asset', 'HYPE'].includes(txt)) {
          btn.setAttribute('data-p3820-pt-filter', txt.toLowerCase());
          btn.addEventListener('click', (ev) => {
            ev.preventDefault();
            ev.stopPropagation();
            const f = txt.toLowerCase();
            document.querySelectorAll('[data-p3820-pt-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
            tiles.forEach((tile) => {
              const t = (tile.textContent || '').toLowerCase();
              const show = f === 'all'
                || (f === 'long' && /long/.test(t))
                || (f === 'short' && /short/.test(t))
                || (f === 'btc' && /btc/.test(t) && !/\+/.test(t))
                || (f === 'multi-asset' && /\+/.test(t))
                || (f === 'hype' && /hype/.test(t));
              tile.style.display = show ? '' : 'none';
            });
          }, true);
        }
      });
    }

    // P1.7 / Pass 38.22 (ChatGPT P1-3, P1-4, P1-5, P1-6): Recorded Holders/Whales signals, strict on-shelf filtering, Market cap default, and separated chart-span controls
    if (path.includes('/all-coins/')) {
      const grid = document.querySelector('.w-grid, .s-grid');
      if (grid) {
        const initialCardMap = new Map();
        Array.from(grid.querySelectorAll('[data-coin]')).forEach((el) => {
          const cid = el.getAttribute('data-coin');
          if (cid) initialCardMap.set(cid, el);
        });
        const isOnShelf = (c) => !!(c && !c.isPerp && !c.stock && c.id !== 'test-3' && c.on === 1 && isCoinTradable(c));
        const allSpotCoins = Object.values(COINS).filter((c) => c && !c.isPerp && c.id !== 'test-3');
        const onShelfCoins = allSpotCoins.filter(isOnShelf);
        const everyCheckbox = document.querySelector('input[type="checkbox"][data-on="br.every"]');
        const moreBtn = document.querySelector('button[data-act="br.more"]');
        const sortBtns = Array.from(document.querySelectorAll('button[data-act="br.by"]'));
        const spanBtns = Array.from(document.querySelectorAll('button[data-act="br.span"]'));

        const pressedSortBtn = sortBtns.find((b) => b.getAttribute('aria-pressed') === 'true');
        let activeSortKey = (pressedSortBtn && pressedSortBtn.getAttribute('data-a')) || 'all:mcap';
        let activeSpanKey = (spanBtns.find((b) => b.getAttribute('aria-pressed') === 'true')?.getAttribute('data-a')) || 'all:w';
        let shownLimit = Math.max(24, initialCardMap.size);

        const getActivePool = () => (everyCheckbox && everyCheckbox.checked) ? allSpotCoins : onShelfCoins;

        const metricVal = (sortKey, c) => {
          const k = String(sortKey || 'all:mcap').replace(/^[^:]+:/, '').toLowerCase();
          if (k === 'px' || k === 'price') return Number.isFinite(Number(c.price)) ? Number(c.price) : null;
          if (k === 'd1') return Number.isFinite(Number(c.move24h)) ? Number(c.move24h) : null;
          if (k === 'd7') return Number.isFinite(Number(c.move7d)) ? Number(c.move7d) : null;
          if (k === 'd30') return Number.isFinite(Number(c.move30d)) ? Number(c.move30d) : null;
          if (k === 'dex') return Number.isFinite(Number(c.dexVolUsd)) ? Number(c.dexVolUsd) : (Number.isFinite(Number(c.vol24hUsd)) ? Number(c.vol24hUsd) : null);
          if (k === 'pool') return Number.isFinite(Number(c.poolUsd)) ? Number(c.poolUsd) : null;
          if (k === 'holders') return (c.holders !== null && c.holders !== undefined && Number.isFinite(Number(c.holders))) ? Number(c.holders) : null;
          if (k === 'whale') return (c.whaleUsd !== null && c.whaleUsd !== undefined && Number.isFinite(Number(c.whaleUsd))) ? Number(c.whaleUsd) : null;
          return Number.isFinite(Number(c.mcapUsd)) ? Number(c.mcapUsd) : null;
        };

        const metricCompare = (sortKey, ca, cb) => {
          const va = metricVal(sortKey, ca);
          const vb = metricVal(sortKey, cb);
          if (va === null && vb === null) return (Number(cb.mcapUsd) || 0) - (Number(ca.mcapUsd) || 0);
          if (va === null) return 1;
          if (vb === null) return -1;
          if (vb !== va) return vb - va;
          return (Number(cb.mcapUsd) || 0) - (Number(ca.mcapUsd) || 0);
        };

        const buildDynamicCard = (c) => {
          const card = document.createElement('article');
          card.className = 'w-tile p-card';
          card.setAttribute('data-coin', c.id);
          card.style.cssText = 'padding:12px;border:1px solid #e6e0d4;border-radius:14px;background:#fff;display:flex;flex-direction:column;gap:6px;position:relative;';
          const excluded = !isOnShelf(c);
          const reason = c.why ? String(c.why) : (c.stock ? 'view only' : 'off shelf');
          const moveVal = activeSpanKey === 'all:m' ? c.move30d : (activeSpanKey === 'all:d' ? c.move24h : c.move7d);
          const mvNum = Number(moveVal) || 0;
          card.innerHTML =
            '<div class="p-id" style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding-right:48px;">' +
              '<a href="../coin/' + vf + '?coin=' + encodeURIComponent(c.id) + '" style="font-weight:800;text-decoration:none;color:inherit;">' + esc(c.sym) + ' · ' + esc(c.name) + '</a>' +
            '</div>' +
            (excluded
              ? '<div class="p-buy"><span class="p38-chip" style="background:#fef3c7;color:#92400e;font-size:11px;padding:2px 6px;border-radius:999px;">Off shelf: ' + esc(reason) + '</span></div>'
              : '<div class="p-buy"><button type="button" class="w-add p-plus" data-act="add" data-a="' + esc(c.id) + '" aria-label="Add $25 ' + esc(c.sym) + '">+</button></div>') +
            '<div class="p-quote" style="font-size:13px;color:#57534e;"><span class="p-price">' + formatPrice(c.price) + '</span> · <span class="p-move">' + (mvNum >= 0 ? '+' : '') + mvNum.toFixed(2) + '%</span></div>';
          return card;
        };

        const updateCountText = (shown, total) => {
          const countEl = document.querySelector('.w-row__count b, [data-field="all-coins.row.count.1"]');
          if (countEl) countEl.textContent = shown + ' of ' + total + ' coins';
          else {
            const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
            let node;
            while ((node = walker.nextNode())) {
              if (/^\s*\d+\s+of\s+\d+\s+coins\s*$/i.test(node.nodeValue || '')) {
                node.nodeValue = shown + ' of ' + total + ' coins';
                break;
              }
            }
          }
          if (moreBtn) {
            const rem = Math.max(0, total - shown);
            if (rem <= 0) {
              moreBtn.style.display = 'none';
            } else {
              moreBtn.style.display = '';
              const sp = moreBtn.querySelector('span');
              const txt = 'Show ' + Math.min(24, rem) + ' more';
              if (sp) sp.textContent = txt; else moreBtn.textContent = txt;
            }
          }
        };

        const renderSortedGrid = () => {
          const pool = getActivePool();
          const sorted = pool.slice().sort((a, b) => metricCompare(activeSortKey, a, b));
          const slice = sorted.slice(0, Math.min(shownLimit, sorted.length));
          grid.innerHTML = '';
          for (const c of slice) {
            const el = initialCardMap.get(c.id) || buildDynamicCard(c);
            initialCardMap.set(c.id, el);
            grid.appendChild(el);
          }
          updateCountText(slice.length, pool.length);
          return slice.length;
        };

        sortBtns.forEach((btn) => {
          btn.addEventListener('click', (ev) => {
            ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
            activeSortKey = btn.getAttribute('data-a') || 'all:mcap';
            renderSortedGrid();
            sortBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
          }, true);
        });

        spanBtns.forEach((btn) => {
          btn.addEventListener('click', (ev) => {
            ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
            activeSpanKey = btn.getAttribute('data-a') || 'all:w';
            spanBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
          }, true);
        });

        if (moreBtn) {
          moreBtn.addEventListener('click', (ev) => {
            ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation();
            const pool = getActivePool();
            shownLimit = Math.min(pool.length, shownLimit + 24);
            renderSortedGrid();
          }, true);
        }

        if (everyCheckbox) {
          everyCheckbox.addEventListener('change', (ev) => {
            ev.stopPropagation();
            renderSortedGrid();
          }, true);
        }
      }
    }

    // P2.16: Fix category page active nav highlight (do not highlight 'Blue chips' on every category)
    if (path.includes('/category/')) {
      const catSlug = (new URLSearchParams(location.search).get('cat') || 'blue-chips').toLowerCase();
      document.querySelectorAll('nav a[aria-current="page"], .w-nav a[aria-current="page"]').forEach((a) => {
        const href = (a.getAttribute('href') || '').toLowerCase();
        if (!href.includes('cat=' + catSlug)) a.removeAttribute('aria-current');
      });
      document.querySelectorAll('nav a[href*="cat="], .w-nav a[href*="cat="]').forEach((a) => {
        const href = (a.getAttribute('href') || '').toLowerCase();
        if (href.includes('cat=' + catSlug)) a.setAttribute('aria-current', 'page');
      });
    }

    // P1.9: Support multi-coin list queries like 'sol 100, eth, wif 25' on /search/ too
    if (path.includes('/search/')) {
      const q = (new URLSearchParams(location.search).get('q') || '').trim();
      if (q && (/,/.test(q) || /\b[a-z]{2,10}\s+\$?\d+/i.test(q))) {
        const parts = q.split(/[,;\n]+/).map((s) => s.trim()).filter(Boolean);
        const parsed = [];
        for (const part of parts) {
          const m = part.match(/^([a-z0-9_-]+)(?:\s+\$?(\d+(?:\.\d+)?))?$/i);
          if (!m) continue;
          const c = resolveCoin(m[1]);
          if (c && isCoinTradable(c)) parsed.push({ coin: c, usd: Math.max(10, Number(m[2]) || 25) });
        }
        if (parsed.length) {
          const main = document.querySelector('main');
          if (main) {
            const box = document.createElement('section');
            box.id = 'p3820-list-builder';
            box.style.cssText = 'max-width:960px;margin:12px auto 16px;padding:16px;background:#fff;border:1px solid #e6e0d4;border-radius:16px;';
            const totalUsd = parsed.reduce((s, x) => s + x.usd, 0);
            box.innerHTML =
              '<h2 style="margin:0 0 8px;font-size:18px;font-weight:800;">List order (' + parsed.length + ' coins · $' + totalUsd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ')</h2>' +
              '<ul style="margin:0 0 12px;padding-left:18px;">' + parsed.map((x) => '<li><strong>' + esc(x.coin.sym) + '</strong> (' + esc(x.coin.name) + ') — $' + x.usd.toLocaleString() + '</li>').join('') + '</ul>' +
              '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
                '<button type="button" class="p29-btn p29-btn--primary" id="p3820-add-list-btn">Add all ' + parsed.length + ' coins ($' + totalUsd.toLocaleString() + ')</button>' +
                '<a class="p29-btn" href="../home/' + vf + '?list=' + encodeURIComponent(q) + '#/search">Open in Home list builder</a>' +
              '</div>';
            main.insertBefore(box, main.firstChild);
            box.querySelector('#p3820-add-list-btn').addEventListener('click', () => {
              for (const x of parsed) addToCart(x.coin.id, x.usd, 'buy');
            });
          }
        }
      }
    }

    // P2.19: Toggle 'or nothing is bought' -> 'or nothing is sold' when Sell mode is active on static coin pages
    if (path.includes('/coin/') || path.includes('/solana/')) {
      document.addEventListener('click', (ev) => {
        const seg = ev.target && ev.target.closest && ev.target.closest('[data-p33-side]');
        if (!seg) return;
        const isSell = seg.getAttribute('data-p33-side') === 'sell';
        document.querySelectorAll('small').forEach((sm) => {
          const t = (sm.textContent || '').trim();
          if (t === 'or nothing is bought' && isSell) sm.textContent = 'or nothing is sold';
          else if (t === 'or nothing is sold' && !isSell) sm.textContent = 'or nothing is bought';
        });
      }, true);
    }
  }
  try { setTimeout(initPass3820, 60); } catch (_) {}

  function initPass382() {
    if (location.pathname.includes('/your-coins/')) {
      const form = document.querySelector('header.w-head form.w-search');
      if (form && !form.dataset.p382Search) {
        form.dataset.p382Search = '1';
        form.addEventListener('submit', (ev) => {
          ev.preventDefault();
          const q = (form.querySelector('input') || {}).value || '';
          location.href = '../search/' + viewFile() + (q.trim() ? ('?q=' + encodeURIComponent(q.trim())) : '');
        });
        const inp = form.querySelector('input');
        if (inp) inp.addEventListener('keydown', (ev) => {
          if (ev.key === 'Enter') {
            ev.preventDefault();
            const q = inp.value || '';
            location.href = '../search/' + viewFile() + (q.trim() ? ('?q=' + encodeURIComponent(q.trim())) : '');
          }
        });
      }
    }
    if (location.pathname.includes('/ivol/')) {
      document.querySelectorAll('a').forEach((a) => {
        if (/Back to iVOL details/i.test(a.textContent || '')) {
          a.hidden = true;
          a.setAttribute('aria-hidden', 'true');
          a.style.display = 'none';
        }
      });
    }
  }

  if (/\/pages\/solana\//.test(location.pathname)) {
    location.replace('../coin/' + viewFile() + '?coin=solana');
    return;
  }
  if (/\/pages\/all-coins\//.test(location.pathname)) {
    location.replace('../home/' + viewFile() + '#/all');
    return;
  }
  if (/\/pages\/lol\//.test(location.pathname)) {
    location.replace('../home/' + viewFile() + '#/lol');
    return;
  }
  if (/\/pages\/help\//.test(location.pathname)) {
    location.replace('../home/' + viewFile() + '#/how');
    return;
  }
  if (/\/pages\/perps\//.test(location.pathname)) {
    location.replace('../home/' + viewFile() + '#/perps');
    return;
  }
  if (/\/pages\/positions\//.test(location.pathname)) {
    location.replace('../your-coins/' + viewFile());
    return;
  }
  const oldDesk = /\/pages\/(?:perps-(\w+)|partial-stop|swing|market-grid|markets)\//.exec(location.pathname);
  if (oldDesk) {
    const oldSym = (oldDesk[1] || new URLSearchParams(location.search).get('market') || '').toUpperCase();
    location.replace('../home/' + viewFile() + '#/perps' + (oldSym ? '/' + oldSym : ''));
    return;
  }
  if (/\/pages\/limit\//.test(location.pathname)) {
    location.replace('../home/' + viewFile() + '#/perps/SOL');
    return;
  }
  const runPass38Boot = () => {
    loadRulesJson();
    initOneShopBridge();
    upgradeAllOldHeaders();
    syncPortfolioAndSubpages();
    initMenusAndSearch();
    initPass382();
    initPerpTokensPass38();
    syncHeader(loadState());
    p383Init();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', runPass38Boot);
  else runPass38Boot();
  };
  if (window.WL_CATALOG && window.WL_CATALOG.coins && Object.keys(window.WL_CATALOG.coins).length) {
    startShop();
    return;
  }
  const catalogUrl = src ? new URL('catalog-registry.js', src).href : new URL('../../assets/catalog-registry.js', location.href).href;
  const script = document.createElement('script');
  script.src = catalogUrl;
  script.dataset.p383Catalog = '1';
  script.onload = () => {
    if (window.WL_CATALOG) startShop();
    else console.error('world.lol catalog did not load');
  };
  script.onerror = () => console.error('world.lol catalog did not load');
  (document.head || document.documentElement).appendChild(script);
})();
