// world.lol real-time wallet-connect personalization engine, v1.0 (Dec 25, 2026)
// Zero dependencies. Runs in the browser or in Node as an ES module.
// Plain rules only: no network calls and no AI calls, so a wallet connect costs no AI credits.
//
//   import { profileWallet, buildPersonalizedStorefront } from "./personalization-engine.js";
//   const plan = buildPersonalizedStorefront(wallet, catalog, formula, { region: "open" });
//
// wallet   : one persona from demo-wallet-personas.json, or any object with the same fields.
// catalog  : catalog-snapshot.json ({ coins: [...], perpTokens: [...] }).
// formula  : storefront-formula.json (optional). Used for the VOL hedge minimum and the pack split.

export const ENGINE_VERSION = "1.0";

export const SUPPORTED_CHAINS = ["solana", "ethereum", "bnb", "hyperevm", "base", "robinhood"];
export const CHAIN_NAMES = { solana: "Solana", ethereum: "Ethereum", bnb: "BNB Chain", hyperevm: "HyperEVM", base: "Base", robinhood: "Robinhood", arbitrum: "Arbitrum" };

const STABLES = new Set(["USDC", "USDT", "USDE", "USDG", "DAI", "PYUSD", "USDS", "FDUSD", "RLUSD", "UUSD", "USD1"]);
const GROUP = { WBTC: "BTC", CBBTC: "BTC", BTC: "BTC", STETH: "ETH", WSTETH: "ETH", ETH: "ETH", WETH: "ETH", JITOSOL: "SOL", MSOL: "SOL", SOL: "SOL" };
const NATIVE = { solana: "SOL", ethereum: "ETH", base: "ETH", arbitrum: "ETH", bnb: "BNB", hyperevm: "HYPE", robinhood: "ETH" };
const PERP_SYMS = new Set(["VOL", "iVOL", "BULL", "iBULL", "BEAR", "iBEAR"]);

export const PERP_INFO = {
  VOL: { exposure: "6× short BTC", leverage: 6, direction: "short" },
  iVOL: { exposure: "6× long BTC", leverage: 6, direction: "long" },
  BULL: { exposure: "3× long BTC + HYPE", leverage: 3, direction: "long" },
  iBULL: { exposure: "3× short BTC + HYPE", leverage: 3, direction: "short" },
  BEAR: { exposure: "2× short BTC + ETH + SOL", leverage: 2, direction: "short" },
  iBEAR: { exposure: "2× long BTC + ETH + SOL", leverage: 2, direction: "long" },
};

const DEFAULTS = {
  volHedgeMinBtcUsd: 120,
  packSplit: [50, 25, 25],
  heldMinUsd: 1, // formula shelf2_popular_not_owned.connected_wallet.exclude_held_usd_gte
  sliceFromUsd: 1000,
  recommendCount: 10,
};

const groupOf = (sym) => GROUP[sym] || sym;
const isStableSym = (sym) => STABLES.has(sym);
const r2 = (x) => Math.round(x * 100) / 100;
const r1 = (x) => Math.round(x * 10) / 10;
const pct = (part, total) => (total > 0 ? (part / total) * 100 : 0);
const usd = (n) => "$" + Math.round(n).toLocaleString("en-US");
const chainName = (c) => CHAIN_NAMES[c] || c;

// ---------------------------------------------------------------------------
// Catalog helpers
// ---------------------------------------------------------------------------

function coinClass(c) {
  if (!c) return "other";
  if (c.aisle === "stable" || c.kind === "stable" || isStableSym(c.sym)) return "stable";
  if (c.aisle === "meme" || c.kind === "meme") return "meme";
  if (c.aisle === "ai" || c.kind === "ai") return "ai";
  if (c.aisle === "gaming_nft") return "gaming";
  if (c.aisle === "rwa") return "rwa";
  if (c.kind === "blue" || (c.cats || []).includes("blue-chips")) return "blue";
  if (c.aisle === "defi" || c.kind === "defi") return "defi";
  return "other";
}

// Same spirit as the formula eligibility gate: for sale, on the shelves, not a stock,
// not a stablecoin, not wrapped, has a price, and enough pool money for Home ($1M).
function homeEligible(c) {
  return !!c && c.sale && c.on && !c.stock && c.px != null && coinClass(c) !== "stable" && c.aisle !== "wrapped" && (c.pool || 0) >= 1000000;
}

function indexCatalog(catalog) {
  const coins = (catalog && catalog.coins) || [];
  const bySym = new Map();
  for (const c of coins) {
    const prev = bySym.get(c.sym);
    // Prefer the row that is on the shelves, then the deeper pool.
    if (!prev || (homeEligible(c) && !homeEligible(prev)) || (homeEligible(c) === homeEligible(prev) && (c.pool || 0) > (prev.pool || 0))) bySym.set(c.sym, c);
  }
  const byId = new Map(coins.map((c) => [c.id, c]));
  const eligible = [...bySym.values()].filter(homeEligible);
  const perps = Object.fromEntries(((catalog && catalog.perpTokens) || []).map((p) => [p.sym, p]));
  return { coins, bySym, byId, eligible, perps };
}

// ---------------------------------------------------------------------------
// Step 1: Wallet profiler
// ---------------------------------------------------------------------------

