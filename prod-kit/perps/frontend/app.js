import { html as h, svg, render, nothing } from 'lit-html';
import { unsafeSVG } from 'lit-html/directives/unsafe-svg.js';
import { draw, clock, format } from './chart.js';
import { quote, tokenCap, suggestion, cfg, sign, funding } from '../backend/risk.ts';
import { issue, newPool } from '../backend/rewards.ts';
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDownRight,
  Trophy,
  ChartCandlestick,
  Layers,
  Wallet,
  Search,
  Sun,
  Moon,
  Settings2,
  X,
  Check,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Info,
  History,
  SlidersHorizontal,
  Activity,
  BookOpen,
  ChartSpline,
  ArrowLeft,
  Star,
  Copy,
  Medal,
  Timer,
  RefreshCw,
  BarChart3,
  CircleHelp,
  ShoppingCart,
  Zap,
  ShieldCheck,
  Plus,
  Minus,
  TrendingUp,
  TrendingDown,
  ChartNoAxesCombined,
  UserRound,
  Clock3,
  RotateCcw,
  CircleDot,
} from 'lucide';
const icons = {
  ArrowRight,
  ArrowUpRight,
  ArrowDownRight,
  Trophy,
  ChartCandlestick,
  Layers,
  Wallet,
  Search,
  Sun,
  Moon,
  Settings2,
  X,
  Check,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Info,
  History,
  SlidersHorizontal,
  Activity,
  BookOpen,
  ChartSpline,
  ArrowLeft,
  Star,
  Copy,
  Medal,
  Timer,
  RefreshCw,
  BarChart3,
  CircleHelp,
  ShoppingCart,
  Zap,
  ShieldCheck,
  Plus,
  Minus,
  TrendingUp,
  TrendingDown,
  ChartNoAxesCombined,
  UserRound,
  Clock3,
  RotateCcw,
  CircleDot,
};
const icon = (k, s = 18) =>
  h`<svg width=${s} height=${s} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${unsafeSVG(
    icons[k]
      .map(
        ([tag, attrs]) =>
          '<' +
          tag +
          ' ' +
          Object.entries(attrs)
            .map(([k, v]) => k + '="' + v + '"')
            .join(' ') +
          '/>',
      )
      .join(''),
  )}</svg>`;
const usd = (x, n = 2) => (x === null ? '—' : (x < 0 ? '−' : '') + '$' + format(Math.abs(x), n)),
  lol = (x) => Number(x).toLocaleString('en-US', { maximumFractionDigits: 6 }) + ' LOL';
const micro = (n) => BigInt(Math.round(n * 1e6)),
  dec = (n) => Number(n) / 1e6;
const names = ['VOL', 'iVOL', 'BULL', 'iBULL', 'BEAR', 'iBEAR'];
const descriptions = {
  VOL: ['Bitcoin', 'Targets six times the opposite of Bitcoin’s move. The vault holds a cash reserve.'],
  iVOL: [
    'Bitcoin',
    'Targets six times Bitcoin’s exposure in the same direction. The vault holds a cash reserve.',
  ],
  BULL: [
    'Bitcoin + HYPE',
    'Targets three times the exposure of a Bitcoin and HYPE basket in the same direction.',
  ],
  iBULL: ['Bitcoin + HYPE', 'Targets three times the opposite exposure of a Bitcoin and HYPE basket.'],
  BEAR: [
    'BTC + ETH + SOL',
    'Targets about twice the opposite exposure of a Bitcoin, Ether and Solana basket.',
  ],
  iBEAR: [
    'BTC + ETH + SOL',
    'Targets about twice the exposure of an equal mix of Bitcoin, Ether and Solana in the same direction.',
  ],
};
const levs = [1, 2, 5, 10, 20];
const dir = (s) => (s === 'UP' ? 'Long' : s === 'DOWN' ? 'Short' : 'Flat');
const colors = ['#234DCA', '#6535BE', '#0C6C5F', '#A1245A', '#4D479E', '#096879'];
function emblem(sym, size = 40) {
  const i = names.indexOf(sym);
  if (sym === 'BTC')
    return h`<span class="btc" style="width:${size}px;height:${size}px;font-size:${size * 0.64}px"><b>₿</b></span>`;
  return h`<svg aria-hidden="true" viewBox="0 0 48 48" width=${size} height=${size}><circle cx="24" cy="24" r="23" fill=${colors[i]}/><g transform=${i % 2 ? 'rotate(180 24 24)' : ''} fill="none" stroke="white" stroke-width="3.1" stroke-linejoin="round" stroke-linecap="round">
 ${i < 2 ? svg`<path d="m10 17 7 15 7-15 7 15 7-15M21 11h6"/>` : i < 4 ? svg`<path d="m12 24 12-10 12 10M12 33l12-10 12 10"/>` : svg`<path d="m12 18 12 10 12-10M12 26l12 10 12-10M19 13h10"/>`}</g></svg>`;
}
const pretty = {
  RATE_LIMIT: 'Wait a second between orders. Limit of 30 per minute.',
  CAP_OI: 'This order exceeds the remaining capacity.',
  CAP_NET: 'The net exposure limit has been reached.',
  INSUFFICIENT_CASH: 'Reduce the amount to fit the available cash.',
  ORDER_PENDING: 'Cancel the open order or wait for it to fill.',
  CLOSE_FIRST: 'Close the cross position and cancel open orders first.',
  DAILY_LOSS_LIMIT: 'Daily loss limit reached. Opens resume at 00:00 UTC.',
  PAUSED_PRICE: 'Waiting for a fresh quote. Fills are paused.',
  INVALID_STOP: 'Place the stop on the loss side of entry.',
  INVALID_TAKE: 'Check the target against your entry.',
  VAULT_CAP: 'Amount exceeds the remaining vault limit.',
  INVALID_BODY: 'Check amounts and decimal places.',
  LIVE_DISABLED: 'Buying opens soon.',
  STORAGE_PAUSED: 'Saving paused. No new orders until recovery.',
};
const pathFor = (tab, symbol) =>
  tab === 'tokens' ? '/perp-tokens/' + symbol + '/' : tab === 'leaders' ? '/perps/leaderboard/' : '/perps/';
