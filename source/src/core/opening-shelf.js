// Pass 9 opening-shelf rule. Pure function of the catalog. No dates, no coin names except the network-coin map the store already has.
(function (root) {
  const R = {
    TRADE_DEX: 100000, TRADE_ROOM: 1000,        // trades: $100K+ on DEXs in 24h and $100K+ in pools where it lands (room = 1% of those pools)
    DEEP_DEX: 25000, DEEP_ROOM: 10000,          // or deep: $1M+ in pools where it lands and $25K+ traded
    FILL_DEX: 50000, FILL_ROOM: 2500,           // last-resort fill
    AGE: 90, MEME_AGE: 30, HOLDERS: 1000, CRASH: -60,
    NOTICE_CAP: 100e6, NOTICE_AGE: 365, NOTICE_HOLDERS: 10000,
    BLIND_CAP: 500e6,                           // a coin this large with no pace data counts as pace 1.0
    LAG: 2.5, FLAT: -1,                         // a leader is down 1% at most, or trails the whole market's median move by 2.5 points at most
    MIN_TILES: 4,                               // coins that are down today only top a page up to this many tiles (Home: 5)
  };
  const CHAINS = ['solana', 'ethereum', 'bnb', 'hyperevm', 'base', 'robinhood'];
  const SMALL = new Set(['lending', 'ai-agents', 'perp-dexs', 'hyperevm', 'robinhood', 'layer-2', 'gaming']);
  const ADMIN = new Set(['canPauseTransfers', 'freezable', 'blacklist']);
  const NETWORK = { solana: 'solana', ethereum: 'ethereum', binancecoin: 'bnb', hyperliquid: 'hyperevm', starknet: 'starknet', bitcoin: 'bitcoin', whitebit: 'whitechain' };
  const isMemePage = p => p === 'memes' || p === 'solana-memes';
  const stable = c => c.aisle === 'stable' || c.pegged || c.cats.includes('stablecoins');
  const byVol = (a, b) => (b.vol || 0) - (a.vol || 0) || (b.pool || 0) - (a.pool || 0) || a.id.localeCompare(b.id);
  const byCap = (a, b) => (b.mcap || 0) - (a.mcap || 0) || byVol(a, b);
  const pace = c => c.x1 == null && c.x7 == null ? (c.mcap >= R.BLIND_CAP ? 1 : 0) : Math.min(2, Math.max(c.x1 ?? 0, c.x7 ?? 0));
  const lvol = c => Math.log10(Math.max(1.5, (c.vol || 0) / 1e6));
  const mom = (c, t) => 1 + Math.min(Math.max(c.d1 || 0, 0), 15) / t;
  // Administrative powers are contract facts. Never override a sale block.
  const blocked=c=>!!(c.hp||c.fails||c.hard_stop||c.rug||c.sellFailed||c.flags?.some(k=>['honeypot','rug','rugPull','sellFailed'].includes(k)));
  function status(c, page) {
    if (blocked(c)) return null;
    if (c.on) return 'ok';
    const why = String(c.why || '').split(',');
    if (why.length === 1 && why[0] === 'trap' && c.trap.length && c.trap.every(f => ADMIN.has(f)) && c.mcap >= R.NOTICE_CAP && c.age >= R.NOTICE_AGE && c.holders >= R.NOTICE_HOLDERS) return 'notice';
    if (CHAINS.includes(page) && c.home === page && why.length === 1 && why[0] === 'contract' && c.age >= R.AGE) return 'unread';
    return null;
  }
  // roomOn(c, chain) -> dollars one order can take on that chain (the store already has this)
  function opening(page, coins, roomOn, tab = 'day', limit = 5) {
    const chain = CHAINS.includes(page), home = page === 'home', meme = isMemePage(page);
    const lands = c => chain ? page : c.home;
    const room = c => roomOn(c, lands(c)) || 0;
    const poolMin = home ? 1e6 : SMALL.has(page) ? 25e4 : 5e5, volMin = home ? 1e7 : meme || SMALL.has(page) ? 2e6 : 3e6;
    const trades = c => (c.dex >= R.TRADE_DEX && room(c) >= R.TRADE_ROOM) || (c.dex >= R.DEEP_DEX && room(c) >= R.DEEP_ROOM);
    const nearly = c => c.dex >= R.FILL_DEX && room(c) >= R.FILL_ROOM;
    const pool = coins.filter(c => c.px != null && c.sale && !c.stock && !c.hp && !c.fails && !stable(c) && c.aisle !== 'wrapped' && c.vol > 0 && (c.line || c.days >= 7) && /^[\x20-\x7e]+$/.test(c.sym || '')
      && (home || c.cats.includes(page)) && c.pool >= poolMin && status(c, page)
      && c.age >= (c.meme ? R.MEME_AGE : R.AGE) && (c.holders == null || c.holders >= R.HOLDERS) && !(c.top10 > 100) && !c.badTop && !(c.d30 <= R.CRASH)
      && (page !== 'gaming' || (c.aisle === 'gaming_nft' && !c.cats.includes('depin'))) && (trades(c) || nearly(c)));
    const local = c => c.home === page && (NETWORK[c.id] || c.home) === page;
    const out = [], slot = [];
    const add = (list, why, max = limit) => { for (const c of list) { if (out.length >= max) return; if (chain && out.length < 5 && c.bps === 100 && out.some(q=>q.bps===100)) continue;
      if (out.some(q => q.sym.toUpperCase() === c.sym.toUpperCase())) continue; out.push(c); slot.push(why); } };
    const up = i => { if (i > 0) { out.unshift(...out.splice(i, 1)); slot.unshift(...slot.splice(i, 1)); } };
    const good = pool.filter(trades), hot = c => c.d1 >= 1 && c.vol >= volMin && (meme || pace(c) >= 1);
    const score = c => meme ? lvol(c) * mom(c, 10) : Math.max(1, pace(c)) * lvol(c) * mom(c, 4), byScore = (a, b) => score(b) - score(a) || byVol(a, b);
    const cur = list => list.slice();
    const mkt = coins.filter(c => c.on && !c.stock && !stable(c) && c.d1 != null).map(c => c.d1).sort((a, b) => a - b), floor = Math.min(R.FLAT, (mkt[mkt.length >> 1] ?? 0) - R.LAG);
    if (tab !== 'day') {
      // 7D, 30D and the short meme windows keep their Pass 7 order; only the gate above is new
      const w = { m5: 'm5', h1: 'h1', h6: 'h6' }[tab], key = tab === 'week' ? c => c.x7 : tab === 'month' ? c => c.v30 : c => Math.min(c['pace_' + w] || 0, 2.5) * lvol(c) * mom(c, 10);
      const pass = tab === 'week' ? c => c.x7 >= 1.15 : tab === 'month' ? c => c.v30 > 0 : c => c['pace_' + w] >= 1.1 && c['usd_' + w] >= 5e3;
      const own = chain ? good.filter(local) : good, more = chain ? good.filter(c => !local(c)) : [];
      for (const l of [own, more]) { add(l.filter(c => c.d1 >= 1 && c.vol >= volMin && pass(c)).sort((a, b) => key(b) - key(a) || byVol(a, b)), 'mover'); add(l.filter(c => c.d1 >= 1).sort(byVol), 'volume'); }
      add((chain ? pool.filter(local) : pool).filter(c => c.d1 >= 0.5).sort(byVol), 'fill'); add(good.sort(home ? byCap : byVol), 'fill', home ? 5 : R.MIN_TILES);
    } else if (home || meme) {
      add(cur(good).filter(hot).sort(byScore), 'mover');
      add(cur(good).filter(c => c.d1 >= 1 && meme).sort(byVol), 'volume');
      add(cur(good).sort(home ? byCap : byVol), home ? 'largest' : 'volume');
    } else {
      const own = chain ? good.filter(local) : good, more = chain ? good.filter(c => !local(c)) : [];
      if (chain) add(own.filter(c => NETWORK[c.id] === page), 'network', 1);
      const lead = own.filter(c => status(c, page) !== 'unread' && (page !== 'rwa' || c.backed));
      add(lead.filter(c => page === 'rwa' || c.d1 > floor).sort(byCap), 'leader', 2);
      add(own.filter(hot).sort(byScore), 'mover'); add(own.filter(c => c.d1 >= 1).sort(byVol), 'volume');
      add(more.filter(hot).sort(byScore), 'mover'); add(more.filter(c => c.d1 >= 1).sort(byVol), 'volume');
      add((chain ? pool.filter(local) : pool).filter(c => c.d1 >= 0.5).sort(byVol), 'fill');
      add(good.sort(byVol), 'fill', R.MIN_TILES);
      // First tile: if the first leader is not up 1% and the second is, swap them
      if (page !== 'rwa' && slot[1] === 'leader' && !(out[0].d1 >= 1) && out[1].d1 >= 1) up(1);
    }
    // On every tab, an unread coin gives up the first tile to the next checked coin: one that is up if there is one
    if (out.length && status(out[0], page) === 'unread') {
      const checked = c => status(c, page) !== 'unread', i = out.findIndex(c => checked(c) && c.d1 > 0);
      up(i > 0 ? i : out.findIndex(checked));
    }
    // Once the opening is selected the full board may still list other memes.
    if(chain && limit>5 && out.length>=5) add(good.filter(c=>c.bps===100).sort(byScore),'volume');
    return { list: out, slot, status: out.map(c => status(c, page)) };
  }
  const api = { opening, status, blocked, R, pace, CHAINS };
  if (typeof module !== 'undefined') module.exports = api; else root.WRank9 = api;
})(typeof window !== 'undefined' ? window : globalThis);