export function profileWallet(wallet) {
  const w = wallet || {};
  const holdings = Array.isArray(w.holdings) ? w.holdings.filter((h) => h && Number(h.usd) > 0) : [];
  const connected = w.connected !== false && w.wallet !== null && holdings.length > 0;
  const total = holdings.reduce((s, h) => s + Number(h.usd || 0), 0);
  const act = w.activity30d || {};
  const swaps = Number(act.swapCount || 0);

  // Size
  let sizeBand = "empty";
  if (connected && total > 0) {
    sizeBand = total < 500 ? "micro" : total < 5000 ? "retail" : total < 50000 ? "active" : total < 250000 ? "affluent" : "whale";
  }

  // Chains
  const byChain = {};
  for (const h of holdings) byChain[h.chain] = (byChain[h.chain] || 0) + Number(h.usd || 0);
  const chainShares = Object.entries(byChain).map(([chain, v]) => ({ chain, sharePct: r1(pct(v, total)) })).sort((a, b) => b.sharePct - a.sharePct || a.chain.localeCompare(b.chain));
  let chainProfile = "none";
  let homeChain = null;
  if (connected && chainShares.length) {
    const top = chainShares[0];
    homeChain = top.chain;
    const single = { solana: "single_solana", ethereum: "single_ethereum", base: "single_base", bnb: "single_bnb", hyperevm: "single_hyperevm" };
    const second = chainShares[1] ? chainShares[1].sharePct : 0;
    chainProfile = top.sharePct >= 70 && second < 15 && single[top.chain] ? single[top.chain] : "multi_chain";
  }

  // Asset groups (WBTC and CBBTC count as BTC, stETH counts as ETH)
  const byGroup = {};
  const heldGroups = new Set();
  for (const h of holdings) {
    const g = groupOf(h.symbol);
    byGroup[g] = (byGroup[g] || 0) + Number(h.usd || 0);
    if (Number(h.usd) >= DEFAULTS.heldMinUsd) heldGroups.add(g);
  }
  const sumWhere = (fn) => holdings.filter(fn).reduce((s, h) => s + Number(h.usd || 0), 0);
  const stableUsd = sumWhere((h) => h.kind === "stable" || isStableSym(h.symbol));
  const memeUsd = sumWhere((h) => h.kind === "meme");
  const blueUsd = sumWhere((h) => h.kind === "blue");
  const defiUsd = sumWhere((h) => h.kind === "defi");
  const aiUsd = sumWhere((h) => h.kind === "ai" || h.kind === "gaming");
  const perpUsd = sumWhere((h) => h.kind === "perp" || PERP_SYMS.has(h.symbol));
  const btcUsd = byGroup.BTC || 0;
  const ethUsd = byGroup.ETH || 0;
  const nonStable = Object.entries(byGroup).filter(([g]) => !isStableSym(g)).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const topNonStable = nonStable[0] || [null, 0];
  const topNonStableSharePct = r1(pct(topNonStable[1], total));
  const stableSharePct = r1(pct(stableUsd, total));

  let concentrationRisk = "balanced";
  if (!connected || total <= 0) concentrationRisk = "none";
  else if (stableSharePct >= 50) concentrationRisk = "dry_powder";
  else if (topNonStableSharePct >= 75) concentrationRisk = "extreme";
  else if (topNonStableSharePct >= 50) concentrationRisk = "high";

  const shares = {
    stablecoinSharePct: stableSharePct,
    memeSharePct: r1(pct(memeUsd, total)),
    blueChipSharePct: r1(pct(blueUsd, total)),
    defiSharePct: r1(pct(defiUsd, total)),
    aiGamingSharePct: r1(pct(aiUsd, total)),
    perpSharePct: r1(pct(perpUsd, total)),
  };
  const distinctCoins = nonStable.length;
  const holdDays = act.medianHoldDays == null ? null : Number(act.medianHoldDays);

  // Style, first match wins
  let traderStyle;
  if (!connected || total <= 0) traderStyle = "newcomer";
  else if (shares.perpSharePct >= 10 || (chainProfile === "single_hyperevm" && swaps >= 20)) traderStyle = "perps_degen";
  else if (concentrationRisk === "dry_powder" && swaps >= 1) traderStyle = "dry_powder_hunter";
  else if (swaps === 0) traderStyle = "newcomer";
  else if ((shares.memeSharePct >= 40 && swaps >= 20) || (swaps >= 25 && holdDays != null && holdDays <= 2)) traderStyle = "meme_sniper";
  else if (shares.blueChipSharePct >= 60 && holdDays != null && holdDays >= 90 && swaps <= 3) traderStyle = "bluechip_hodler";
  else if (shares.defiSharePct >= 20 && topNonStableSharePct >= 60) traderStyle = "defi_builder";
  else traderStyle = "active_swing";

  // Interests, used to pick shelves, recommendations and packs
  const interests = [];
  if (shares.memeSharePct >= 30) interests.push("meme");
  if (shares.aiGamingSharePct >= 40) interests.push("ai");
  if (shares.defiSharePct >= 20) interests.push("defi");
  if (holdings.some((h) => ["ONDO", "PAXG", "XAUT"].includes(h.symbol))) interests.push("rwa");
  if (traderStyle === "perps_degen") interests.push("perps");

  const recentViews = Array.isArray(w.recentViews) ? w.recentViews.slice() : [];
  const returning = recentViews.length > 0;
  const gas = w.gasStatus || { level: "unknown", lowOn: [] };
  const lol = w.lolBalance || { waiting: 0, collected: 0 };

  return {
    id: w.id || null,
    name: w.name || null,
    connected,
    totalUsd: r2(total),
    sizeBand,
    chainProfile,
    homeChain,
    chainShares,
    concentrationRisk,
    topNonStableSymbol: topNonStable[0],
    topNonStableSharePct,
    ...shares,
    btcUsd: r2(btcUsd),
    ethUsd: r2(ethUsd),
    distinctCoins,
    traderStyle,
    interests,
    swaps30d: swaps,
    avgTradeUsd: Number(act.avgTradeUsd || 0),
    medianHoldDays: holdDays,
    returning,
    recentViews,
    gasLevel: gas.level || "unknown",
    gasLowOn: gas.lowOn || [],
    lolWaiting: Number(lol.waiting || 0),
    heldGroups: [...heldGroups].sort(),
    heldPerps: holdings.filter((h) => PERP_SYMS.has(h.symbol)).map((h) => h.symbol),
  };
}

// ---------------------------------------------------------------------------
// Step 2: Storefront reorganizer
// ---------------------------------------------------------------------------

function quickAdd(profile) {
  const table = {
    empty: [10, 25, 50],
    micro: [10, 25, 50],
    retail: [10, 25, 50],
    active: [25, 100, 250],
    affluent: [100, 500, 1000],
    whale: [500, 2500, 10000],
  };
  const amounts = table[profile.sizeBand].slice();
  const sliced = amounts.filter((a) => a >= DEFAULTS.sliceFromUsd);
  return {
    amounts,
    labels: amounts.map((a) => usd(a)),
    sliceBadge: sliced.length
      ? { onAmounts: sliced, text: "Split into slices", detail: "Orders of $1,000 or more can be split into smaller slices over time with Turtle or Fox." }
      : null,
  };
}

