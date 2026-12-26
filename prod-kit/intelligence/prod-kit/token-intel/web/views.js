import { mapPanel } from './map.js';
export const e = (s) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const enc = encodeURIComponent;
export const names = {
  ethereum: 'Ethereum',
  solana: 'Solana',
  base: 'Base',
  bnb: 'BNB Chain',
  hyperevm: 'HyperEVM',
  robinhood: 'Robinhood Chain',
  arbitrum: 'Arbitrum One',
  polygon: 'Polygon',
};
export const fmt = (n) => n?.toLocaleString('en-US', { maximumFractionDigits: 3 });
export const money = (n) => '$' + (n / 100).toFixed(2);
const compact = (n) =>
  Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 2 }).format(n);
const date = (s) =>
  new Date(s).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'America/Denver',
  });
const logo = (id, sym) =>
  id && !['native-hype', 'pt-ivol'].includes(id)
    ? `<img src="/assets/${enc(id)}.webp" width="32" height="32" alt="" class="logo">`
    : `<span class="logo monogram">${e(sym.slice(0, 2))}</span>`;
export const short = (s) => (s.length > 18 ? e(s.slice(0, 7) + '…' + s.slice(-5)) : e(s));
const link = (t, h) => '#/wallet/' + enc(t.chain) + '/' + enc(h.address) + '?context=' + enc(t.id);
const external = (url, label) => {
  try {
    const u = new URL(url);
    if (u.protocol === 'https:' && !u.username && !u.password)
      return `<a target="_blank" rel="noopener noreferrer" href="${e(u.href)}">${e(label)} ↗︎</a>`;
  } catch {}
  return e(label);
};
const idIcon = (s) => {
  const cols = ['#3557C4', '#05816B', '#C02C50', '#6E49BD', '#395572', '#AC5114'];
  const a = [...s].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);
  let rect = '';
  for (let i = 0; i < 15; i++)
    if ((a >> i) & 1)
      for (const x of new Set([i % 3, 4 - (i % 3)]))
        rect += `<rect x="${x + 1}" y="${1 + Math.floor(i / 3)}" width="1" height="1" rx=".15"/>`;
  return `<svg class="ident" viewBox="0 0 7 7" aria-hidden="true" style="background:${cols[a % cols.length]}" fill="white">${rect}</svg>`;
};
const badge = (f) => (f ? `<span class="badge ${e(f.status)}">${e(f.status)}</span>` : '');
export const button = (act, text, cls = 'quiet', attrs = '') =>
  `<button type="button" class="${cls}" data-act="${act}" ${attrs}>${text}</button>`;
const pill = (a, v, l, hit) => button(a, e(l), 'pill', `data-val="${e(v)}" aria-pressed="${hit}"`);
const addressButton = (a) =>
  button('copy', short(a) + ' ⧉', 'addr', `aria-label="Copy address" data-val="${e(a)}"`);
