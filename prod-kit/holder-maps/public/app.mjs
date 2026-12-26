import { network, chains, explorers, leaderRows, pack, profile } from './model.mjs';
import { draw, esc, pct } from './map.mjs';
const db = window.__snapshot || (await fetch('snapshot.json').then((r) => r.json()));
const $ = (s) => document.querySelector(s),
  main = $('main'),
  modal = $('#modal');
const mobile = matchMedia('(max-width:620px)');
const fmt = (n) => Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 }),
  short = (a) => a.slice(0, 6) + '…' + a.slice(-5);
const unit = (n) => (Number(n) < 0.01 ? Number(n).toPrecision(3) : fmt(n));
const date = (s) => s.slice(0, 10) + (s.includes('T') ? ' · ' + s.slice(11, 19) + ' UTC' : '');
const token = (id) => db.tokens.find((t) => t.id === id);
const asset = (id) => (id === 'native-hype' ? 'hyperliquid' : id);
const logo = (id, size = 32) =>
  id
    ? `<img class="coin" width="${size}" height="${size}" src="assets/${asset(id)}.webp" alt="">`
    : '<span class="avatar">A</span>';
const ext = (url, label) =>
  /^https:\/\//.test(url)
    ? `<a class="out" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗︎</a>`
    : esc(label);
const route = (c, a, id) => `#/wallet/${c}/${a}?from=${id}`;
const go = (id, txt = 'Open map') => `<a class="link" href="#/coin/${id}">${esc(txt)} →</a>`;
const amount = (r, t) => (r.share != null ? esc(pct(r.share)) : unit(r.balance) + ' ' + t.measured);
const sample = db.wallets.find(
  (w) => w.reviewedSample && pack(db, profile(db, w.chain, w.address), 50).lines.length === 3,
);
let t,
  selected,
  hide = false,
  links = true,
  zoom = 1,
  view = 'coin',
  budget = 50,
  user = null,
  cart = [],
  boardLimit = 40;