function defaults(profile) {
  let timeframe = "24h";
  if (profile.traderStyle === "meme_sniper") timeframe = profile.medianHoldDays != null && profile.medianHoldDays <= 2 ? "1h" : "24h";
  else if (profile.traderStyle === "bluechip_hodler") timeframe = profile.sizeBand === "whale" || profile.medianHoldDays >= 365 ? "30d" : "7d";
  else if (profile.interests.includes("rwa") && profile.medianHoldDays >= 30) timeframe = "7d";
  else if (profile.traderStyle === "defi_builder") timeframe = "7d";

  let display = "tiles";
  if (profile.traderStyle === "meme_sniper" || profile.traderStyle === "perps_degen" || profile.swaps30d >= 40) display = "table";
  if (!profile.connected || profile.traderStyle === "newcomer") display = "tiles";
  return { timeframe, display };
}

// Shelf library. Titles are plain English. Filters are simple predicates the storefront can apply.
const SHELVES = {
  market: { title: "Market", filter: { opening: true }, sort: "formula_opening_score" },
  popular_not_owned: { title: "Popular · not in your wallet yet", filter: { eligible: true }, sort: "swaps24h_desc", excludeHeld: true },
  most_swapped: { title: "Most swapped in 24 hours", filter: { eligible: true }, sort: "swaps24h_desc", excludeHeld: false },
  keep_shopping: { title: "Keep shopping", filter: { recentlyViewed: true }, sort: "recent_first", excludeHeld: false },
  perp_tokens: { title: "Perp Tokens", subtitle: "Several times the move, up or down. By Ensemble.", filter: { perpTokens: true }, sort: "personalized_perp_first", excludeHeld: true },
  packs: { title: "Buy 3 as a pack", subtitle: "Three coins, one tap", filter: { packs: true }, sort: "personalized_packs_first" },
  meme_board: { title: "The meme board", filter: { meme: true }, sort: "formula_meme_score", excludeHeld: true },
  moving_both_ways: { title: "Moving both ways", filter: { eligible: true }, sort: "abs_change_desc" },
  faster_week: { title: "A faster week", subtitle: "Trading more this week than in the month before", filter: { paceUp: true }, sort: "pace_desc", excludeHeld: true },
  whales: { title: "What whales are doing", filter: { whaleActivity: true }, sort: "whale_flow" },
  blue_chips: { title: "Blue chips", filter: { blueChip: true }, sort: "mcap_desc", excludeHeld: true },
  solana_hot: { title: "Hot on Solana", filter: { chain: "solana", hot: true }, sort: "swaps24h_desc", excludeHeld: true },
  spikes_1h: { title: "1-hour volume spikes", filter: { chain: "solana", meme: true }, sort: "pace_1h_desc", excludeHeld: true },
  base_hot: { title: "Hot on Base", filter: { chain: "base" }, sort: "swaps24h_desc", excludeHeld: true },
  bnb_hot: { title: "Hot on BNB Chain", filter: { chain: "bnb" }, sort: "swaps24h_desc", excludeHeld: true },
  hyperevm_coins: { title: "HyperEVM coins", filter: { chain: "hyperevm" }, sort: "swaps24h_desc", excludeHeld: true },
  ai_coins: { title: "AI coins", filter: { ai: true }, sort: "swaps24h_desc", excludeHeld: true },
  defi_leaders: { title: "DeFi leaders", filter: { defi: true }, sort: "mcap_desc", excludeHeld: true },
  rwa_leaders: { title: "Real-world asset coins", filter: { rwa: true }, sort: "mcap_desc", excludeHeld: true },
  blue_chips_not_owned: { title: "Blue chips you don't own", filter: { blueChip: true }, sort: "mcap_desc", excludeHeld: true },
  top_volume: { title: "Top volume today", filter: { eligible: true }, sort: "dexVol24h_desc", excludeHeld: true },
  starter_picks: { title: "Starter picks", subtitle: "Well-known coins with deep pools", filter: { blueChip: true, poolMinUsd: 10000000 }, sort: "swaps24h_desc", excludeHeld: true },
  easy_to_pay: { title: "Easy to pay for from where your money is", filter: { payableFromFundedChains: true }, sort: "swaps24h_desc", excludeHeld: true },
  big_order_slices: { title: "Big orders, bought in slices", subtitle: "Turtle buys in steady slices. Fox mixes the timing.", filter: { poolMinUsd: 10000000 }, sort: "pool_desc", excludeHeld: true },
  lol_rewards: { title: "Your LOL rewards", filter: { lol: true }, sort: "none" },
};