function holders(t, s) {
  const h = t.holders,
    rows = h.topHolders;
  if (!t.summary) return '';
  const split = h.top10SharePct != null,
    extra = rows.length > 5;
  const periods = t.windows
    ? `<div class="switch">${[7, 30].map((n) => pill('days', n, n + 'D', s.days === n)).join('')}</div>`
    : '';
  const visible = rows.slice(0, s.all ? rows.length : 5);
  const source = [
    h.count ? h.countSource + ' · ' + h.countAsOf : '',
    split ? h.shareSource + ' · ' + h.shareAsOf : '',
    rows.length ? h.source + ' · ' + h.asOf : '',
  ].filter(Boolean);
  const hidden = rows.filter((x) => x.excluded).length;
  return `<section class="panel pulse"><div class="between"><h2>Top-Holder Pulse</h2>${periods}</div>
 <p class="statement">${e(t.summary)}</p>${h.storeTop10 != null && Math.abs(h.storeTop10 - h.top10SharePct) > 10 ? '<small class="discrepancy">Sources differ. The Dec 23 store recorded ' + h.storeTop10 + '%. This view uses the displayed addresses from ' + e(h.source) + '.</small>' : ''}
 <div class="stats">${h.count ? `<div><small>Holders</small><b>${h.approx ? '≈ ' : ''}${fmt(h.count)}</b></div>` : ''}${split ? `<div><small>Top 10 share</small><b>${h.top10SharePct}%</b></div><div><small>Concentration</small><b class="grade">${e(t.grade)}</b></div>` : ''}</div>
 ${split ? `<div class="meter" role="img" aria-label="Top ten share ${h.top10SharePct}%"><i style="width:${h.top10SharePct}%"></i></div>` : ''}
 ${visible.length ? `<div class="holderlist">${visible.map((r) => `<a class="holder" href="${link(t, r)}" data-rank="${r.rank}"><span class="rank">${r.rank}</span>${idIcon(r.address)}<span class="grow"><strong>${e(r.name)}</strong><small>${short(r.address)}${r.excluded ? ' · Excluded' : ''}</small></span>${badge(r.flow)}<b>${Number(r.sharePctOfSupply.toFixed(2))}%</b><span class="arrow">›</span></a>`).join('')}</div>` : ''}
 ${extra ? button('all', s.all ? 'Show top 5 ↑' : 'Show all ' + rows.length + ' holders ↓', 'full quiet', `aria-expanded="${s.all}"`) : ''}
 ${t.windows ? `<small>${t.coverage} of ${rows.length - hidden} eligible addresses have complete ${s.days}-day records. ${hidden} excluded from flow totals.</small>` : ''}
 <details class="notes"><summary>Sources &amp; method</summary>${[...new Set(source)].map((x) => `<p>${e(x)}</p>`).join('')}${h.sourceUrl || h.countUrl ? external(h.sourceUrl || h.countUrl, 'View source') : ''}
 ${split ? '<p>Raw top ten includes contracts and exchanges. Below 30% is spread out, 30% to under 50% is somewhat concentrated, and 50% or more is concentrated. This describes supply only.</p>' : ''}
 ${t.windows ? '<p>Adding and trimming require more than a 1% change from the starting token balance. Blank rows lack a full window. Transfers can include deposits and withdrawals.</p>' : ''}
 ${h.storeTop10 != null ? '<p>Store top ten on Dec 23 · ' + h.storeTop10 + '%. The map uses the separately captured ranking.</p>' : ''}
 <p>Top ten share uses the displayed ranking when available. Counts may come from a different snapshot. Explorer balances are rounded. Unknown addresses may belong to services.</p></details></section>`;
}
function feed(t) {
  if (!t.xFeed.length) return '';
  return `<section class="panel feed"><h2>What X said, ${date(t.xAsOf)}</h2><p>${e(t.xNarrativeDraft?.whatXIsSaying.join(' '))}</p>
 ${t.xFeed.map((p) => `<article><div class="row"><span class="avatar">${e([...p.authorDisplayName][0])}</span><div class="grow"><b>${e(p.authorDisplayName)}</b><small>${e(p.authorHandle)} · ${compact(p.authorFollowers)} followers</small></div><small>${external(p.url, date(p.createdAtUtc))}</small></div><p class="post">${e(p.text)}</p><small>${fmt(p.likes)} likes · ${fmt(p.reposts)} reposts</small></article>`).join('')}
 <small class="caption">Selected X excerpts · Mountain time · Summarized by topic</small></section>`;
}
function story(t) {
  const a = t.story;
  if (!a) return '';
  return `<section class="panel story"><h2>About ${e(t.symbol)}</h2><p>${e(a.whatItDoes)}</p><p>${e(a.whereItCameFrom)}</p>
 ${a.keyDates.length ? `<h3>Key dates</h3>${a.keyDates.map((v) => `<div class="event"><b>${external(v.source, v.date)}</b><div>${e(v.text)}</div></div>`).join('')}` : ''}
 <small class="caption">Edited ${e(a.asOf)} · ${external(a.reference, 'Asset reference')}</small></section>`;
}
export function token(t, s) {
  const mapped = t.holders.topHolders.length > 0;
  const special =
    t.multi || t.holders.topHolders.find((h) => h.profile && h.name.includes('Multi-token'));
  const pulse = holders(t, s);
  return `<div class="identity"><div class="row">${logo(t.id, t.symbol)}<div><h1>${e(t.name)} <span>${e(t.symbol)}</span></h1><small>${e(names[t.chain])}${t.wrapped ? ' · Wrapped token' : ''} ${t.address && t.address !== 'native' ? addressButton(t.address) : ''}</small></div></div>
 ${special ? `<a class="wallet-link" href="${link(t, special)}">${idIcon(special.address)} Explore a multi-token wallet <b>→</b></a>` : ''}</div>
 <div class="token-layout ${mapped ? '' : 'simple'}"><div class="stack">${pulse}${mapped ? story(t) : feed(t)}</div><div class="stack">${mapped ? mapPanel(t, s, e, link, short, external) : story(t)}${mapped ? feed(t) : ''}</div></div>`;
}
const overlaps = (cart, lines) => lines.some((l) => cart.some((x) => x.id === l.id));
function shop(w, s) {
  const p = w.pack;
  if (!p)
    return w.quoteUnavailable
      ? '<p>Pack estimate unavailable. Reopen the wallet to retry.</p>'
      : '';
  const inCart = overlaps(s.cart, p.lines);
  const matching = p.lines.filter((l) => s.cart.some((x) => x.id === l.id));
  return `<div class="shop"><div class="between"><h3>Shop this wallet</h3><div class="switch">${[25, 50, 100].map((n) => pill('budget', n, '$' + n, n === s.budget)).join('')}</div></div>
 <div class="picks">${p.lines.map((l) => `<div>${logo(l.id, l.sym)}<span>${e(l.sym)} <b>$${l.usd}</b></span></div>`).join('')}</div>
 <div class="cost" data-quote>${money(p.totalCents)} total · ${p.signatures} signature${p.signatures === 1 ? '' : 's'}${s.preview ? ' · est.' : ''}</div>
 ${button('pack', inCart ? 'Already in your cart' : 'Copy their top 3 as a pack', 'primary full', inCart ? 'disabled' : '')}
 ${inCart && matching.length < 3 ? '<small>' + e(matching.map((l) => l.sym).join(', ')) + ' already added. Use + for the other holdings.</small>' : ''}
 <details class="notes"><summary>How this pack was built</summary>
 <p>The three largest eligible holdings are weighted by value. We skip pools under $100,000, restricted assets and orders without enough room. Each leg starts at $5.</p>
 <p>${money(p.feesCents)} fees + ${money(p.networkCents)} network costs. ${s.preview ? 'Estimate assumes local USDC, a permit on each EVM network and separate swaps.' : ''}</p></details></div>`;
}
export function wallet(w, s) {
  const top = w.portfolio[0],
    rest = w.portfolio.slice(1),
    many = rest.length > 2;
  const moves = w.recentMoves;
  const holding = (p, i) => {
    const inCart = p.id && s.cart.some((x) => x.id === p.id);
    const title = `${logo(p.id, p.token)}<div class="grow"><strong>${e(p.token)}</strong><small>${e(p.name)}${p.sharePct ? ' · ' + p.sharePct + '%' : ''}</small></div>`;
    return `<article class="holding ${i === 0 ? 'leading' : ''}" data-token="${e(p.token)}">${p.id ? `<a href="#/token/${enc(p.id)}">${title}</a>` : `<div class="row grow">${title}</div>`}
 <div class="amount"><b>${p.usd != null ? '$' + compact(p.usd) : (p.approx ? '≈ ' : '') + compact(p.balance)}</b><small>${p.usd != null ? compact(p.balance) + ' units' : 'units'}</small></div>
 ${inCart ? '<span class="added" title="Already in your cart">In cart</span>' : p.canAdd ? button('add', '+', 'plus', `aria-label="Add $${w.quickUsd} of ${e(p.token)}" data-val="${e(p.id)}"`) : `<span class="reason">${e(p.reason)}</span>`}
 </article>`;
  };
  const f = [
    ['7D', w.flows.week],
    ['30D', w.flows.month],
  ].filter((x) => x[1]);
  return `<a href="${top.id ? '#/token/' + enc(top.id) : '#/whales'}" class="back">← ${e(top.token)} holders</a>
 <div class="wallet-grid"><div class="stack"><section class="panel wallet-head">
 <div class="row">${idIcon(w.address)}<div><h1>${e(w.name)}</h1><small>${e(names[w.chain])} · ${addressButton(w.address)}</small></div></div>
 ${shop(w, s)}
 <div class="balance">${w.knownTotal ? `<div><small>Shown value · ${w.portfolio.length} holdings</small><b>$${fmt(w.knownTotal)}</b></div>` : ''}${f.map(([k, v]) => `<span><small>${e(w.symbol)} · ${k}</small>${badge(v)}<small>${v.net > 0 ? '+' : ''}${compact(v.net)} units</small></span>`).join('')}</div>
 <small class="caption">${e(w.source)} · ${e(w.asOf)} · Partial portfolio</small>
 ${w.portfolio.length === 1 && !w.excluded ? '<small>A pack needs three eligible holdings.</small>' : ''}</section>
 ${
   moves.length
     ? `<section class="panel moves"><h2>Recent transfers</h2>${moves
         .slice(0, s.moves ? moves.length : 4)
         .map(
           (m) =>
             `<div class="between"><div><b>${m.direction === 'sent' ? 'Sent' : 'Received'} ${compact(m.amount)} ${e(m.token)}</b><small>${short(m.counterparty)}</small></div>${external(m.explorer, date(m.atUtc))}</div>`,
         )
         .join(
           '',
         )}${moves.length > 4 ? button('moves', s.moves ? 'Show fewer' : 'Show all ' + moves.length + ' transfers', 'full quiet') : ''}</section>`
     : ''
 }</div>
 <div class="stack"><section class="panel portfolio"><div class="between"><h2>Holdings</h2><small>${w.portfolio.length} known</small></div>
 ${holding(top, 0)}
 ${
   rest.length
     ? `<h3>Other tokens they hold</h3><div class="grid">${rest
         .slice(0, s.expand ? rest.length : 2)
         .map((p, i) => holding(p, i + 1))
         .join(
           '',
         )}</div>${many ? button('expand', s.expand ? 'Show first 3 ↑' : 'Show ' + (rest.length - 2) + ' more holdings ↓', 'quiet full', `aria-expanded="${s.expand}"`) : ''}`
     : ''
 }
 <small class="caption">${w.portfolio.some((p) => p.canAdd) ? 'Each + adds $' + w.quickUsd + ' to the cart. ' : ''}Only observed balances appear. Ownership is unverified.</small>
 <details class="notes"><summary>Balances and sources</summary>${w.portfolio.map((p) => `<p>${e(p.token)} · ${p.approx ? '≈ ' : ''}${fmt(p.balance)} units · ${e(p.source)} · ${e(p.asOf)}</p>`).join('')}</details>
 </section></div></div>`;
}
export function board(rows, s) {
  return `<h1>Whale Leaderboard</h1><p>Largest observed positions by share of token supply. Each row represents one address in one token. Known exchanges, contracts and burns are excluded.</p>
 <div class="filters">${['', ...s.index.chains].map((k) => pill('chain', k, names[k] || 'All chains', k === s.chain)).join('')}</div>
 <div class="panel list">${rows
   .slice(0, s.limit)
   .map(
     (v, i) =>
       `<a class="leader" href="${link(v, v)}"><span class="rank">${i + 1}</span>${logo(v.id, v.symbol)}<div class="grow"><strong>${e(v.name)}</strong><small>${short(v.address)} · ${names[v.chain]}</small></div><span class="source">${e(v.source)}</span><div class="amount"><b>${Number(v.share.toFixed(3))}%</b><small>${v.approx ? '≈ ' : ''}${compact(v.balance)} ${v.wrapped ? 'Wrapped ' : ''}${e(v.symbol)}</small></div><span class="arrow">›</span></a>`,
   )
   .join('')}
 ${rows.length > s.limit ? button('more', 'Show more', 'full quiet') : ''}</div>
 <p>Partial snapshots from different dates. Unlabeled addresses may include services. HyperEVM uses a sample of native HYPE accounts.</p>`;
}
export function catalog(s, items) {
  return `<div class="between"><h1>Token intelligence</h1><b>${items.length} assets</b></div><p>Top 50 by 24-hour trading volume · Store snapshot from Dec 23</p>
 <div class="filters">${[
   ['top', 'Top 50'],
   ['maps', 'With holder maps'],
   ['all', 'All assets'],
 ]
   .map(([k, v]) => pill('filter', k, v, k === s.filter))
   .join('')}</div>
 <div class="directory">${items.map((t) => `<a class="entry" href="#/token/${enc(t.id)}">${logo(t.id, t.symbol)}<span class="grow"><b>${e(t.name)}</b><small>${e(t.symbol)} · ${names[t.chain]}</small></span><span class="amount"><b>${t.share != null ? t.share + '%' : t.holders ? (t.approx ? '≈ ' : '') + compact(t.holders) : t.map ? 'Map' : 'Story'}</b><small>${t.share != null ? 'Top 10' : t.holders ? 'Holders' : ''}</small></span></a>`).join('')}</div>`;
}