export function parseRoute(path) {
  const p = path.replace(/^#/, '').split('?')[0].split('/').filter(Boolean);
  const tokens = p[0] === 'perp-tokens' || p[1] === 'tokens' || (p[0] === 'coin' && p[1]?.startsWith('pt-'));
  const name = p.at(-1)?.toLowerCase().replace(/^pt-/, '');
  return {
    tab: tokens ? 'tokens' : p[1] === 'leaderboard' || path.includes('tab=leaders') ? 'leaders' : 'trade',
    symbol: names.find((s) => s.toLowerCase() === name) || 'VOL',
  };
}
export function mountPerps(host, opt = {}) {
  const root = host.shadowRoot || host.attachShadow({ mode: 'open' });
  const base = opt.assets || '/lane2/',
    api = opt.api || '/v1';
  const storage = (k, d) => {
    try {
      return localStorage.getItem('wl2-' + k) || d;
    } catch {
      return d;
    }
  };
  const remember = (k, v) => {
    try {
      localStorage.setItem('wl2-' + k, v);
    } catch {}
  };
  let { tab, symbol } = parseRoute(opt.route || location.hash || location.pathname);
  let theme =
    opt.theme || storage('theme', matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
  let state = null,
    ws = null,
    disposed = false,
    offline = true,
    problem = '',
    retry,
    tape = [],
    vaults = null;
  let unsubscribe;
  let lastReceived = performance.now();
  let sheet = '',
    query = '',
    selected = null,
    period = 'weekly',
    accountTab = opt.route?.includes('/funding') ? 'Funding History' : 'Positions',
    frame = 15,
    indicator = storage('indicator', 'Volume'),
    line = false,
    depth = false,
    cursor = null;
  let side = 'UP',
    leverage = 5,
    mode = 'isolated',
    amount = '250',
    kind = 'Market',
    limit = '',
    stop = '',
    take = '',
    advanced = false,
    win = '7D',
    size = '100';
  let busy = false,
    toast = '',
    toastTimeout,
    latest = '',
    settings,
    chart = null,
    loading = false,
    pendingOrder = '',
    connected = false;
  const img = (file, s = 24) => h`<img src=${base + file + '.svg'} width=${s} height=${s} alt="">`;
  const coin = (s = 22) => img('lol-coin', s);
  const $ = (s) => root.querySelector(s);
  function notify(s, good = false) {
    toast = s;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast = '';
      paint();
    }, 4200);
    if (good && state?.account.settings.sound)
      try {
        const ac = new AudioContext(),
          o = ac.createOscillator(),
          g = ac.createGain();
        o.connect(g);
        g.connect(ac.destination);
        o.frequency.value = 630;
        g.gain.value = 0.05;
        g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.14);
        o.start();
        o.stop(ac.currentTime + 0.15);
        o.onended = () => ac.close();
      } catch {}
    paint();
  }
  const message = (code) => pretty[code] || code.replaceAll('_', ' ').toLowerCase();
  async function request(url, method = 'GET', body) {
    if (opt.local) return opt.local.request(url, method, body);
    const r = await fetch(api + url, {
      method,
      credentials: 'same-origin',
      headers: {
        'X-WL-Demo': '1',
        ...(body ? { 'Content-Type': 'application/json' } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    const d = await r.json();
    if (!r.ok) throw Error(d.error);
    return d;
  }
  function apply(data) {
    if (disposed || (state && state.seq > data.seq)) return;
    const m = data.market,
      a = data.account,
      last = a.fills[0];
    const old = state?.market;
    state = data;
    opt.onCapacity?.({ ...data.vol, heldUsd: a.holdings.VOL || 0 });
    if (
      old &&
      m.at !== old.at &&
      m.source === old.source &&
      m.at > 0 &&
      data.status.paused !== 'PAUSED_PRICE'
    ) {
      const at = Math.floor(m.at / 1000 / frame) * frame,
        r = tape.at(-1),
        z = [...m.bids, ...m.asks].reduce((n, x) => n + x[1], 0);
      if (!r || at > r[0]) {
        tape.push([at, m.mid, m.mid, m.mid, m.mid, z, m.rate, m.volume]);
        if (tape.length > 150) tape.shift();
      } else if (r[0] === at) {
        r[2] = Math.max(r[2], m.mid);
        r[3] = Math.min(r[3], m.mid);
        r[4] = m.mid;
        r[5] = z;
        r[6] = m.rate;
        r[7] += m.volume;
      }
    }
    if (last && last.id !== latest && old) {
      const group = a.fills
          .slice(
            0,
            a.fills.some((x) => x.id === latest) ? a.fills.findIndex((x) => x.id === latest) : a.fills.length,
          )
          .filter((x) => x.at === last.at),
        fee = group.reduce((s, x) => s + x.fee, 0),
        rebate = group.reduce((s, x) => s + x.lol, 0);
      notify(
        (group.length > 1 ? 'Flipped to ' + last.event : last.event) +
          ' · ' +
          usd(fee) +
          ' fee' +
          (rebate ? ' · +' + lol(rebate) : '') +
          ' · Demo',
        true,
      );
    }
    latest = last?.id || '';
    const order = a.orders.find((o) => o.clientOrderId === pendingOrder);
    if (order && order.status !== 'open') {
      if (order.code) notify(message(order.code));
      pendingOrder = '';
    }
    paint();
  }
  async function candles() {
    const sec = frame;
    try {
      const rows = await request('/candles?seconds=' + sec);
      if (sec === frame) {
        tape = rows;
        paint();
      }
    } catch (e) {
      notify(message(e.message));
    }
  }
  async function connect() {
    if (disposed || loading) return;
    loading = true;
    try {
      const referral = new URLSearchParams(location.search).get('ref');
      const data = await request('/paper/session', 'POST', referral ? { referrer: referral } : {});
      if (disposed) return;
      if (!connected) leverage = data.account.settings.leverage;
      if (!connected && /\/(funding|positions)\b/.test(opt.route || ''))
        setTimeout(() => {
          if (!disposed) showAccount(accountTab);
        }, 240);
      connected = true;
      problem = '';
      apply(data);
      candles();
      if (opt.local) {
        unsubscribe = opt.local.subscribe((frame) => {
          lastReceived = performance.now();
          offline = false;
          apply(frame);
        });
        return;
      }
      const url = new URL(api + '/ws', location.href);
      url.protocol = url.protocol === 'https:' ? 'wss:' : 'ws:';
      ws = new WebSocket(url);
      ws.onmessage = (e) => {
        lastReceived = performance.now();
        offline = false;
        apply(JSON.parse(e.data));
      };
      ws.onclose = () => {
        offline = true;
        paint();
        if (!disposed) retry = setTimeout(connect, 1700);
      };
    } catch (e) {
      problem = message(e.message);
      paint();
      if (!disposed) retry = setTimeout(connect, 3200);
    } finally {
      loading = false;
    }
  }
  async function run(fn) {
    if (busy) return;
    busy = true;
    paint();
    try {
      await fn();
    } catch (e) {
      notify(message(e.message));
    } finally {
      busy = false;
      paint();
    }
  }
  function go(next, sym = symbol, pop = false) {
    clearTimeout(toastTimeout);
    toast = '';
    tab = next;
    symbol = sym;
    sheet = '';
    cursor = null;
    query = '';
    size = '100';
    const path = pathFor(next, sym);
    if (!pop) {
      if (opt.navigate) opt.navigate(path);
      else history.pushState({}, '', path);
    }
    window.scrollTo(0, 0);
    paint();
  }
  function onpop() {
    let p = parseRoute(location.hash || location.pathname);
    go(p.tab, p.symbol, true);
  }
  function open(name) {
    query = '';
    sheet = name;
    if (name === 'settings') settings = { ...state.account.settings };
    paint();
    queueMicrotask(() => {
      const modal = $('dialog');
      if (modal && !modal.open) modal.showModal();
      if (name === 'search') $('#search')?.focus();
    });
  }
  function close() {
    sheet = '';
    paint();
  }
  function key(e) {
    if (!state || disposed) return;
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      open('search');
    }
  }
  function toggle() {
    theme = theme === 'dark' ? 'light' : 'dark';
    remember('theme', theme);
    opt.onTheme?.(theme);
    paint();
  }
  function order(flat = false) {
    const clientOrderId = crypto.randomUUID();
    return run(async () => {
      const input = flat
        ? {}
        : {
            leverage,
            amount: Number(amount),
            mode,
            ...(kind === 'Limit' ? { limit: Number(limit) } : {}),
            ...(advanced && stop ? { stop: Number(stop) } : {}),
            ...(advanced && take ? { take: Number(take) } : {}),
          };
      pendingOrder = clientOrderId;
      const r = await request('/orders', 'POST', {
        book: 'paper',
        clientOrderId,
        action: flat ? 'FLAT' : side,
        ...input,
      });
      if (r.status === 'noop') notify('Already ' + dir(r.action).toLowerCase() + '. No fee charged.');
      if (r.limit) accountTab = 'Open Orders';
      else accountTab = 'Positions';
      if (r.status === 'open') notify(r.limit ? 'Limit order placed · Demo' : 'Order queued · Demo');
    });
  }
  const nav = (k, i, label) =>
    h`<button class="nav" aria-current=${tab === k ? 'page' : 'false'} @click=${() => go(k)}>${icon(i, 18)}${label}</button>`;
  function header(a, m) {
    return h`${
      opt.embedded
        ? nothing
        : h`<header><div class="wrap head">
 <button class="brand" aria-label="world.lol home" @click=${() => (opt.home ? opt.home() : go('trade'))}><img alt="world.lol" width="115" src=${base + 'world-lol-wordmark-dark.svg'}></button>
 <button class="search" aria-label="Search markets" @click=${() => open('search')}>${icon('Search', 19)}<span>Search perps and Perp Tokens</span><kbd>⌘ K</kbd></button>
 <button aria-label="LOL rewards" class="points" @click=${() => open('rewards')}>${coin(24)}<span>${lol(a.lol)}</span></button>
 <button class="wallet" @click=${() => open('account')}>${icon('Wallet')} Demo <b>${usd(a.balance, 0)}</b></button>
 <button class="theme" aria-label="Switch theme" @click=${toggle}>${icon(theme === 'light' ? 'Moon' : 'Sun', 21)}</button>
 </div></header>`
    }
 <div class="sub"><div class="wrap row">
 <nav>${nav('trade', 'ChartCandlestick', 'Perps')}${nav('tokens', 'Layers', 'Perp Tokens')}${nav('leaders', 'Trophy', 'Leaderboard')}</nav>
 <div class="row status"><i class=${offline ? 'off' : ''}></i>Demo · ${offline ? 'Reconnecting' : m.source === 'Demo' ? 'Simulated feed' : 'Hyperliquid feed'}</div>
 ${opt.embedded ? h`<button class="round deskBalance" aria-label="Demo wallet" @click=${() => open('account')}>${icon('Wallet', 16)}<span>Paper ${usd(a.balance)} · ${lol(a.lol)}</span></button><button class="round" aria-label="Switch theme"  @click=${toggle}>${icon(theme === 'light' ? 'Moon' : 'Sun')}</button>` : nothing}
 </div></div>`;
  }
  const pair = (name, val, cls = '') => h`<div class="pair ${cls}"><span>${name}</span><b>${val}</b></div>`;
  const choice = (active, fn, options, fmt = (v) => v, cls = '') =>
    h`<div class="choice ${cls}">${options.map(
      (v) =>
        h`<button aria-pressed=${active === v} @click=${() => {
          fn(v);
          paint();
        }}>${fmt(v)}</button>`,
    )}</div>`;
  function input(label, v, set, unit = 'USD') {
    return h`<label class="input"><span>${label}</span><input inputmode="decimal" aria-label=${label} autocomplete="off" .value=${v} @input=${(
      e,
    ) => {
      set(e.target.value);
      paint();
    }}><b>${unit}</b></label>`;
  }
  function canvas(nav = false) {
    return h`<canvas aria-label=${nav ? 'Observed hourly NAV in USD' : 'BTC chart in USD'} role="img" @pointermove=${(
      e,
    ) => {
      cursor = e.offsetX;
      plot();
    }} @pointerleave=${() => {
      cursor = null;
      plot();
    }}></canvas>`;
  }
  function plot() {
    if (!chart || !state) return;
    if (tab === 'tokens' && vaults) {
      const data = [
          ...vaults[symbol].history,
          [Date.parse(vaults[symbol].asOfIso) / 1000, vaults[symbol].navPerShareUsd],
        ],
        cut = data.at(-1)[0] - parseInt(win) * 86400;
      draw(
        chart,
        data.filter((v) => v[0] >= cut),
        { nav: true, cursor, window: win, indicator: '' },
      );
    } else if (tab === 'trade') draw(chart, tape, { line, indicator, cursor });
  }
  function book(m) {
    return h`<aside class="book"><div class="row between"><b>Order book</b><small>BTC</small></div><div class="row between muted"><small>Price · USD</small><small>Size</small></div>
 ${[m.asks.slice().reverse(), m.bids].map((list, k) => h`${k ? h`<strong>${usd(m.mid)}</strong>` : nothing}${list.map(([px, size]) => h`<div class="level ${k ? 'bid' : 'ask'}" style="--depth:${(size / Math.max(...list.map((v) => v[1]))) * 100}%"><b>${format(px)}</b>${format(size, 4)}</div>`)}`)}
 </aside>`;
  }
  function market(m, s) {
    const mark = m.at ? usd(m.mark) : '—',
      rate = format(m.rate / 1e4, 4) + '%';
    return h`<section class="card market">
 <div class="quote row">${emblem('BTC', 44)}<div><h1>Bitcoin <small>BTC-PERP</small></h1><strong>${m.at ? usd(m.mid) : 'Waiting for feed'}</strong></div>
 <div class="metrics row">${pair('Mark price', mark, 'mark')}${pair('Funding / 1h', rate)}${pair('Next charge', new Date(Math.max(0, s.nextHour - state.seq)).toISOString().slice(14, 19), 'next')}</div></div>
 <div class="graph ${depth ? 'showBook' : ''}"><div class="chartblock">
 <div class="tools row between">
 ${choice(
   frame,
   (v) => {
     frame = v;
     tape = [];
     candles();
   },
   [5, 15, 30, 60],
   (v) => (v === 60 ? '1m' : v + 's'),
   'times',
 )}
 <div class="row">
 <button class="icon" aria-label="Switch chart type" @click=${() => {
   line = !line;
   paint();
 }}>${icon(line ? 'ChartCandlestick' : 'ChartSpline')}</button>
 <button class="icon indicator" aria-label="Indicators" @click=${() => open('indicators')}>${icon('SlidersHorizontal', 16)}<span>${indicator === 'None' ? 'Indicators' : indicator}</span></button>
 <button class="icon" aria-label="Order book" aria-pressed=${depth} @click=${() => {
   depth = !depth;
   paint();
 }}>${icon('BookOpen', 17)}<span>Book</span></button>
 </div></div>
 ${canvas()}<div class="smallFoot row between"><span>${m.source === 'Demo' ? 'Demo · Simulated BTC' : 'Demo · Hyperliquid BTC'} · UTC</span><button @click=${() => open('help')}>How perps work ${icon('CircleHelp', 15)}</button></div></div>
 ${depth ? book(m) : nothing}</div></section>`;
  }

  function ticket(a, m, s) {
    const p = a.position,
      opposite = p && p.side !== side,
      same = p && p.side === side;
    const price = kind === 'Limit' ? +limit : m.mid;
    let q = null,
      hold = null,
      fee = null,
      error = '';
    const closeFee = opposite ? p.size * 0.0025 : 0,
      free = opposite ? Math.max(0, a.balance - closeFee) : a.cash;
    try {
      if (!/^\d+(\.\d{0,2})?$/.test(amount) || +amount < 1)
        throw Error('Enter at least $1 with up to two decimals.');
      if (!(price > 0 && price <= 1e7)) throw Error('Enter a limit price.');
      const d = side === 'UP' ? 1 : -1;
      if (advanced && stop && !(+stop > 0 && d * (price - Number(stop)) > 0))
        throw Error(pretty.INVALID_STOP);
      if (advanced && take && !(+take > 0 && d * (Number(take) - price) > 0))
        throw Error(pretty.INVALID_TAKE);
      q = quote(micro(+amount), leverage, micro(price), side, mode, micro(free), micro(s.max));
      hold = dec(funding(q.size, side, BigInt(m.rate)));
      fee = dec(q.fee) + closeFee;
    } catch (e) {
      error = pretty[e.message] || e.message;
    }
    const pending = a.orders.find((o) => o.status === 'open');
    const button = pending
      ? 'View open order'
      : same
        ? 'View position'
        : (opposite ? 'Flip to ' : 'Open ') + dir(side).toLowerCase() + ' · Demo';
    const blocked = offline || (!!s.paused && s.paused !== 'PAUSED_HEDGE');
    return h`<section class="card ticket">
 <div class="row between"><h2>Trade BTC</h2><div class="row"><span class="pill">Demo</span><button class="icon" aria-label="Trading settings" @click=${() => open('settings')}>${icon('Settings2')}</button></div></div>
 <div class="sides">${choice(
   side,
   (v) => (side = v),
   ['UP', 'DOWN'],
   (s) => h`${icon(s === 'UP' ? 'TrendingUp' : 'TrendingDown', 17)} ${dir(s)}`,
 )}</div>
 <div class="row between type">${choice(
   kind,
   (v) => {
     kind = v;
     if (!limit) limit = m.mid.toFixed(2);
   },
   ['Market', 'Limit'],
 )}
 ${choice(
   mode,
   (v) => (mode = v),
   ['isolated', 'cross'],
   (v) => (v === 'isolated' ? 'Isolated' : 'Cross'),
 )}</div>
 ${kind === 'Limit' ? input('Limit price', limit, (v) => (limit = v)) : nothing}
 ${input('Margin', amount, (v) => (amount = v))}
 <div class="row between preset"><span>Available <b>${usd(free)}</b></span>${[5, 10, 25, 100].map(
   (n) =>
     h`<button @click=${() => {
       amount = (Math.floor(free * n) / 100).toFixed(2);
       paint();
     }}>${n === 100 ? 'Max' : n + '%'}</button>`,
 )}</div>
 <div class="row between leverage"><b>Leverage</b>${choice(
   leverage,
   (v) => {
     leverage = v;
     run(async () => request('/account/settings', 'PUT', { ...a.settings, leverage: v }));
   },
   levs,
   (v) => v + '×',
 )}</div>
 <div class="row between exits"><button aria-expanded=${advanced} @click=${() => {
   advanced = !advanced;
   paint();
 }}>${icon(advanced ? 'Minus' : 'Plus', 15)} Stop loss / target</button><button aria-label="Margin rules" @click=${() => open('help')}>${mode === 'cross' ? 'All cash at risk' : 'Margin at risk'} ${icon('Info', 14)}</button></div>
 ${advanced ? h`${input('Stop loss', stop, (v) => (stop = v))}${input('Target exit', take, (v) => (take = v))}` : nothing}
 <div class="calc">${pair('Position size', q ? usd(dec(q.size)) : '—')}${pair('Est. liquidation', q ? (q.liq ? usd(dec(q.liq)) : 'No positive level') : '—')}
 ${pair('Trade fee', usd(fee))}${pair('Est. hourly cost', usd(hold, 4))}</div>
 ${q?.capped ? h`<small>Size capped at ${usd(s.max)} · ${format(q.effective, 2)}× effective</small>` : nothing}
 ${error && !pending && !same ? h`<small class="error">${error}</small>` : nothing}
 <button class="cta" ?disabled=${busy || (!pending && !same && (!!error || blocked))} @click=${() => (pending || same ? showAccount(pending ? 'Open Orders' : 'Positions') : order())}>${button} ${icon('ArrowRight', 18)}</button>
 <div class="row reward">${coin(18)} ${fee === null ? 'LOL fee rebate' : lol(dec(issue(newPool(), micro(fee)).buyer)) + ' estimated rebate'} <button aria-label="LOL rules" @click=${() => open('rewards')}>${icon('CircleHelp', 14)}</button></div>
 <small class="micro">${opposite ? 'Closes your current position first. Both fees included.' : 'Leverage can use up all collateral. Paper trades only.'}</small>
 </section>`;
  }
  function showAccount(k) {
    accountTab = k;
    paint();
    $('.account')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  function account(a, s) {
    const p = a.position,
      orders = a.orders.filter((o) => o.status === 'open');
    const risk = p?.risk || 0;
    const empty = (title, sub) =>
      h`<div class="empty">${icon('Activity', 24)}<div><b>${title}</b><small>${sub}</small></div></div>`;
    return h`<section class="card account">
 <div class="tabs">${['Positions', 'Open Orders', 'Funding History', 'Fills'].map(
   (v, i) =>
     h`<button aria-pressed=${accountTab === v} @click=${() => {
       accountTab = v;
       paint();
     }}>${v}${i < 2 ? h`<em>${i ? orders.length : +!!p}</em>` : nothing}</button>`,
 )}</div>
 ${
   accountTab === 'Positions'
     ? h`<div class="position">
 ${
   p
     ? h`<div class="row between"><div class="row">${emblem('BTC', 32)}<div><b>BTC · ${dir(p.side)} ${p.leverage}×</b><small>${p.mode} · ${format(p.sats / 1e8, 8)} BTC</small></div></div><button class="flat" @click=${() => order(true)} ?disabled=${busy || offline || !!orders.length || s.paused === 'PAUSED_PRICE'}>Close · Flat</button></div>
 <div class="values">${pair('Entry', usd(p.entry))}${pair('Open P/L', usd(p.pnl))}${pair('Margin', usd(p.margin))}${pair('Liquidation', p.liq ? usd(p.liq) : '—')}${pair('Close fee', usd(p.size * 0.0025))}${pair('Hourly cost', usd(p.hold, 4))}
 ${p.stop ? pair('Stop', usd(p.stop)) : nothing}${p.take ? pair('Target', usd(p.take)) : nothing}</div>`
     : empty('No open positions', 'A filled BTC order will appear here.')
 }
 <div class="risk"><div class="row between"><b>Liquidation risk</b><small>${p ? format(risk, 1) + '% · Maintenance / equity' : 'No exposure'}</small></div><meter min="0" max="100" value=${risk} aria-label="Liquidation risk"></meter></div>
 </div>`
     : accountTab === 'Open Orders'
       ? orders.length
         ? orders.map(
             (o) =>
               h`<div class="item"><div><b>BTC · ${dir(o.action)}</b><small>${o.limit ? 'Limit ' + usd(o.limit) : 'Market'} · ${usd(o.amount)} margin</small></div><button class="flat" @click=${() =>
                 run(async () => {
                   await request('/orders/' + o.clientOrderId, 'DELETE');
                   notify('Order cancelled');
                 })}>Cancel</button></div>`,
           )
         : empty('No open orders', 'Unfilled market and limit orders appear here.')
       : accountTab === 'Funding History'
         ? a.funding.length
           ? a.funding.map(
               (f) =>
                 h`<div class="item"><span>${new Date(f.hour * 3600000).toISOString().slice(0, 13)}:00 UTC</span>${format(f.rate / 1e4, 4)}% <b>${usd(f.amount, 6)}</b></div>`,
             )
           : empty(
               'No hourly charges yet',
               'Only positions open on the hour are charged. Next check at ' +
                 clock(s.nextHour / 1000) +
                 ' UTC.',
             )
         : a.fills.length
           ? a.fills.map(
               (f) =>
                 h`<div class="item"><div><b>${f.event} · ${usd(f.amount)}</b><small>${clock(f.at / 1000)} UTC · ${usd(f.price, f.price < 10 ? 5 : 2)}</small></div><div><b>${lol(f.lol)}</b><small>${usd(f.fee, 4)} fee</small></div></div>`,
             )
           : empty('No fills yet', 'Completed Demo orders appear here.')
 }
 </section>`;
  }
  function trade(a, m, s) {
    return h`<div class="grid">${market(m, s)}${ticket(a, m, s)}${account(a, s)}
 <button class="card bridge" @click=${() => go('tokens', 'VOL')}><div class="row icons">${names.slice(0, 3).map((k) => emblem(k, 34))}</div><div><h3>Explore Perp Tokens</h3><small>Six Ensemble vaults · BTC, ETH, SOL and HYPE</small></div>${icon('ArrowRight', 21)}</button></div>
 <div class="foot row between"><div>Book capacity · ${usd(s.oi, 0)} of ${usd(s.cap, 0)} <meter min="0" max=${s.cap || 1} value=${s.oi} aria-label="Book capacity"></meter></div><button @click=${() => open('account')}>Fees paid ${usd(a.fees)} · ${lol(a.lol)} ${icon('ChevronRight', 16)}</button></div>
 ${opt.embedded ? h`<a class="moreMarkets" href="#/perps?tab=markets">More markets · separate Demo balance ${icon('ArrowRight', 16)}</a>` : nothing}
 <p class="disclosure">Demo only. The simulated house takes the other side of each trade. No wallet, funds or real rewards.</p>`;
  }
  function leaderboard(a) {
    const board = state.boards[period],
      you = board.rows.find((r) => r.mine);
    return h`<section class="board">
 <div class="boardHeading row between"><h1>Trader leaderboard</h1>${choice(
   period,
   (k) => (period = k),
   ['daily', 'weekly', 'season'],
   (v) => v[0].toUpperCase() + v.slice(1),
 )}</div>
 <div class="podium">
 <div class="pool"><div class="row">${coin(40)}<div><small>Demo prize pool</small><strong>${lol(board.pool)}</strong></div></div><button @click=${() => open('rules')}>Prize rules ${icon('CircleHelp', 15)}</button></div>
 ${board.tiers.map((v, i) => h`<div class="tier"><div class="rank">${icon(i ? 'Medal' : 'Trophy', 21)} ${['1st', '2nd', '3rd', '4–10'][i]}</div><b>${lol(Math.floor(v * 100) / 100)}</b>${i === 3 ? h`<small>each</small>` : nothing}</div>`)}
 </div><p>Demo standings · Includes simulated traders. Your rank is <b>#${you?.rank}</b>. ${you?.trades} of 20 qualifying trades. No payouts.</p>
 <section class="card standings"><div class="standing captions"><span>Rank</span><span>Trader</span><span>Position</span><span>Trades</span><span>Prize status</span><span></span></div>
 ${board.rows.map(
   (r, i) => h`<button class="standing ${r.mine ? 'mine' : ''}" @click=${() => {
     selected = r;
     open('inspect');
   }}>
 <b>${r.rank} <small class=${r.delta > 0 ? 'up' : r.delta < 0 ? 'down' : ''}>${r.delta ? (r.delta > 0 ? '↑' : '↓') + Math.abs(r.delta) : '–'}</small></b>
 <div class="row"><span class="avatar" style="background:${colors[(r.name.charCodeAt(0) + r.name.length) % 6]}">${r.name
   .split(' ')
   .map((x) => x[0])
   .join('')}</span><b>${r.name}</b></div>
 <span>${r.position ? dir(r.position.side) + ' ' + r.position.leverage + '×' : r.mine ? (a.position ? dir(a.position.side) : 'Flat') : 'Private'}</span>
 <span>${r.trades}</span><span>${r.eligible ? 'Eligible' : 'Qualifying'}</span>${icon('ChevronRight', 16)}
 </button>`,
 )}
 </section></section>`;
  }
  function tokens(a) {
    if (!vaults) return h`<p aria-live="polite">Loading Ensemble observations…</p>`;
    const linked = opt.holdings?.() || {};
    const btcUsd = Math.max(0, Number(linked.btcUsd) || a.settings.btcUsd);
    const reserved = Math.max(0, Number(linked.volInCart) || 0);
    const v = vaults[symbol],
      held = a.holdings[symbol] || 0;
    const checkedSize =
      state.vol.source === 'verified' &&
      (Date.now() < state.vol.observedAtMs || Date.now() - state.vol.observedAtMs > 60000)
        ? 0
        : state.vol.sizeUsd;
    const availableSize = symbol === 'VOL' ? checkedSize : v.vaultSizeUsd;
    const cap = dec(tokenCap(micro(availableSize), micro(held + (symbol === 'VOL' ? reserved : 0))));
    const qty = Number(size),
      valid = /^\d+(\.\d{0,2})?$/.test(size) && qty >= 1 && qty <= cap && qty <= a.cash;
    const hedge =
      offline || linked.ownsVol
        ? 0
        : dec(suggestion(micro(btcUsd), micro(checkedSize), micro((a.holdings.VOL || 0) + reserved)));
    const fee = valid ? Math.ceil(Math.round(qty * 1e6) * 0.0025) / 1e6 : 0;
    const blocked = a.position?.mode === 'cross' || a.orders.some((o) => o.status === 'open');
    return h`<div class="picker">${names.map((k) => h`<button aria-pressed=${symbol === k} @click=${() => go('tokens', k)}>${emblem(k, 32)}<div><b>${k}</b><small>${usd(vaults[k].vaultSizeUsd)}</small></div></button>`)}</div>
 <div class="tokenGrid">
 <section class="card navchart"><div class="row between"><div class="row">${emblem(symbol, 44)}<div><h1>${symbol}</h1><small>${{ VOL: '6× short', iVOL: '6× long', BULL: '3× long', iBULL: '3× short', BEAR: '2× short', iBEAR: '2× long' }[symbol]} · ${descriptions[symbol][0]}</small></div></div>${pair('Vault size', usd(v.vaultSizeUsd))}</div>
 <p>${descriptions[symbol][1]}</p>
 <div class="row between"><b>NAV ${usd(v.navPerShareUsd, 6)}</b>${choice(
   win,
   (x) => (win = x),
   ['1D', '7D', '30D'],
   (x) => x,
   'times',
 )}</div>
 ${canvas(true)}<small>Ensemble snapshot · Dec 25, 2026 · ${v.asOfIso.slice(11, 16)} UTC</small></section>
 <section class="card buy">
 <div class="row between"><h2>Buy ${symbol}</h2><small class="compactLimit">Max ${usd(cap, Number.isInteger(cap) ? 0 : 2)}</small><span class="pill">Demo</span></div>
 ${input('Spend', size, (v) => (size = v))}
 <div class="row between shortcuts"><small>Max ${usd(cap, Number.isInteger(cap) ? 0 : 2)}</small>${[
   25, 100, 250,
 ]
   .filter((x) => x <= cap)
   .map(
     (x) =>
       h`<button class="chip" @click=${() => {
         size = String(x);
         paint();
       }}>$${x}</button>`,
   )}</div>
 <div class="calc">${pair('Fee · 0.25%', valid ? usd(fee, 4) : '—')}${pair('Est. shares', valid ? format((qty - fee) / v.navPerShareUsd, 4) : '—')}</div>
 ${!availableSize ? h`<small class="error">VOL size unavailable. Orders paused.</small>` : blocked ? h`<small class="error">Close the cross position or cancel the open order first.</small>` : !valid ? h`<small class="error">Enter $1 to ${usd(Math.min(a.cash, cap))}.</small>` : nothing}
 <div class="buyActions">
 <button class="cta" ?disabled=${blocked || busy || !valid || offline} @click=${() =>
   run(async () => {
     await request('/perp-tokens', 'POST', {
       clientOrderId: crypto.randomUUID(),
       book: 'paper',
       amount: qty,
       symbol,
     });
   })}>Buy ${symbol} · Demo ${icon('ArrowRight')}</button>
 ${
   opt.addToCart
     ? h`<button class="flat cartAdd" aria-label=${'Add ' + symbol + ' to store cart'} ?disabled=${offline || busy || !/^\d+(\.\d{0,2})?$/.test(size) || qty < 10 || qty > cap}
        @click=${() => opt.addToCart(symbol, qty)}>${icon('ShoppingCart', 16)} Add to cart</button>`
     : nothing
 }
 </div>
 <small>Full loss possible. Buying opens soon.</small>
 </section><section class="card ticketBottom">${pair('Demo cash', usd(a.cash))}${pair('Purchased', usd(held))}${pair('Demo rebate', valid ? lol(dec(issue(newPool(), micro(fee)).buyer)) : '—')}
 </section>
 <div class="notes">
 ${
   hedge > 0
     ? h`<article class="card hedge"><h3>Hedge your BTC for a day or two</h3><p>${usd(btcUsd)} in Demo BTC · VOL can drift and lose value even if Bitcoin falls. ${state.vol.source === 'snapshot' ? 'Snapshot limit applies.' : 'Checked against current vault capacity.'}</p><button class="flat" @click=${() => {
         if (symbol !== 'VOL') go('tokens', 'VOL');
         size = String(hedge);
         paint();
         $('.buy')?.scrollIntoView({ block: 'center' });
       }}>Use ${usd(hedge, 0)} of VOL</button></article>`
     : nothing
 }
 <article class="card explain"><h3>Inside this Perp Token</h3>
 ${symbol === 'VOL' ? h`<p>VOL limit · ${!checkedSize ? 'No current observation. Purchases paused.' : state.vol.source === 'snapshot' ? 'Demo snapshot from Dec 25.' : 'Verified ' + new Date(state.vol.observedAtMs).toISOString().slice(11, 19) + ' UTC.'} The limit is one tenth of the observed vault size, rounded down to $10 and capped at $7,640. Paper buys and items in your cart reduce the room left.</p>` : nothing}
 ${opt.addToCart ? h`<p>Buy uses the separate Demo trading balance. Add to cart starts at $10 and uses the store checkout.</p>` : nothing}<p class="summaryRepeat">${descriptions[symbol][1]}</p><p>Each token represents a share of an Ensemble ERC-4626 vault. The vault holds perpetual contracts. Its net asset value (NAV) is the value of one share after costs.</p><p>Leverage changes as the vault rebalances. The vault can be liquidated, and redemptions can be delayed. Gaps in the chart mark missing observations.</p>
 <button class="flat" @click=${() => open('settings')}>Set Demo BTC holdings</button></article>
 <button class="text" @click=${() => go('trade')}>${icon('ArrowLeft')} Trade BTC perps</button>
 </div></div>`;
  }

  function drawer(a) {
    const titles = {
      account: 'Demo account',
      settings: 'Trading settings',
      help: 'How perps work',
      search: 'Find a market',
      indicators: 'Chart indicators',
      inspect: selected?.name,
      rules: 'Prize rules',
      rewards: 'LOL fee rebates',
    };
    const items = [
      ['BTC', 'Bitcoin perpetual'],
      ...names.map((k) => [k, descriptions[k][0] + ' · Perp Token']),
    ].filter((x) => x.join(' ').toLowerCase().includes(query.trim().toLowerCase()));
    const pos = selected?.position;
    function content() {
      switch (sheet) {
        case 'search':
          return h`<input type="search" id="search" aria-label="Find a market" .value=${query} @input=${(
            e,
          ) => {
            query = e.target.value;
            paint();
          }}>
 ${items.length ? items.map(([k, t]) => h`<button class="item" @click=${() => (k === 'BTC' ? go('trade') : go('tokens', k))}>${emblem(k, 36)}<div><b>${k}</b><small>${t}</small></div>${icon('ChevronRight')}</button>`) : h`<p>No matching markets. Try BTC or VOL.</p>`}`;
        case 'indicators':
          return h`<p>Choose an overlay or a lower panel. Times are UTC.</p>
 ${['Volume', 'MA', 'EMA', 'RSI', 'MACD', 'Bollinger', 'Funding', 'Depth', 'None'].map(
   (v, i) =>
     h`<button class="item" @click=${() => {
       indicator = v;
       remember('indicator', v);
       close();
     }}><div><b>${v}</b><small>${['BTC traded per candle', 'Simple average · 12', 'Exponential average · 12', 'Relative strength · 14', '12 / 26 with 9 signal', '20 candles · 2 deviations', 'Hourly rate · ppm', 'Top eight levels each side', 'Price only'][i]}</small></div>${indicator === v ? icon('Check') : nothing}</button>`,
 )}`;
        case 'account':
          return h`<p>${a.alias} · Paper funds only</p><div class="values">${pair('Perps equity', usd(a.balance))}${pair('Free cash', usd(a.cash))}${pair('Fees paid', usd(a.fees, 4))}${pair('LOL balance', lol(a.lol))}</div>
 <button class="flat" @click=${() => open('rewards')}>${coin(20)} View LOL rebates</button><h3>Perp Tokens</h3>${Object.keys(a.holdings).length ? Object.entries(a.holdings).map(([k, x]) => h`<button class="item" @click=${() => go('tokens', k)}>${emblem(k, 30)}<b>${k}</b> ${format(a.shares[k], 6)} shares · ${usd(x)} ${icon('ChevronRight')}</button>`) : h`<p>No Demo shares yet.</p>`}
 ${a.awards.map((v) => h`<p>${v.period} prize · ${lol(v.prize)}</p>`)}
 <button class="flat" @click=${() => open('settings')}>Trading settings</button>
 <p>Reset cash to $10,000 and restart qualification. Close positions and cancel orders first. Token purchases and fee history stay visible.</p>
 <button class="cta" ?disabled=${busy || !!a.position || a.orders.some((o) => o.status === 'open')} @click=${() =>
   run(async () => {
     await request('/paper/refill', 'POST', {});
     close();
     notify('Demo cash reset to $10,000');
   })}>${icon('RotateCcw')} Reset Demo cash</button>`;
        case 'settings':
          return h`<p>Set a daily loss limit to block new positions until midnight UTC. Zero turns the limit off.</p>
 ${input('Daily loss limit', String(settings.dailyLimit), (v) => (settings.dailyLimit = v))}
 <p>Use a Demo BTC balance to check the VOL hedge amount. It does not change your perps cash.</p>
 ${input('BTC holdings', String(settings.btcUsd), (v) => (settings.btcUsd = v))}
 <label class="sound"><input type="checkbox" .checked=${settings.sound} @change=${(e) => (settings.sound = e.target.checked)}> Play a sound on fills</label>
 <button class="cta" @click=${() =>
   run(async () => {
     const btcUsd = +settings.btcUsd,
       dailyLimit = +settings.dailyLimit;
     if (!(btcUsd >= 0 && btcUsd <= 1e8 && dailyLimit >= 0 && dailyLimit <= 1e6))
       throw Error('Check both amounts');
     await request('/account/settings', 'PUT', {
       ...settings,
       btcUsd,
       dailyLimit,
     });
     close();
     notify('Settings saved');
   })}>Save settings</button>`;
        case 'help':
          return h`<h3>Long, short or flat</h3><p>Long follows Bitcoin. Short moves against it. Close to go flat. Choosing the other side closes your current position and opens the new one in one step. You pay both fees.</p>
 <h3>How much is at risk?</h3><p>Isolated uses just the margin you enter. Cross also puts your remaining cash at risk. A larger order may hit the per-trader size cap.</p>
 <p>At 2.5% maintenance equity, the engine queues liquidation. A 1% liquidation charge replaces the closing fee and cannot exceed the remaining collateral. Stops and liquidations can fill beyond their trigger.</p>
 <h3>Timing and costs</h3><p>The first valid midpoint tick at least 300 ms after your order sets the fill. A limit waits for that price or better. Orders can pause when quotes are stale.</p>
 <p>Trade fee is 0.25% per side. On each UTC hour, both sides pay at least 0.002% of size. The side paying funding pays the higher rate when applicable.</p><p>This is a simulated house book. No orders reach an exchange.</p>`;
        case 'rewards':
          return h`<div class="row">${coin(50)}<h2>${lol(a.lol)}</h2></div><p>Demo credits only. LOL uses six decimals on Solana SPL. Every trading fee counts. Hourly charges and liquidations do not.</p>
 <p>The store fee is 1% on memes and 0.25% on other coins. This Demo applies the latter to perps and Perp Tokens. It allocates 80% of trading fees to the buyback budget.</p>
 <p>Era 1 starts at 100 LOL per dollar of fees. Every 100 million LOL halves the rate. The estimate uses the first era, and the ledger uses the current era.</p>
 <p>Friends keep their rebate. Your referral bonus is an extra 10% of their LOL forever.</p>
 ${pair('Referral bonus', lol(a.bonus))}${pair('Demo referral code', a.code)}
 <button class="flat" @click=${() =>
   run(async () => {
     await navigator.clipboard.writeText(location.origin + '/perps/?ref=' + a.code);
     close();
     notify('Demo referral link copied');
   })}>${icon('Copy', 16)} Copy referral link</button>`;
        case 'rules':
          return h`<p>Rank follows time-weighted equity performance. Arrows compare rank with the previous ten-second interval. Open positions of other visitors stay private.</p>
 <p>Eligibility takes 20 trades held at least 30 seconds each and $100 average equity over the period. Only eligible accounts share the pool.</p>
 <p>Top three shares are 30%, 20% and 12%. Fourth through tenth split 38%. Each prize is capped at a quarter of qualifying trading fees converted at the Demo rate. Leftovers roll over.</p>
 <p>Days reset at midnight UTC, weeks on Monday and seasons every four weeks. Simulated accounts and Demo LOL only. No payouts.</p>`;
        case 'inspect':
          return h`<p>Rank #${selected.rank} · ${selected.trades} qualifying trades</p>
 ${
   pos
     ? h`<h3>BTC perpetual · Demo trader</h3><div class="values">${pair('Direction', dir(pos.side))}${pair('Leverage', pos.leverage + '×')}${pair('Margin type', pos.mode)}${pair('Margin', usd(pos.amount))}${pair('Entry', usd(pos.entry))}${pair('Exposure', usd(pos.amount * pos.leverage))}</div>
 <p>Copy the side, leverage and margin into your ticket. Review the new entry and liquidation levels before you submit. Future trades are independent.</p>
 <button class="cta" @click=${() => {
   amount = String(pos.amount);
   leverage = pos.leverage;
   mode = pos.mode;
   kind = 'Market';
   side = pos.side;
   stop = take = '';
   advanced = false;
   go('trade');
   notify('Copied to ticket · Review before placing');
   $('.ticket')?.scrollIntoView({ block: 'center' });
 }}>${icon('Copy', 17)} Copy trade to ticket</button>`
     : selected.mine
       ? h`<button class="cta" @click=${() => {
           go('trade');
           showAccount('Positions');
         }}>View my positions</button>`
       : h`<p>This visitor’s position is private.</p>`
 }`;
      }
    }
    return h`<dialog @cancel=${close} @click=${(e) => {
      if (e.target === e.currentTarget) close();
    }} aria-label=${titles[sheet]}><article><div class="row between"><h2>${titles[sheet]}</h2><button class="round" aria-label="Close drawer" @click=${close}>${icon('X')}</button></div>${content()}</article></dialog>`;
  }
  const observer = new ResizeObserver(() => plot());
  function paint() {
    if (disposed) return;
    const a = state?.account,
      s = state?.status,
      m = state?.market;
    host.dataset.theme = theme;
    host.dataset.view = tab;
    host.toggleAttribute('embedded', !!opt.embedded);
    render(
      h`<link rel="stylesheet" href=${base + 'perps.css'} @load=${plot}>
 ${
   !state
     ? h`<div class="waiting" role="status">${problem || 'Opening Demo…'}</div>`
     : h`${header(a, m)}
 <main class="wrap">${offline || problem || s.paused ? h`<div class="warning">${problem || (offline ? 'Reconnecting · Orders paused' : message(s.paused))}</div>` : nothing}
 ${tab === 'trade' ? trade(a, m, s) : tab === 'leaders' ? leaderboard(a) : tokens(a)}
 </main>${sheet ? drawer(a) : nothing}
 <div class="toast" role="status" ?hidden=${!toast}>${coin()} ${toast}</div>`
 }`,
      root,
    );
    if (chart !== $('canvas')) {
      observer.disconnect();
      chart = $('canvas');
      if (chart) observer.observe(chart);
    }
    plot();
  }
  if (!opt.navigate) window.addEventListener('popstate', onpop);
  window.addEventListener('keydown', key);
  (opt.local ? Promise.resolve(opt.local.vaults) : fetch(base + 'ensemble.json').then((r) => r.json()))
    .then((v) => {
      vaults = v;
      paint();
    })
    .catch(() => {
      problem = 'Ensemble data unavailable. Reload to retry.';
      paint();
    });
  const watchdog = setInterval(() => {
    if (!offline && performance.now() - lastReceived > 4500) {
      offline = true;
      paint();
      ws?.close();
    }
  }, 1000);
  paint();
  connect();
  return {
    navigate(route) {
      const p = parseRoute(route);
      if (p.tab !== tab || (tab === 'tokens' && p.symbol !== symbol)) go(p.tab, p.symbol, true);
      if (/\/(funding|positions)\b/.test(route))
        showAccount(route.includes('/funding') ? 'Funding History' : 'Positions');
    },
    refresh() {
      paint();
    },
    theme(v) {
      theme = v;
      paint();
    },
    destroy() {
      disposed = true;
      unsubscribe?.();
      clearInterval(watchdog);
      clearTimeout(retry);
      clearTimeout(toastTimeout);
      observer.disconnect();
      ws?.close();
      window.removeEventListener('popstate', onpop);
      window.removeEventListener('keydown', key);
      render(nothing, root);
    },
  };
}