function shelfKeys(profile) {
  const s = profile.traderStyle;
  const id = profile.id;
  if (!profile.connected) return ["most_swapped", "packs", "starter_picks", "blue_chips", "meme_board", "perp_tokens", "faster_week", "whales"];
  if (id === "returning") return ["popular_not_owned", "keep_shopping", "packs", "starter_picks", "blue_chips", "perp_tokens", "meme_board", "faster_week"];
  if (id === "trouble" || profile.gasLevel === "low") return ["popular_not_owned", "easy_to_pay", "packs", "starter_picks", "meme_board", "faster_week", "perp_tokens", "blue_chips"];
  if (s === "meme_sniper" && profile.chainProfile === "single_base") return ["popular_not_owned", "base_hot", "meme_board", "packs", "perp_tokens", "faster_week", "moving_both_ways", "blue_chips"];
  if (s === "meme_sniper" && profile.sizeBand === "micro") return ["popular_not_owned", "spikes_1h", "solana_hot", "meme_board", "packs", "perp_tokens", "moving_both_ways", "faster_week"];
  if (s === "meme_sniper") return ["popular_not_owned", "solana_hot", "spikes_1h", "meme_board", "packs", "perp_tokens", "faster_week", "moving_both_ways"];
  if (s === "perps_degen") return ["popular_not_owned", "perp_tokens", "hyperevm_coins", "packs", "top_volume", "faster_week", "moving_both_ways", "blue_chips"];
  if (s === "bluechip_hodler" && profile.sizeBand === "whale") return ["popular_not_owned", "perp_tokens", "big_order_slices", "blue_chips_not_owned", "whales", "packs", "rwa_leaders", "faster_week"];
  if (s === "bluechip_hodler") return ["popular_not_owned", "perp_tokens", "blue_chips_not_owned", "rwa_leaders", "packs", "whales", "defi_leaders", "faster_week"];
  if (s === "defi_builder") return ["popular_not_owned", "defi_leaders", "blue_chips_not_owned", "packs", "perp_tokens", "faster_week", "whales", "rwa_leaders"];
  if (s === "dry_powder_hunter" && (profile.sizeBand === "whale" || profile.sizeBand === "affluent")) return ["popular_not_owned", "top_volume", "packs", "big_order_slices", "perp_tokens", "blue_chips", "faster_week", "whales"];
  if (s === "dry_powder_hunter") return ["popular_not_owned", "top_volume", "packs", "starter_picks", "perp_tokens", "blue_chips", "meme_board", "faster_week"];
  if (profile.lolWaiting > 0) return ["popular_not_owned", "lol_rewards", "packs", "perp_tokens", "faster_week", "meme_board", "blue_chips", "whales"];
  if (profile.chainProfile === "single_bnb") return ["popular_not_owned", "bnb_hot", "packs", "meme_board", "blue_chips", "faster_week", "perp_tokens", "whales"];
  if (profile.interests.includes("ai")) return ["popular_not_owned", "ai_coins", "faster_week", "packs", "perp_tokens", "top_volume", "blue_chips", "whales"];
  if (profile.interests.includes("rwa")) return ["popular_not_owned", "rwa_leaders", "blue_chips_not_owned", "defi_leaders", "packs", "faster_week", "perp_tokens", "whales"];
  if (profile.returning) return ["popular_not_owned", "keep_shopping", "packs", "faster_week", "perp_tokens", "blue_chips", "meme_board", "whales"];
  return ["popular_not_owned", "packs", "faster_week", "perp_tokens", "blue_chips", "meme_board", "whales", "moving_both_ways"];
}

function shelfPlan(profile, region) {
  let keys = shelfKeys(profile);
  // Keep shopping sits right under shelf 2 for anyone who has looked at coins before.
  if (profile.connected && profile.returning) {
    keys = keys.filter((k) => k !== "keep_shopping");
    keys.splice(1, 0, "keep_shopping"); // right under shelf 2
  }
  const front = [keys[0], "perp_tokens", "packs"];
  keys = [...new Set([...front,...keys])];
  if (region === "restricted") keys = keys.filter((k) => k !== "perp_tokens");
  const market = { key: "market", title: "Market", filter: SHELVES.market.filter, sort: SHELVES.market.sort, excludeHeld: false, fixed: true };
  const rest = keys.map((k, i) => {
    const def = SHELVES[k];
    const shelf = { key: k, title: def.title, filter: def.filter, sort: def.sort, excludeHeld: !!def.excludeHeld && profile.connected };
    if (def.subtitle) shelf.subtitle = def.subtitle;
    if (k === "keep_shopping") shelf.coins = profile.recentViews.slice();
    if (i === 0 || k === "packs" || k === "perp_tokens") shelf.fixed = true;
    return shelf;
  });
  return [market, ...rest].map((s, i) => ({ position: i + 1, ...s }));
}

// Recommendation themes: ordered buckets. Only eligible coins the wallet does not hold are used.
function themesFor(profile) {
  const s = profile.traderStyle;
  if (!profile.connected) return [["starter", ["SOL", "ETH", "BTC", "HYPE", "LINK", "JUP", "AAVE", "UNI", "ENA", "RAY"]], ["popular", []]];
  if (profile.id === "returning") return [["viewed", []], ["solana", ["JUP", "RAY", "BONK", "PENGU", "POPCAT", "USELESS"]], ["popular", []]];
  if (profile.id === "trouble") return [["easy", ["SOL", "ETH", "BTC", "HYPE", "LINK", "JUP", "RAY", "AAVE"]], ["popular", []]];
  if (s === "meme_sniper" && profile.chainProfile === "single_base") return [["base", ["VIRTUAL", "VVV", "MORPHO", "BRETT", "AERO"]], ["meme", ["WIF", "PENGU", "FARTCOIN", "POPCAT", "USELESS"]], ["popular", []]];
  if (s === "meme_sniper") return [["sol_meme", ["USELESS", "PENGU", "POPCAT", "FARTCOIN", "TRUMP", "MOODENG", "BOME", "WIF", "BONK", "ZEREBRO", "CHILLGUY", "ACT", "PONKE", "GRIFFAIN"]], ["solana", ["JUP", "RAY", "PUMP"]], ["popular", []]];
  if (s === "perps_degen") return [["perps_native", ["ASTER", "JUP", "ENA", "PUMP", "SKY", "HYPE"]], ["popular", []], ["blue", ["SOL", "ETH", "BTC", "LINK"]]];
  if (s === "bluechip_hodler" && profile.sizeBand === "whale") return [["blue", ["HYPE", "ENA", "AAVE", "UNI", "SOL", "LINK", "ETH", "BTC"]], ["rwa", ["PAXG", "XAUT"]], ["popular", []]];
  if (s === "bluechip_hodler") return [["blue", ["SOL", "HYPE", "LINK", "ENA", "BTC", "ETH", "UNI", "AAVE"]], ["rwa", ["PAXG", "XAUT"]], ["defi", ["JUP", "MORPHO", "SKY", "RAY"]]];
  if (s === "defi_builder") return [["defi", ["ENA", "MORPHO", "SKY", "JUP", "RAY", "CRV", "ETHFI", "AAVE", "UNI"]], ["blue", ["SOL", "HYPE", "LINK", "BTC"]], ["popular", []]];
  if (s === "dry_powder_hunter" && (profile.sizeBand === "whale" || profile.sizeBand === "affluent")) return [["volume", []], ["blue", ["BTC", "ETH", "SOL", "HYPE", "LINK", "ENA", "AAVE", "UNI"]], ["popular", []]];
  if (s === "dry_powder_hunter") return [["starter", ["SOL", "ETH", "BTC", "HYPE", "LINK"]], ["popular", []], ["blue", ["ENA", "AAVE", "UNI", "JUP"]]];
  if (profile.lolWaiting > 0) return [["popular", []], ["blue", ["SOL", "ETH", "BTC", "HYPE", "ENA"]], ["meme", ["PENGU", "USELESS", "POPCAT"]]];
  if (profile.chainProfile === "single_bnb") return [["bnb", ["ASTER", "TWT", "CAKE", "CHEEMS", "BROCCOLI", "MUBARAK", "XVS", "BABYDOGE", "COOKIE"]], ["popular", []]];
  if (profile.interests.includes("ai")) return [["ai", ["VVV", "VIRTUAL", "GRIFFAIN", "WLD", "GEN"]], ["popular", []], ["blue", ["SOL", "ETH", "HYPE"]]];
  if (profile.interests.includes("rwa")) return [["rwa", ["PAXG", "XAUT"]], ["blue", ["ETH", "BTC", "HYPE", "AAVE", "UNI", "JUP"]], ["defi", ["ENA", "SKY", "MORPHO", "RAY"]], ["popular", []]];
  return [["multi", ["HYPE", "ENA", "AERO", "VVV", "ASTER", "JUP", "VIRTUAL", "CAKE"]], ["popular", []], ["blue", ["SOL", "ETH", "BTC", "LINK"]]];
}

