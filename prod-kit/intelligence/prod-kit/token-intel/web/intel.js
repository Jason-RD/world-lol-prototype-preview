import { e, token, wallet, board, catalog, button, money, short } from './views.js';
const shopIcon =
  '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M2 3h3l3 13h12l2-10H6M10 20h.2m8.8 0h.2" /></svg>';
const themeIcon =
  '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor"/></svg>';
const key = 'world.lol:lane3:cart';
const local = {
  read() {
    try {
      return JSON.parse(localStorage.getItem(key) || '[]').filter(
        (x) => x?.id && Number.isInteger(x.usd),
      );
    } catch {
      return [];
    }
  },
  async commit(offer) {
    const add = () => {
      const old = this.read();
      if (offer.expires < Date.now() || old.length + offer.lines.length > 20)
        throw Error('Review your cart and try again.');
      if (offer.lines.some((x) => old.some((y) => x.id === y.id)))
        throw Error('Already in your cart');
      localStorage.setItem(key, JSON.stringify([...old, ...offer.lines]));
    };
    return navigator.locks ? navigator.locks.request(key, add) : add();
  },
  remove(id) {
    localStorage.setItem(key, JSON.stringify(this.read().filter((x) => x.id !== id)));
  },
};
export async function mountIntel(root, options = {}) {
  const api = options.api || '/api';
  const get = async (url) => {
    const r = await fetch(api + url, { credentials: 'same-origin' });
    if (!r.ok) throw Error('Unable to load this record.');
    return r.json();
  };
  const s = {
    index: await get('/catalog'),
    cart: [],
    chain: '',
    limit: 25,
    filter: 'top',
    days: 7,
    budget: 50,
    expand: false,
    zoom: 1,
    hide: false,
    selection: '',
    all: false,
    moves: false,
  };
  s.preview = s.index.mode === 'preview';
  const cart = s.preview ? local : options.cart;
  if (!cart?.read || !cart.commit) throw Error('Host cart adapter required');
  let theme =
    localStorage.getItem('wl-theme') ||
    (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  let seq = 0,
    data,
    route,
    lock = false,
    timer;
  root.classList.add('wl-intel');
  root.innerHTML = `<header><div class="bar"><a class="brand" href="#/tokens"><img alt="world.lol"></a>
 <div class="search"><input type="search" aria-label="Search coins or paste a wallet address" placeholder="Search coins or paste an address" autocomplete="off"><div class="results" hidden></div></div>
 ${button('theme', themeIcon, 'round', 'aria-label="Switch theme"')}
 ${button('cart', shopIcon + ' <b data-count>0</b>', 'round cart', 'aria-label="Open cart"')}</div>
 <nav><div><a href="#/tokens">Tokens</a><a href="#/whales">Whale Leaderboard</a><small>${s.preview ? 'Preview · Buying opens soon' : 'Token intelligence'}</small></div></nav></header>
 <main></main><dialog aria-label="Shopping cart"></dialog><div class="toast" role="status" hidden></div>`;
  const $ = (sel) => root.querySelector(sel),
    main = $('main'),
    dialog = $('dialog'),
    field = $('input'),
    results = $('.results');
  function paint() {
    root.dataset.theme = theme;
    $('.brand img').src = '/assets/world-lol-wordmark-' + theme + '.svg';
  }
  paint();
  const notify = (msg) => {
    clearTimeout(timer);
    const el = $('.toast');
    el.hidden = false;
    el.textContent = msg;
    timer = setTimeout(() => (el.hidden = true), 3000);
  };
  function render() {
    if (!data) return;
    s.cart = cart.read();
    $('[data-count]').textContent = s.cart.length;
    root
      .querySelectorAll('nav a')
      .forEach((a, i) => a.classList.toggle('active', i === Number(route === 'whales')));
    document.title =
      (route === 'wallet'
        ? data.name
        : route === 'token'
          ? data.symbol
          : route === 'whales'
            ? 'Whale Leaderboard'
            : 'Token intelligence') + ' · world.lol';
    if (route === 'wallet') main.innerHTML = wallet(data, s);
    else if (route === 'whales') main.innerHTML = board(data, s);
    else if (route === 'tokens')
      main.innerHTML = catalog(
        s,
        s.index.tokens.filter((t) => s.filter === 'all' || (s.filter === 'top' ? t.top : t.map)),
      );
    else main.innerHTML = token(data, s);
  }
  const walletURL = (only = '', budget = s.budget) => {
    const [p] = location.hash.slice(1).split('?');
    return (
      p +
      '?' +
      new URLSearchParams({
        context: new URLSearchParams(location.hash.split('?')[1]).get('context') || '',
        budget,
        only,
      })
    );
  };
  async function load(reset = true) {
    const request = ++seq;
    if (reset) {
      Object.assign(s, {
        days: 7,
        budget: 50,
        all: false,
        hide: false,
        selection: '',
        zoom: 1,
        expand: false,
        moves: false,
        limit: 25,
        chain: '',
        filter: 'top',
      });
      field.value = '';
      results.hidden = true;
      dialog.close();
      window.scrollTo(0, 0);
    }
    const u = new URL(location.hash.slice(1) || '/token/ondo-finance', location.origin);
    const [, page, id] = u.pathname.split('/');
    const next = ['tokens', 'whales', 'wallet', 'token'].includes(page) ? page : 'token';
    try {
      const v =
        next === 'tokens'
          ? s.index
          : await get(
              next === 'wallet'
                ? walletURL()
                : next === 'whales'
                  ? '/whales?chain=' + s.chain
                  : '/token/' + (id || 'ondo-finance') + '?days=' + s.days,
            );
      if (request !== seq) return;
      route = next;
      data = v;
      render();
    } catch {
      if (request !== seq) return;
      data = null;
      main.innerHTML = '<h2>This record is unavailable.</h2><a href="#/tokens">Browse tokens →</a>';
    }
  }
  function showCart() {
    s.cart = cart.read();
    if (!s.preview && cart.open) return cart.open();
    dialog.innerHTML = `<div class="between"><h2>Your cart</h2>${button('close', 'Close')}</div>${s.cart.map((l) => `<div class="between"><b>${e(l.sym)} · $${l.usd}</b>${s.preview ? button('remove', 'Remove', 'quiet', `data-val="${e(l.id)}"`) : ''}</div>`).join('')}<h3>Subtotal ${money(s.cart.reduce((sum, x) => sum + 100 * x.usd, 0))}</h3><small>${s.preview ? 'Preview only · Buying opens soon' : 'Review final fees at checkout'}</small>`;
    dialog.showModal();
  }
  async function transact(only) {
    if (lock) return;
    lock = true;
    const rev = seq,
      prev = data.pack,
      expected = data.quickUsd;
    try {
      const next = await get(walletURL(only));
      if (seq !== rev) return;
      const q = next.pack;
      if (
        !q ||
        q.expires <= Date.now() ||
        (only && (next.quickUsd !== expected || q.lines[0].id !== only)) ||
        (!only &&
          (!prev ||
            q.signatures !== prev.signatures ||
            q.totalCents !== prev.totalCents ||
            JSON.stringify(q.lines) !== JSON.stringify(prev.lines)))
      ) {
        await load(false);
        notify('The estimate changed. Review the new amounts.');
        return;
      }
      if (q.lines.some((x) => cart.read().some((y) => y.id === x.id))) {
        render();
        notify('Already in your cart');
        return;
      }
      await cart.commit(q);
      render();
      notify(only ? 'Added to your cart' : '3 coins added to your cart');
    } catch (err) {
      notify(
        err.message === 'Already in your cart'
          ? err.message
          : 'Cart unchanged. Refresh and try again.',
      );
    } finally {
      lock = false;
    }
  }
  const click = async (ev) => {
    const b = ev.target.closest('[data-act],[data-node]');
    if (!b) {
      if (ev.target.closest('a')) results.hidden = true;
      if (!ev.target.closest('.search')) results.hidden = true;
      return;
    }
    const { act, val, node } = b.dataset;
    if (node) {
      s.selection = node;
      render();
      return;
    }
    switch (act) {
      case 'theme':
        theme = theme === 'dark' ? 'light' : 'dark';
        paint();
        localStorage.setItem('wl-theme', theme);
        return;
      case 'cart':
        showCart();
        return;
      case 'close':
        dialog.close();
        return;
      case 'remove':
        cart.remove(val);
        render();
        showCart();
        return;
      case 'copy':
        try {
          await navigator.clipboard.writeText(val);
          notify('Address copied');
        } catch {
          window.prompt('Copy address', val);
        }
        return;
      case 'budget':
        s.budget = +val;
        return load(false);
      case 'days':
        s.days = +val;
        return load(false);
      case 'chain':
        s.chain = val;
        s.limit = 25;
        return load(false);
      case 'more':
        s.limit += 25;
        break;
      case 'filter':
        s.filter = val;
        break;
      case 'add':
        return transact(val);
      case 'pack':
        return transact('');
      case 'zoom':
        s.zoom = s.zoom === 1 ? 1.6 : 1;
        break;
      case 'exclude':
        s.hide = !s.hide;
        s.zoom = 1;
        break;
      case 'all':
      case 'moves':
      case 'expand':
        s[act] = !s[act];
        break;
    }
    const before = b.getBoundingClientRect().top;
    render();
    if (['expand', 'moves', 'all'].includes(act) && !s[act]) {
      const after = main.querySelector('[data-act=' + act + ']')?.getBoundingClientRect().top;
      if (after < 0) window.scrollBy(0, after - before);
    }
  };
  function search() {
    const raw = field.value.trim(),
      q = raw.toLowerCase();
    results.hidden = !q;
    if (!q) return;
    const hits = s.index.tokens
      .filter(
        (t) =>
          [t.name, t.symbol].some((x) => x.toLowerCase().includes(q)) ||
          (t.chain === 'solana' ? t.address === raw : t.address.toLowerCase() === q),
      )
      .sort((a, b) => Number(b.symbol.toLowerCase() === q) - Number(a.symbol.toLowerCase() === q));
    const wallets = s.index.addresses.filter(([a, c]) =>
      c === 'solana' ? a === raw : a.toLowerCase() === q,
    );
    results.innerHTML =
      wallets
        .map(
          ([a, c, id]) =>
            `<a href="#/wallet/${encodeURIComponent(c)}/${encodeURIComponent(a)}?context=${encodeURIComponent(id)}">Wallet · ${short(a)} · ${e(id)}</a>`,
        )
        .join('') +
        hits
          .slice(0, 8)
          .map(
            (t) =>
              `<a href="#/token/${encodeURIComponent(t.id)}"><b>${e(t.symbol)}</b> ${e(t.name)} · ${e(t.chain)}</a>`,
          )
          .join('') || '<p>No matches in this snapshot.</p>';
  }
  function keys(ev) {
    if (ev.key === 'Escape') results.hidden = true;
    if (ev.key === 'Enter' && ev.target === field && !results.hidden)
      results.querySelector('a')?.click();
    if (['Enter', ' '].includes(ev.key) && ev.target.hasAttribute('data-node')) {
      ev.preventDefault();
      const addr = ev.target.dataset.node;
      click(ev);
      root.querySelector('[data-node="' + CSS.escape(addr) + '"]')?.focus();
    }
  }
  const onHash = () => load();
  const onStorage = (ev) => {
    if (ev.key === key) render();
  };
  const ctrl = new AbortController(),
    listen = (el, kind, fn) => el.addEventListener(kind, fn, { signal: ctrl.signal });
  listen(field, 'input', search);
  listen(root, 'click', click);
  listen(root, 'keydown', keys);
  listen(window, 'hashchange', onHash);
  listen(window, 'storage', onStorage);
  await load();
  return () => {
    ctrl.abort();
    clearTimeout(timer);
    root.replaceChildren();
  };
}
