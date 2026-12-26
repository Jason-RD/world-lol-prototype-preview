// Position graph components deterministically. Only sourced edges enter the renderer.
export function layout(holders, edges, groups, hide) {
  const nodes = new Map(),
    known = new Set(holders.map((h) => h.address));
  for (const h of holders)
    if (!hide || !h.excluded)
      nodes.set(h.address, { ...h, r: 14 + Math.min(37, 6 * Math.sqrt(h.sharePctOfSupply)) });
  const links = [];
  for (const l of edges) {
    if ([l.from, l.to].some((a) => known.has(a) && !nodes.has(a))) continue;
    for (const a of [l.from, l.to])
      if (!nodes.has(a)) nodes.set(a, { address: a, r: 6, peer: true });
    links.push(l);
  }
  const all = [...nodes.values()];
  const root = (n) => (n.parent === n ? n : (n.parent = root(n.parent)));
  const join = (a, b) => {
    if (a && b) root(b).parent = root(a);
  };
  all.forEach((n) => (n.parent = n));
  for (const l of links) join(nodes.get(l.from), nodes.get(l.to));
  for (const list of groups || []) {
    const active = list.filter((a) => nodes.has(a));
    for (const a of active) join(nodes.get(active[0]), nodes.get(a));
  }
  const sets = new Map();
  for (const n of all) {
    const a = root(n);
    if (!sets.has(a)) sets.set(a, []);
    sets.get(a).push(n);
  }
  const grouped = [...sets.values()].sort((a, b) => b.length - a.length);
  const anchors = [
    [0.28, 0.36],
    [0.74, 0.65],
    [0.3, 0.8],
    [0.73, 0.18],
    [0.48, 0.35],
    [0.5, 0.68],
  ];
  const W = 510,
    H = 306;
  grouped.forEach((items, i) => {
    const angle = i * 2.39996,
      dist = Math.min(1, Math.sqrt((i + 0.5) / grouped.length));
    const [x, y] =
      items.length > 1
        ? anchors[i % 6]
        : [0.5 + 0.42 * dist * Math.cos(angle), 0.5 + 0.39 * dist * Math.sin(angle)];
    items.forEach((n, j) => {
      n.color = n.peer
        ? 'peer'
        : n.excluded
          ? 'excluded'
          : items.length > 1
            ? 'group' + (i % 3)
            : 'plain';
      n.g = i;
      n.ax = x * W;
      n.ay = y * H;
      n.x = n.ax + (j ? 55 * Math.cos(j * 2.4) : 0);
      n.y = n.ay + (j ? 55 * Math.sin(j * 2.4) : 0);
    });
  });
  for (let k = 0; k < 180; k++) {
    for (const n of all) {
      const f = k < 135 ? 0.045 : 0.002;
      n.x += f * (n.ax - n.x);
      n.y += f * (n.ay - n.y);
      for (const m of all) {
        if (m === n) continue;
        const x = n.x - m.x || 0.00001,
          y = n.y - m.y || 0.00002,
          d = Math.hypot(x, y);
        const gap = n.r + m.r + (n.g === m.g ? 14 : 10);
        if (d < gap) {
          const p = ((gap - d) * 0.52) / d;
          n.x += p * x;
          n.y += p * y;
          m.x -= p * x;
          m.y -= p * y;
        }
      }
      const p = n.r + 6;
      n.x = Math.max(p, Math.min(W - p, n.x));
      n.y = Math.max(p, Math.min(H - p, n.y));
    }
  }
  return { all, links, groups: grouped.filter((g) => g.length > 1), nodes, W, H };
}
export function mapPanel(t, { hide, selection, zoom }, e, link, short, external) {
  const h = t.holders,
    m = layout(h.topHolders, h.links, h.clusters, hide);
  const sel =
    m.nodes.get(selection) ||
    m.all.find((n) => n.rank === 8 && n.profile) ||
    m.all.find((n) => !n.excluded && !n.peer) ||
    m.all[0];
  const edges = m.links
    .map((l) => {
      const a = m.nodes.get(l.from),
        b = m.nodes.get(l.to);
      return `<line x1="${a.x}" x2="${b.x}" y1="${a.y}" y2="${b.y}" stroke-width="${Math.min(4, 1.6 + Math.log(l.count))}"/>`;
    })
    .join('');
  const circles = m.all
    .map(
      (n) =>
        `<g class="bubble ${n.color}" role="button" aria-pressed="${n === sel}" tabindex="0" aria-label="${e(n.peer ? 'Transfer counterparty ' + short(n.address) : n.name + ' · ' + n.sharePctOfSupply + '%')}" data-node="${e(n.address)}" transform="translate(${n.x} ${n.y})"><circle r="${n.r}"/>${n === sel ? `<circle class="focus" r="${n.r + 4}"/>` : ''}${n.peer ? '' : `<text y="5">${n.rank}</text>`}</g>`,
    )
    .join('');
  const edgesHere = m.links.filter((l) => l.from === sel?.address || l.to === sel?.address);
  const source = edgesHere.find((l) => l.url);
  const linked = edgesHere.reduce((s, l) => s + l.count, 0);
  const detail = sel
    ? `<div class="chosen"><div><strong>${sel.peer ? 'Transfer counterparty' : e(sel.name)}</strong><small>${short(sel.address)} ${sel.peer ? '' : ' · ' + sel.sharePctOfSupply + '%'}${linked ? ' · ' + linked + ' transfer' + (linked === 1 ? '' : 's') : ''}</small></div>${sel.peer ? (source ? external(source.url, 'See transfer') : '') : `<a class="textlink" href="${link(t, sel)}">Wallet →</a>`}</div>`
    : '';
  const x = Math.max(0, Math.min(m.W - m.W / zoom, (sel?.x || 255) - m.W / zoom / 2)),
    y = Math.max(0, Math.min(m.H - m.H / zoom, (sel?.y || 153) - m.H / zoom / 2));
  return `<section class="panel map"><div class="between"><h2>Holder clusters</h2><button data-act="zoom" class="mini" aria-label="Zoom holder map">${zoom === 1 ? 'Zoom +' : 'Reset'}</button></div>
 <div class="plot"><svg class="graph" viewBox="${x} ${y} ${m.W / zoom} ${m.H / zoom}" aria-label="Holder map by rank" role="group">${edges}${circles}</svg></div>
 <div class="between map-tools"><small>${m.groups.length ? m.groups.length + ' linked groups' : 'Ranked by share'} · ${m.all.filter((n) => !n.peer).length} holders</small>${h.topHolders.some((h) => h.excluded) && h.topHolders.some((h) => !h.excluded) ? `<button data-act="exclude" class="quiet" aria-pressed="${hide}">${hide ? 'Show' : 'Hide'} excluded</button>` : ''}</div>
 ${detail}
 <small class="caption">${m.links.length ? 'Lines show recorded transfers. Small dots are counterparties. Links do not prove common ownership.' : 'Bubble size reflects supply share. Proximity alone says nothing about ownership.'} ${!hide && h.topHolders.some((h) => h.excluded) ? 'Gray marks known contracts, exchanges and other excluded addresses.' : ''}</small></section>`;
}