const bySwaps = (a, b) => (b.swaps24h || 0) - (a.swaps24h || 0) || (b.dexVol || 0) - (a.dexVol || 0) || a.id.localeCompare(b.id);
const popularList = (idx) => idx.eligible.slice().sort(bySwaps);
const volumeList = (idx) => idx.eligible.slice().sort((a, b) => (b.dexVol || 0) - (a.dexVol || 0) || a.id.localeCompare(b.id));

function reasonFor(theme, coin, profile, wallet) {
  const memeHeld = (wallet?.holdings || []).filter((h) => h.kind === "meme").sort((a, b) => b.usd - a.usd).map((h) => h.symbol);
  const held = profile.heldGroups;
  switch (theme) {
    case "viewed": return "You looked at this last time";
    case "sol_meme":
      if (memeHeld.length >= 2) return "You hold " + memeHeld[0] + " and " + memeHeld[1] + ". This Solana meme is among the most swapped today.";
      if (memeHeld.length === 1) return "You hold " + memeHeld[0] + ". This Solana meme is among the most swapped today.";
      return "A Solana meme among the most swapped today";
    case "solana": return held.includes("SOL") ? "You hold SOL. This is a busy Solana coin you don't own yet." : "A busy Solana coin you don't own yet";
    case "base": return "On Base, where most of your wallet is";
    case "bnb": return "On BNB Chain, where your wallet is";
    case "meme": return "A meme coin with lots of swaps today";
    case "ai": return "An AI coin you don't own yet";
    case "defi": return profile.traderStyle === "defi_builder" ? "A DeFi coin to go with your ETH and DeFi holdings" : "An established DeFi coin you don't own yet";
    case "rwa": return "A gold-backed coin you don't own yet";
    case "blue": return "A large, well-known coin you don't own yet";
    case "multi": return "A busy coin on " + chainName(coin.home) + ", a chain you already use or can reach in one order";
    case "perps_native": return "Tied to perps trading, like the coins you already use";
    case "volume": return "One of the most traded coins on the pools we track today";
    case "easy": return "Can be paid for with the money already in your wallet";
    case "starter": return "A well-known coin with deep pools, easy to start with";
    default: return "Among the most swapped coins in the last 24 hours";
  }
}

function recommendations(profile, wallet, idx, count) {
  const held = new Set(profile.heldGroups);
  const out = [];
  const used = new Set();
  const push = (coin, theme) => {
    if (!coin || out.length >= count) return;
    const g = groupOf(coin.sym);
    if (held.has(g) || used.has(g)) return;
    used.add(g);
    out.push({ id: coin.id, symbol: coin.sym, name: coin.name, chain: coin.home, theme, why: reasonFor(theme, coin, profile, wallet) });
  };
  for (const [theme, syms] of themesFor(profile)) {
    if (theme === "viewed") {
      for (const id of profile.recentViews) {
        const c = idx.byId.get(id);
        if (c && homeEligible(c)) push(c, "viewed");
      }
    } else if (theme === "popular") {
      for (const c of popularList(idx)) push(c, "popular");
    } else if (theme === "volume") {
      for (const c of volumeList(idx)) push(c, "volume");
    } else {
      for (const sym of syms) {
        const c = idx.bySym.get(sym);
        if (c && homeEligible(c)) push(c, theme);
      }
    }
    if (out.length >= count) break;
  }
  if (out.length < 8) for (const c of popularList(idx)) push(c, "popular");
  return out.map((r, i) => ({ rank: i + 1, ...r }));
}