try {
  cart = JSON.parse(localStorage.getItem('wl5-basket') || '[]');
  if (!Array.isArray(cart)) cart = [];
} catch {}
function applyTheme(dark) {
  document.documentElement.classList.toggle('dark', dark);
  $('.brand img').src = 'assets/world-lol-wordmark-' + (dark ? 'dark' : 'light') + '.svg';
  try {
    localStorage.setItem('wl5-dark', dark ? '1' : '0');
  } catch {}
}
try {
  applyTheme(localStorage.getItem('wl5-dark') === '1');
} catch {}
function cartCount() {
  $('#size').textContent = cart.length;
  try {
    localStorage.setItem('wl5-basket', JSON.stringify(cart));
  } catch {}
}
cartCount();
function show(body) {
  modal.innerHTML = `<button class="close" aria-label="Close dialog" data-close>×</button>${body}`;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
function finder() {
  show(
    `<h2>Find a coin</h2><input id="query" type="search" placeholder="Name, symbol or contract" aria-label="Search coins"><div id="results"></div>`,
  );
  const q = $('#query');
  function search() {
    const term = q.value.trim(),
      matches = db.tokens.filter(
        (r) =>
          [r.id, r.name, r.symbol, r.measured, network(r.chain)].some((v) =>
            v.toLowerCase().includes(term.toLowerCase()),
          ) ||
          (r.chain === 'solana' ? r.contract.includes(term) : r.contract.includes(term.toLowerCase())),
      );
    $('#results').innerHTML =
      matches
        .map(
          (r) =>
            `<a class="line" href="#/coin/${r.id}">${logo(r.id)}<span class="grow"><strong>${esc(r.name)} · ${r.measured}</strong><small>${network(r.chain)} · ${r.rows.length} balances</small></span>→</a>`,
        )
        .join('') || '<p>No matching coin in this snapshot.</p>';
  }
  q.oninput = search;
  q.focus();
  search();
}
function mapSection() {
  const rows = t.rows.filter((r) => !hide || !r.excluded);
  const rank = rows.find((r) => r.rank === selected) || rows[0];
  selected = rank?.rank;
  const edges = t.edges.filter(
    (e) => !hide || !t.rows.some((r) => r.excluded && [e.from, e.to].includes(r.address)),
  );
  $('#graph').innerHTML = draw(t, { hide, links, mobile: mobile.matches, selected });
  $('#graph').style.width = zoom * 100 + '%';
  $('#holders').innerHTML = rows
    .map(
      (r) =>
        `<button data-rank="${r.rank}" class="holder line ${r.rank === selected ? 'chosen' : ''}"><b class="rank ${r.excluded ? 'grey' : ''}">${r.rank}</b><span class="grow"><strong>${esc(r.name)}</strong><small>${short(r.address)}</small></span><span class="num">${amount(r, t)}</span></button>`,
    )
    .join('');
  $('#shown').textContent = rows.length;
  $('#edgeCount').textContent = edges.length + ' transfer' + (edges.length === 1 ? '' : 's');
  $('#hide').checked = hide;
  $('#links').checked = links;
  detail(rank);
}
function detail(r) {
  $('#focus').innerHTML = r
    ? `<div class="grow"><small>Rank ${r.rank} · ${r.excluded ? 'Excluded from whale boards' : 'Unclassified address'}</small><strong>${esc(r.name)}</strong><small>${short(r.address)} · ${unit(r.balance)} ${t.measured} ${r.share == null ? '' : ' · ' + esc(pct(r.share))}</small></div><a href="${route(t.chain, r.address, t.id)}" class="primary">View wallet →</a>`
    : '<p>No rows match.</p>';
}
function selectRank(rank) {
  const r = t.rows.find((h) => h.rank === rank);
  if (!r) return;
  selected = rank;
  detail(r);
  document.querySelectorAll('[data-rank]').forEach((el) => {
    el.classList.toggle(el.matches('.node') ? 'active' : 'chosen', Number(el.dataset.rank) === rank);
  });
  const btn = $('.holder.chosen');
  if (btn) $('#holders').scrollTop = btn.offsetTop - 72;
}
const who = (a) => t.rows.find((r) => r.address === a)?.name || 'Outside · ' + short(a);
const kind = (e) =>
  ({ direct: 'Ranked holders', shared: 'Shared sender', external: 'Outside transfer' })[e.kind];
function proof(i) {
  const e = t.edges[i],
    p = e.proof;
  show(`<div class="eyebrow">${kind(e)}</div><h2>${t.measured} transfer</h2>
 <p class="muted">${network(t.chain)} · ${p.time ? date(p.time) : 'Block ' + fmt(p.block)}</p>
 ${[e.from, e.to].map((a, i) => `<div class="proof"><small>${i ? 'To' : 'From'}</small><h3>${esc(who(a))}</h3><code>${a}</code></div>`).join('')}
 <p>${p.amount != null ? (p.approx ? '≈ ' : '') + p.amount + ' ' + t.measured : p.raw + ' base units'}</p>
 <small>${t.chain === 'solana' ? 'Signature' : 'Transaction hash'}</small><code>${p.hash}</code>
 <p>${ext(p.url, 'Verify on explorer')}</p>
 <p class="muted">${e.kind === 'shared' ? 'The sender transferred this token to at least two ranked holders. ' : ''}A transfer does not establish shared control.</p>`);
}
function coinPage(id) {
  t = token(id);
  if (!t || !t.rows.length) return missing();
  selected = t.rows[0].rank;
  hide = false;
  links = true;
  zoom = 1;
  $('#whales').href = '#/whales/' + (chains[t.chain] ? t.chain : 'ethereum');
  const direct = t.edges.filter((e) => e.kind === 'direct').length;
  const outside = new Set(t.edges.filter((e) => e.kind === 'shared').map((e) => e.from)).size;
  const wallet = db.wallets.find(
    (w) =>
      w.chain === t.chain &&
      w.positions.some((p) => p.contract === t.contract) &&
      pack(db, profile(db, w.chain, w.address, id), 50).lines.length === 3,
  );
  const see = !!wallet;
  main.innerHTML = `<div class="crumb"><button data-search>All coins</button> / ${network(t.chain)} / ${t.measured}</div>
 <section class="overview"><div class="identity">${logo(id, 54)}<div><h1>${esc(t.name)} <span>${t.symbol}</span></h1><small>${t.wrapped ? t.measured + ' · ' : ''}${network(t.chain)} · ${t.contract === 'native' ? 'Native balance' : short(t.contract)}</small></div><button class="swap" data-search aria-label="Switch coin">⌄</button></div>
 <div class="stats"><div><small>Holder count</small><b>${fmt(t.count)}</b></div>${t.top10 != null ? `<div><small>Top 10 share</small><b>${t.rounded ? '≈' : ''}${esc(pct(t.top10))}</b></div>` : ''}<div><small>Balances shown</small><b>${t.rows.length}</b></div></div></section>
 <section class="grid">
 <article class="card map"><div class="bar cap"><h2>Holder map</h2><span id="edgeCount"></span><label><input id="links" type="checkbox" checked> Show lines</label></div>
 <div class="stage"><div class="scroll"><div id="graph"></div></div><div class="zoom"><button data-zoom="1" aria-label="Zoom in">+</button><button data-zoom="-1" aria-label="Zoom out">−</button><button data-zoom="0" aria-label="Reset zoom">⤢</button></div></div>
 <div class="legend"><span><i></i>Unclassified</span><span><i class="grey"></i>Excluded</span><span><i class="diamond"></i>Outside address</span><span><i class="red"></i>Selected</span></div>
 <div id="focus" class="bar"></div></article>
 <aside class="card list"><div class="bar cap"><h2>Top holders</h2><b id="shown"></b></div>
 <label class="filter"><input id="hide" type="checkbox"> Hide excluded addresses</label>
 <div id="holders"></div>${chains[t.chain] ? `<a class="all" href="#/whales/${t.chain}?coin=${id}">${t.measured} whale board →</a>` : '<small class="all">Outside the six store networks</small>'}</aside>
 </section>
 <div class="bar note"><span>Circles grow with balance. Small balances have a minimum size. Select a line to check the transfer.</span><span>Retrieved ${date(t.at)}</span></div>
 ${t.refreshFailed ? '<p>Last refresh failed. Showing the previous snapshot.</p>' : ''}
 ${t.top10 == null ? '<p>Supply was unavailable for this mint, so concentration is omitted.</p>' : ''}
 ${see ? `<a class="promo bar" href="${route(wallet.chain, wallet.address, id)}"><span>${logo(id)} <b>Explore a wallet holding ${t.measured} and ${wallet.positions.length - 1} other sampled assets</b></span> <b>Shop 3 of their coins →</b></a>` : ''}
 <section class="grid low"><article class="card evidence"><h2>Transfer evidence</h2><p>${direct} between ranked holders · ${outside} shared sender${outside === 1 ? '' : 's'}. Arrows show sampled transfers. Dashed arrows share an outside sender, which may be an exchange.</p>
 ${t.edges.map((e, i) => `<button class="line" data-edge="${i}"><span class="grow"><strong>${esc(who(e.from))} → ${esc(who(e.to))}</strong><small>${kind(e)} · ${short(e.proof.hash)}</small></span>View ↗</button>`).join('') || '<p>No verified transfer in this sample.</p>'}</article>
 <article class="card sources"><h2>Source details</h2><p>${network(t.chain)} · ${t.measured}</p><code>${t.contract}</code>
 ${t.sources.map((s) => `<p>${ext(s.request ? 'https://trace.hypurrscan.io/docs/' : s.url, s.name)}<small>${s.field} · ${date(s.observedAt)}</small></p>${s.request ? `<details><summary>API request</summary><code>POST ${esc(s.url)}<br>${esc(JSON.stringify(s.request))}</code></details>` : ''}`).join('')}
 <small>Retrieval times can differ from the underlying block times. ${t.top10 != null ? 'Top 10 includes contracts, pools and burn addresses. The filter leaves the denominator unchanged.' : ''} ${t.rounded ? 'Shares are rounded by the provider.' : ''}</small>
 ${id === 'hyperliquid' ? go('native-hype', 'View native HYPE') : id === 'native-hype' ? go('hyperliquid', 'View WHYPE') : id === 'arbitrum' ? go('arb-ethereum', 'View Ethereum ARB') : id === 'arb-ethereum' ? go('arbitrum', 'View Arbitrum network') : ''}
 </article></section>`;
  $('#links').onchange = (e) => {
    links = e.target.checked;
    mapSection();
  };
  $('#hide').onchange = (e) => {
    hide = e.target.checked;
    mapSection();
  };
  mapSection();
}
function boards(c, id) {
  if (!Object.hasOwn(chains, c)) return missing();
  const list = db.tokens.filter((t) => t.chain === c),
    focus = list.find((t) => t.id === id);
  if (id && !focus) return missing();
  const rows = leaderRows(db, c, id);
  main.innerHTML = `<div class="title"><div class="eyebrow">Wallet discovery</div><h1>Whale boards</h1><p>Largest observed share per address on each network. We exclude identified services, contracts and burn addresses. Unclassified addresses may still be services.</p></div>
 ${c === 'ethereum' && !id && sample && token('aave') ? '<a class="promo bar" href="' + route(c, sample.address, 'aave') + '"><span>' + logo('aave') + '<b>Explore a wallet holding AAVE</b></span><b>Shop 3 of their coins →</b></a>' : ''}
 <div class="tabs">${Object.keys(chains)
   .map((k) => `<a href="#/whales/${k}" class="${k === c ? 'on' : ''}">${network(k)}</a>`)
   .join('')}</div>
 <section class="card board"><div class="bar cap"><h2>${rows.length} addresses</h2><select id="coinfilter" aria-label="Filter coin"><option value="">All coins</option>${list.map((t) => `<option value="${t.id}" ${id === t.id ? 'selected' : ''}>${t.measured}</option>`).join('')}</select></div>
 <div class="line tablehead"><span>Rank</span><span>Holder</span><span>Coin</span><span>Balance</span><span>${focus?.top10 === null ? 'Mint rank' : 'Supply share'}</span></div>
 ${
   rows
     .slice(0, boardLimit)
     .map(
       (r, i) =>
         `<a class="line boardrow" href="${route(c, r.address, r.id)}"><b>${i + 1}</b><span><strong>${esc(r.name)}</strong><small>${short(r.address)}</small></span><span>${logo(r.id, 24)} ${r.asset}</span><span>${unit(r.balance)}</span><b>${r.share == null ? '#' + r.rank : esc(pct(r.share))} ›</b></a>`,
     )
     .join('') || '<p class="empty">No qualifying balances.</p>'
 }
 ${rows.length > boardLimit ? '<button class="all" id="more">Show more</button>' : ''}</section>
 <p class="muted">${focus ? go(focus.id, 'Open ' + focus.measured + ' map') : 'Only assets with a usable supply figure enter the combined ranking.'} Snapshots are partial and may differ in time.</p>`;
  $('#coinfilter').onchange = (e) =>
    (location.hash = '#/whales/' + c + (e.target.value ? '?coin=' + e.target.value : ''));
  if ($('#more'))
    $('#more').onclick = () => {
      boardLimit += 50;
      boards(c, id);
    };
}
function wallet(c, a, id) {
  user = profile(db, c, a, id);
  if (!user) return missing();
  const h = user.positions[0],
    r = token(h.id)?.rows.find((x) => x.address === user.address);
  const explorer =
    'https://' + explorers[c] + '/' + (c === 'solana' ? 'account/' : 'address/') + user.address;
  main.innerHTML = `<div class="crumb">${token(h.id) ? `<a href="#/coin/${h.id}">← ${h.symbol} map</a>` : network(c)} / Wallet</div>
 <div class="identity title">${logo(h.id, 54)}<div><h1>${esc(user.name)}</h1><small>${network(c)} · ${short(a)} · ${ext(explorer, 'Explorer')}</small></div></div>
 <section class="grid wallet"><article class="card positions"><div class="featured"><div class="eyebrow">${h.symbol} balance</div><h2>${unit(h.balance)} ${h.symbol}</h2>
 <p>${h.rank ? 'Rank ' + h.rank + ' · ' : ''}${h.share != null ? esc(pct(h.share)) + ' of supply · ' : ''}${date(h.at)}</p>
 ${pack(db, user, budget).lines.length ? '<button class="jump link" id="jump">Shop 3 of their coins ↓</button>' : ''}<details><summary>View full balance and address</summary><p>${h.balance} ${h.symbol}</p><code>${user.address}</code>${ext(h.url, h.source)} ${r?.labelUrl ? ext(r.labelUrl, 'Label source') : ''}
 ${r?.tokenAccounts?.map((k) => `<p>${ext('https://solscan.io/account/' + k, 'Token account ' + short(k))}</p>`).join('') || ''}</details></div>
 <h2>Observed holdings</h2><p>Only observed assets are shown. An unclassified address may belong to a service.</p>
 ${user.positions
   .map((p) => {
     const linked = token(p.id)?.contract === p.contract;
     return `<div class="line">${logo(p.id)}<span class="grow"><strong>${esc(p.name)}</strong><small>${p.symbol} · ${date(p.at)}</small></span><span class="right">${unit(p.balance)}<small>${linked ? go(p.id, 'Map') : ext(p.url, 'Source')}</small></span></div>`;
   })
   .join('')}</article>
 <aside id="pack"></aside></section>`;
  drawPack();
}
function drawPack() {
  const x = pack(db, user, budget);
  $('#pack').innerHTML = x.lines.length
    ? `<article class="card offer"><div class="eyebrow">Demo pack</div><h2>Shop 3 of their coins</h2><p>Three eligible holdings, weighted by sampled values. ${user.block ? 'Nine token contracts checked at block ' + user.block + ' using store prices from ' + db.poolDate.slice(0, 10) : 'Portfolio snapshot ' + user.at.slice(0, 10)}. $5 minimum per coin.</p>
 <div class="budgets">${[25, 50, 100].map((b) => `<button data-budget="${b}" class="${budget === b ? 'on' : ''}">$${b}</button>`).join('')}</div>
 ${x.lines.map((l) => `<div class="line">${logo(l.id)}<span class="grow"><strong>${esc(l.name)} · ${l.symbol}</strong><small>${network(l.chain)} · $${fmt(Math.floor(l.depth))} pool</small></span><b>$${l.usd}</b></div>`).join('')}
 <button class="primary" id="add">Add 3 to demo cart · $${budget}</button>
 <small>Buying opens soon. No wallet connection.</small>
 <details open><summary>Eligibility and pool depth</summary>${x.skipped.map((v) => `<small>${v.symbol} · ${v.reason}</small>`).join('')}<p>Each destination needs a $100,000 pool and room for 10× the order. Pool snapshot ${db.poolDate.slice(0, 10)}. No live quote.</p></details></article>`
    : `<article class="card sources"><h2>About this address</h2><p>${user.excluded ? 'Excluded from whale boards and packs.' : 'Fewer than three eligible positions were verified. No copy pack is available.'}</p><small>Wallet labels are public tags or rank descriptions. Ownership is unverified.</small></article>`;
}
function basket() {
  show(
    `<h2>Demo cart</h2>${cart.length ? cart.map((l) => `<div class="line"><strong class="grow">${esc(l.symbol)} · ${esc(network(l.chain))}</strong><b>$${Number(l.usd)}</b></div>`).join('') + `<h3>Subtotal $${cart.reduce((s, l) => s + Number(l.usd), 0)}</h3><button class="link" id="clear">Clear demo cart</button>` : '<p>Your demo cart is empty.</p>'}<p>Buying opens soon. No order will be sent.</p>`,
  );
}
function missing() {
  view = 'missing';
  main.innerHTML =
    '<section class="title"><h1>Page unavailable</h1><button class="link" data-search>Find a coin</button></section>';
}
function render() {
  modal.close();
  user = null;
  boardLimit = 40;
  budget = 50;
  const [path, query] = (location.hash.slice(1) || '/coin/bitcoin').split('?'),
    [, mode, id, a] = path.split('/'),
    params = new URLSearchParams(query);
  view = mode;
  $('#maps').classList.toggle('current', view === 'coin');
  $('#whales').classList.toggle('current', view === 'whales');
  if (mode === 'coin') coinPage(id);
  else if (mode === 'whales') boards(id, params.get('coin') || '');
  else if (mode === 'wallet' && id && a) wallet(id, a, params.get('from'));
  else missing();
  document.title = ($('h1')?.innerText || 'Holder maps') + ' · world.lol';
  window.scrollTo(0, 0);
}
document.addEventListener('click', (e) => {
  const el = e.target.closest('button,a,[data-rank],[data-edge]');
  if (!el) return;
  const d = el.dataset;
  if (el.matches('a') && modal.open) modal.close();
  if ('theme' in d) applyTheme(!document.documentElement.classList.contains('dark'));
  if ('search' in d) finder();
  if ('close' in d) modal.close();
  if ('cart' in d) basket();
  if ('rank' in d) selectRank(+d.rank);
  if ('edge' in d) proof(+d.edge);
  if ('budget' in d) {
    budget = +d.budget;
    drawPack();
  }
  if (el.id === 'jump') $('#pack').scrollIntoView({ block: 'start' });
  if (el.id === 'add') {
    cart = pack(db, user, budget).lines;
    cartCount();
    basket();
  }
  if (el.id === 'clear') {
    cart = [];
    cartCount();
    basket();
  }
  if ('zoom' in d) {
    zoom = +d.zoom ? Math.min(3, Math.max(1, zoom + +d.zoom * 0.5)) : 1;
    $('#graph').style.width = zoom * 100 + '%';
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === '/' && !modal.open && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    finder();
  }
  if (['Enter', ' '].includes(e.key) && e.target.matches('g[role=button]')) {
    e.preventDefault();
    e.target.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  }
});
mobile.onchange = () => {
  if (view === 'coin') mapSection();
};
window.onhashchange = render;
render();

document.querySelector('#publisher-source').setAttribute('href','https://ethplorer.io/');