// Packs: three spot coins, 50/25/25 split. Never a Perp Token, stablecoin or stock.
// Each pack has backup coins from the same theme, used when a coin is already held or not on the shelves.
const PACK_LIBRARY = {
  solana_momentum: { name: "Solana Momentum 3-Pack", coins: ["SOL", "JUP", "RAY"], backups: ["PUMP", "PENGU", "USELESS", "TRUMP"], line: "Three busy Solana coins in one order." },
  solana_meme: { name: "Solana Meme 3-Pack", coins: ["WIF", "PENGU", "USELESS"], backups: ["FARTCOIN", "POPCAT", "TRUMP", "PUMP", "BOME"], line: "Three Solana memes in one order." },
  meme_mix: { name: "Meme Mix 3-Pack", coins: ["PENGU", "USELESS", "TRUMP"], backups: ["FARTCOIN", "POPCAT", "WIF", "BRETT", "BOME"], line: "Three meme coins in one order." },
  small_meme: { name: "Small Meme 3-Pack", coins: ["PENGU", "POPCAT", "FARTCOIN"], backups: ["USELESS", "TRUMP", "WIF", "BOME", "MOODENG"], line: "Three meme coins, small amounts welcome." },
  blue_chip: { name: "Blue-Chip 3-Pack", coins: ["BTC", "SOL", "HYPE"], backups: ["ETH", "LINK", "ENA", "AAVE"], line: "Three large coins in one order." },
  blue_chip_eth: { name: "Majors 3-Pack", coins: ["ETH", "SOL", "LINK"], backups: ["HYPE", "BTC", "ENA", "UNI"], line: "Three large coins in one order." },
  starter: { name: "Starter 3-Pack", coins: ["SOL", "JUP", "RAY"], backups: ["ETH", "HYPE", "LINK", "BTC"], line: "A simple first order: three Solana coins, one tap." },
  starter_majors: { name: "Big Names 3-Pack", coins: ["SOL", "HYPE", "LINK"], backups: ["ETH", "BTC", "ENA", "JUP"], line: "Three well-known coins, one tap." },
  defi: { name: "DeFi Builders 3-Pack", coins: ["ENA", "AAVE", "UNI"], backups: ["SKY", "MORPHO", "JUP", "RAY", "CRV"], line: "Three established DeFi coins in one order." },
  defi_sol: { name: "Solana DeFi 3-Pack", coins: ["JUP", "RAY", "PUMP"], backups: ["SOL", "KMNO", "JUP"], line: "Three Solana DeFi coins in one order." },
  base: { name: "Base 3-Pack", coins: ["AERO", "VIRTUAL", "VVV"], backups: ["MORPHO", "BRETT", "GEN"], line: "Three Base coins in one order." },
  base_meme: { name: "Base Movers 3-Pack", coins: ["BRETT", "VIRTUAL", "VVV"], backups: ["AERO", "MORPHO", "GEN"], line: "Three Base coins in one order." },
  bnb: { name: "BNB Chain 3-Pack", coins: ["CAKE", "ASTER", "TWT"], backups: ["CHEEMS", "BROCCOLI", "MUBARAK", "SKYAI"], line: "Three BNB Chain coins in one order." },
  ai: { name: "AI 3-Pack", coins: ["VVV", "VIRTUAL", "GEN"], backups: ["GRIFFAIN", "WLD", "VELVET"], line: "Three AI coins in one order." },
  rwa_blue: { name: "Gold + Blue-Chip 3-Pack", coins: ["PAXG", "ETH", "LINK"], backups: ["BTC", "SOL", "HYPE", "ENA", "XAUT"], line: "A gold-backed coin plus two large coins." },
  idle: { name: "Put Idle USDC to Work 3-Pack", coins: ["BTC", "SOL", "HYPE"], backups: ["ETH", "LINK", "ENA", "AAVE"], line: "Three large coins, paid from your stablecoins." },
  perps_native: { name: "Perps-Scene 3-Pack", coins: ["HYPE", "ASTER", "JUP"], backups: ["ENA", "PUMP", "SKY", "SOL"], line: "Three coins tied to perps trading." },
  multi: { name: "Multi-Chain 3-Pack", coins: ["SOL", "AERO", "ENA"], backups: ["HYPE", "VVV", "ASTER", "CAKE", "LINK"], line: "Three coins on different chains, one order." },
};

function packKeysFor(profile) {
  const s = profile.traderStyle;
  if (!profile.connected) return ["starter", "blue_chip", "meme_mix"];
  if (profile.id === "returning") return ["solana_momentum", "starter_majors", "solana_meme"];
  if (profile.id === "trouble") return ["starter", "meme_mix", "blue_chip"];
  if (s === "meme_sniper" && profile.chainProfile === "single_base") return ["base_meme", "base", "meme_mix"];
  if (s === "meme_sniper" && profile.sizeBand === "micro") return ["small_meme", "solana_momentum", "meme_mix"];
  if (s === "meme_sniper") return ["solana_meme", "solana_momentum", "meme_mix"];
  if (s === "perps_degen") return ["perps_native", "blue_chip", "solana_momentum"];
  if (s === "bluechip_hodler" && profile.sizeBand === "whale") return ["blue_chip_eth", "rwa_blue", "defi"];
  if (s === "bluechip_hodler") return ["blue_chip_eth", "blue_chip", "rwa_blue"];
  if (s === "defi_builder") return ["defi", "defi_sol", "blue_chip"];
  if (s === "dry_powder_hunter" && (profile.sizeBand === "whale" || profile.sizeBand === "affluent")) return ["idle", "blue_chip_eth", "defi"];
  if (s === "dry_powder_hunter") return ["starter", "idle", "solana_momentum"];
  if (profile.lolWaiting > 0) return ["multi", "meme_mix", "defi_sol"];
  if (profile.chainProfile === "single_bnb") return ["bnb", "blue_chip", "meme_mix"];
  if (profile.interests.includes("ai")) return ["ai", "base", "blue_chip"];
  if (profile.interests.includes("rwa")) return ["rwa_blue", "defi", "blue_chip"];
  return ["multi", "solana_momentum", "blue_chip"];
}

function buildPacks(profile, idx, split) {
  const held = new Set(profile.heldGroups);
  const ok = (sym, coins) => {
    const c = idx.bySym.get(sym);
    return c && homeEligible(c) && !held.has(groupOf(sym)) && !coins.includes(sym);
  };
  const out = [];
  const keys = packKeysFor(profile).concat(["blue_chip", "defi", "meme_mix", "multi", "starter_majors", "solana_momentum"]);
  for (const key of keys) {
    if (out.length >= 3) break;
    if (out.some((o) => o.key === key)) continue;
    const p = PACK_LIBRARY[key];
    const coins = [];
    const subs = [];
    for (const sym of p.coins) {
      if (ok(sym, coins)) { coins.push(sym); continue; }
      const backup = p.backups.find((b) => ok(b, coins));
      if (backup) {
        coins.push(backup);
        subs.push(sym + " → " + backup + (held.has(groupOf(sym)) ? " (already in wallet)" : " (not on the shelves)"));
      }
    }
    if (coins.length < 3) continue;
    const sig = coins.slice().sort().join("|");
    if (out.some((o) => o.lines.map((l) => l.symbol).sort().join("|") === sig)) continue;
    out.push({
      key,
      name: p.name,
      line: p.line,
      lines: coins.map((sym, i) => ({ symbol: sym, pct: split[i], chain: idx.bySym.get(sym)?.home || null })),
      defaultTotalUsd: 100,
      substitutions: subs,
    });
  }
  return out;
}

function perpUpsell(profile, idx, region, minBtc) {
  if (region === "restricted") return { show: false, reason: "Perp Tokens aren't available in your region.", regionGated: true };
  if (!profile.connected) {
    return { show: true, token: null, mode: "browse", headline: "Perp Tokens", exposure: null, why: "Several times the move, up or down. By Ensemble. Made for days, not weeks.", optInSheet: true, regionGated: true };
  }
  const held = new Set(profile.heldPerps);
  const ensembleSize = (sym) => (idx.perps[sym] ? idx.perps[sym].ensembleSizeUsd : null);
  const base = { show: true, optInSheet: true, regionGated: true, riskLine: "Made for days, not weeks. It can go to zero." };

  // VOL hedge: only for wallets holding at least the formula minimum of BTC (formula perp_tokens.vol_hedge).
  if (profile.btcUsd >= minBtc && !held.has("VOL")) {
    const amount = Math.max(10, Math.round(profile.btcUsd / 12 / 5) * 5);
    return {
      ...base, token: "VOL", mode: "btc_hedge", exposure: PERP_INFO.VOL.exposure,
      headline: "Hedge half your BTC today",
      why: usd(amount) + " of VOL offsets about half of your " + usd(profile.btcUsd) + " in BTC right now.",
      caveat: "It drifts after a day or two, and can lose even when BTC falls.",
      suggestedUsd: amount, btcHeldUsd: profile.btcUsd, ensembleSizeUsd: ensembleSize("VOL"),
    };
  }
  const pick = (order) => order.find((s) => !held.has(s)) || order[0];
  if (profile.traderStyle === "perps_degen") {
    const t = pick(["iBEAR", "iBULL", "iVOL"]);
    return { ...base, token: t, mode: "leveraged", exposure: PERP_INFO[t].exposure, headline: PERP_INFO[t].exposure + " · " + t, why: "You already use leverage. " + t + " is a Perp Token you don't hold yet.", ensembleSizeUsd: ensembleSize(t) };
  }
  if (profile.traderStyle === "meme_sniper") {
    const t = profile.chainProfile === "single_base" ? pick(["iBEAR", "iVOL", "iBULL"]) : pick(["iVOL", "iBEAR", "iBULL"]);
    return { ...base, token: t, mode: "leveraged", exposure: PERP_INFO[t].exposure, headline: PERP_INFO[t].exposure + " · " + t, why: "For fast traders: " + t + " moves several times as much as " + (t === "iVOL" ? "BTC" : "BTC, ETH and SOL") + ", up or down.", ensembleSizeUsd: ensembleSize(t) };
  }
  if (profile.concentrationRisk === "extreme" || profile.concentrationRisk === "high") {
    const t = pick(["BEAR", "iBULL"]);
    return { ...base, token: t, mode: "short_basket", exposure: PERP_INFO[t].exposure, headline: PERP_INFO[t].exposure + " · " + t, why: "Most of your wallet is in " + profile.topNonStableSymbol + ". " + t + " goes up when BTC, ETH and SOL go down. It is a short-term trade, not insurance.", ensembleSizeUsd: ensembleSize(t) };
  }
  if (profile.id === "trouble") {
    const t = pick(["BULL", "iBEAR"]);
    return { ...base, token: t, mode: "leveraged", exposure: PERP_INFO[t].exposure, headline: PERP_INFO[t].exposure + " · " + t, why: t + " can be paid from the USDC or USDT you already hold, from $10.", ensembleSizeUsd: ensembleSize(t) };
  }
  if (profile.traderStyle === "dry_powder_hunter") {
    const big = profile.sizeBand === "whale" || profile.sizeBand === "affluent";
    const t = big ? pick(["iVOL", "iBEAR"]) : pick(["iBEAR", "BULL"]);
    return { ...base, token: t, mode: "leveraged", exposure: PERP_INFO[t].exposure, headline: PERP_INFO[t].exposure + " · " + t, why: "Most of your wallet is in stablecoins. " + t + " is a small, short-term way to take a leveraged view.", ensembleSizeUsd: ensembleSize(t) };
  }
  const t = profile.lolWaiting > 0 ? pick(["iBULL", "iBEAR", "iVOL"]) : pick(["iBEAR", "iVOL", "BULL"]);
  return { ...base, token: t, mode: "leveraged", exposure: PERP_INFO[t].exposure, headline: PERP_INFO[t].exposure + " · " + t, why: t + " moves several times as much as its coins, up or down.", ensembleSizeUsd: ensembleSize(t) };
}

function checkoutHints(profile, wallet) {
  if (!profile.connected) {
    return { connected: false, payWith: null, note: "Connect a wallet to see the best way to pay.", gasNote: null, sliceSuggestion: null, crossChainNote: "Coins on other chains arrive through a bridge (Relay or LI.FI) in the same order." };
  }
  const holdings = (wallet.holdings || []).filter((h) => Number(h.usd) > 0);
  const low = new Set(profile.gasLowOn || []);
  const stables = holdings.filter((h) => h.kind === "stable" || isStableSym(h.symbol)).sort((a, b) => b.usd - a.usd);
  const fundedChains = [...new Set(stables.filter((h) => h.usd >= 10).map((h) => h.chain))];
  // Checkout rule: same-chain stablecoin first, then the largest stablecoin, skipping chains with no gas.
  const sameChain = stables.find((h) => h.chain === profile.homeChain && !low.has(h.chain));
  const usable = stables.find((h) => !low.has(h.chain));
  const pick = sameChain || usable || stables[0] || holdings.slice().sort((a, b) => b.usd - a.usd)[0] || null;
  const payWith = pick ? { symbol: pick.symbol, chain: pick.chain, availableUsd: pick.usd, label: pick.symbol + " on " + chainName(pick.chain) } : null;

  let gasNote = null;
  if (profile.gasLevel === "low" || low.size) {
    const names = [...low].map(chainName).join(" and ") || "one chain";
    const natives = [...low].map((c) => NATIVE[c] || "coin").join(" or ") || "coin";
    gasNote = "Not enough " + natives + " for network fees on " + names + ". Pay with " + (payWith ? payWith.label : "a chain where your money is") + ", or let checkout add a little gas that stays yours.";
  }
  const big = ["whale", "affluent"].includes(profile.sizeBand);
  return {
    connected: true,
    payWith,
    fundedChains,
    note: payWith ? "Paying with " + payWith.label + "." : null,
    gasNote,
    sliceSuggestion: big ? { fromUsd: DEFAULTS.sliceFromUsd, text: "For orders of $1,000 or more, Turtle or Fox can buy in smaller slices over time." } : null,
    crossChainNote: "Coins that live on a different chain from your " + (payWith ? payWith.symbol + " on " + chainName(payWith.chain) : "payment") + " arrive through a bridge (Relay or LI.FI) in the same order.",
  };
}

function heroFor(profile, recs, perp) {
  const topSym = recs[0] ? recs[0].symbol : "SOL";
  let mode, line;
  if (!profile.connected) { mode = "welcome"; line = "See what's most swapped today, and buy any coin on any chain in one order."; }
  else if (profile.id === "returning") { mode = "welcome_back"; line = "Welcome back. The coins you looked at are in Keep shopping, and " + topSym + " is busy today too."; }
  else if (profile.id === "trouble" || profile.gasLevel === "low") { mode = "payment_help"; line = "The money already in your wallet can pay for coins on any chain, even if one chain is short on network fees."; }
  else if (profile.traderStyle === "meme_sniper" && profile.chainProfile === "single_base") { mode = "base_movers"; line = "Base movers you don't own yet, starting with " + topSym + "."; }
  else if (profile.traderStyle === "meme_sniper" && profile.defaultTimeframe === "1h") { mode = "solana_movers_1h"; line = "Solana movers you don't own yet, starting with " + topSym + ". The 1-hour view is on."; }
  else if (profile.traderStyle === "meme_sniper") { mode = "solana_movers"; line = "Movers you don't own yet, starting with " + topSym + "."; }
  else if (profile.traderStyle === "perps_degen") { mode = "perps"; line = "Perp Tokens you don't hold yet" + (perp && perp.token ? ", starting with " + perp.exposure + " · " + perp.token : "") + "."; }
  else if (perp && perp.mode === "btc_hedge" && profile.sizeBand === "whale") { mode = "btc_hedge_slices"; line = "You hold " + usd(profile.btcUsd) + " of BTC. VOL can offset part of a BTC drop for a day or two, and big orders can be bought in slices."; }
  else if (perp && perp.mode === "btc_hedge") { mode = "btc_hedge"; line = "Most of your wallet is in BTC. VOL, 6× short BTC, can offset part of a BTC drop for a day or two."; }
  else if (profile.traderStyle === "defi_builder") { mode = "defi"; line = "DeFi coins you don't own yet, starting with " + topSym + "."; }
  else if (profile.traderStyle === "bluechip_hodler") { mode = "blue_chips"; line = "Blue chips you don't own yet, starting with " + topSym + "."; }
  else if (profile.traderStyle === "dry_powder_hunter" && (profile.sizeBand === "whale" || profile.sizeBand === "affluent")) { mode = "dry_powder_whale"; line = "Most of your wallet is in stablecoins. Here are today's most traded coins, and big orders can be bought in slices."; }
  else if (profile.traderStyle === "dry_powder_hunter") { mode = "dry_powder"; line = "Your stablecoins can buy any coin on any chain in one order. Start with " + topSym + "."; }
  else if (profile.lolWaiting > 0) { mode = "lol_holder"; line = "You have " + profile.lolWaiting.toLocaleString("en-US") + " LOL waiting. Here are popular coins you don't own yet."; }
  else if (profile.chainProfile === "single_bnb") { mode = "bnb"; line = "BNB Chain coins you don't own yet, starting with " + topSym + "."; }
  else if (profile.interests.includes("ai")) { mode = "ai"; line = "AI coins you don't own yet, starting with " + topSym + "."; }
  else if (profile.interests.includes("rwa")) { mode = "rwa"; line = "Real-world asset and blue-chip coins you don't own yet, starting with " + topSym + "."; }
  else { mode = "multi_chain"; line = "Busy coins across chains you don't own yet, starting with " + topSym + ". One cart works across chains."; }
  return { mode, line, placement: "shelf_2_subtitle", note: "Shown as the subtitle of shelf 2. The formula allows no new hero banner." };
}

export function buildPersonalizedStorefront(wallet, catalog, formula, options = {}) {
  const t0 = typeof performance !== "undefined" ? performance.now() : Date.now();
  const region = options.region === "restricted" ? "restricted" : "open";
  const idx = indexCatalog(catalog || { coins: [] });
  const profile = profileWallet(wallet);
  const minBtc = formula?.perp_tokens?.vol_hedge?.min_btc_held_usd ?? DEFAULTS.volHedgeMinBtcUsd;
  const splitObj = formula?.packs?.split_pct;
  const split = splitObj ? [splitObj.anchor, splitObj.companion_1, splitObj.companion_2] : DEFAULTS.packSplit;

  const d = defaults(profile);
  profile.defaultTimeframe = d.timeframe;
  const perp = perpUpsell(profile, idx, region, minBtc);
  const recs = recommendations(profile, wallet || {}, idx, DEFAULTS.recommendCount);
  const packs = buildPacks(profile, idx, split);
  const shelves = shelfPlan(profile, region);
  if (region !== "restricted" && perp.token) {
    const ps = shelves.find((s) => s.key === "perp_tokens");
    if (ps) ps.leadToken = perp.token;
  }
  const hero = heroFor(profile, recs, perp);
  const t1 = typeof performance !== "undefined" ? performance.now() : Date.now();

  return {
    engineVersion: ENGINE_VERSION,
    personaId: profile.id,
    region,
    profile,
    heroMode: hero.mode,
    heroBanner: hero,
    defaultTimeframe: d.timeframe,
    defaultDisplayMode: d.display,
    quickAddPresets: quickAdd(profile),
    shelfOrder: shelves,
    recommendedTokens: recs,
    recommendedPacks: packs,
    perpTokenUpsell: perp,
    checkoutHints: checkoutHints(profile, wallet || {}),
    rules: {
      shelves1and2Fixed: true,
      shopperSavedOrderWins: true,
      neverRebuildOnAddToCart: true,
      aiCreditsUsed: 0,
    },
    buildMs: Math.round((t1 - t0) * 1000) / 1000,
  };
}

export default { ENGINE_VERSION, profileWallet, buildPersonalizedStorefront };
