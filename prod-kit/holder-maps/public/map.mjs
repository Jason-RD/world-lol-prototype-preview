// Rank labels stay visible for very small balances. Outside addresses are squares, never sized as balances.
export function layout(t, width, height, hide = false, links = true) {
  const holders = t.rows.filter((h) => !hide || !h.excluded);
  const excluded = new Set(t.rows.filter((h) => hide && h.excluded).map((h) => h.address));
  const edges = links
    ? t.edges
        .map((e, index) => ({ ...e, index }))
        .filter((e) => !excluded.has(e.from) && !excluded.has(e.to))
    : [];
  const ids = new Set(holders.map((r) => r.address));
  const extra = [...new Set(edges.flatMap((e) => [e.from, e.to]))].filter((a) => !ids.has(a));
  const nodes = [
    ...holders,
    ...extra.map((address, i) => ({
      address,
      peer: true,
      rank: i + 1,
      name: 'Outside address ' + (i + 1),
    })),
  ];
  if (!nodes.length) return { nodes: [], edges: [] };
  const max = Number(holders[0].balance),
    small = width < 500,
    base = small ? 11.8 : 15,
    alpha = small ? 61 : 87;
  const total = holders.reduce((s, r) => s + Math.sqrt(Number(r.balance) / max), 0);
  const factor = Math.min(1, Math.sqrt(7 / total)),
    gap = small ? 7 : 13;
  for (let scale = 1; scale > 0.22; scale *= 0.91) {
    const placed = [],
      byId = new Map();
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i],
        r =
          (node.peer ? base * 0.81 : base + alpha * factor * Math.sqrt(Number(node.balance) / max)) *
          scale;
      const linked = edges
        .filter((e) => [e.from, e.to].includes(node.address))
        .map((e) => byId.get(e.from === node.address ? e.to : e.from))
        .filter(Boolean);
      let best = Infinity,
        choice;
      // Choose an open spot near the centre or a connected node. No relationship is inferred from geometry.
      const stride = small ? 7 : 10;
      for (let x = r + 9; x <= width - r - 9; x += stride)
        for (let y = r + 9; y <= height - r - 9; y += stride) {
          if (x - r < 114 && y + r > height - 43) continue;
          if (placed.some((p) => (x - p.x) ** 2 + (y - p.y) ** 2 < (r + p.r + gap) ** 2)) continue;
          const dx = (x - width * 0.49) / width,
            dy = (y - height * 0.5) / height;
          const attract = linked.reduce(
            (s, p) => s + ((p.x - x) ** 2 + (p.y - y) ** 2) / (width * height),
            0,
          );
          const cost = dx * dx + dy * dy + (attract * 2) / Math.max(1, linked.length);
          if (cost < best) {
            best = cost;
            choice = { ...node, r, x, y };
          }
        }
      if (!choice) break;
      placed.push(choice);
      byId.set(choice.address, choice);
    }
    if (placed.length === nodes.length) return { nodes: placed, edges };
  }
  throw Error('Map does not fit');
}
export const esc = (s) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (k) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[k],
  );
export const pct = (n) => (n == null ? '' : n > 0 && n < 0.01 ? '<0.01%' : n.toFixed(2) + '%');
export function draw(t, { mobile = false, hide = false, links = true, selected = 0 } = {}) {
  const w = mobile ? 350 : 770,
    h = mobile ? 345 : 420;
  const { nodes, edges } = layout(t, w, h, hide, links);
  if (!nodes.length)
    return '<p class="empty">All shown accounts are filtered. Turn off the filter to see them.</p>';
  const byId = new Map(nodes.map((n) => [n.address, n]));
  const paths = edges
    .map((e) => {
      const a = byId.get(e.from),
        b = byId.get(e.to),
        dx = b.x - a.x,
        dy = b.y - a.y,
        d = Math.hypot(dx, dy);
      const x = a.x + (dx * (a.r + 1)) / d,
        y = a.y + (dy * (a.r + 1)) / d,
        xx = b.x - (dx * (b.r + 3)) / d,
        yy = b.y - (dy * (b.r + 3)) / d;
      // Choose a curve with the fewest crossings of unrelated bubbles.
      const blockers = nodes.filter((n) => n !== a && n !== b);
      let bend = 0,
        lowest = Infinity;
      for (const offset of [1, -1, 2, -2, 3, -3, 4, -4, 6, -6, 8, -8]) {
        const k = offset * Math.min(0.2, 30 / d);
        let penalty = Math.abs(offset) * 0.05;
        for (let i = 1; i < 20; i++) {
          const f = i / 20,
            px = x + (xx - x) * f - 2 * f * (1 - f) * k * dy,
            py = y + (yy - y) * f + 2 * f * (1 - f) * k * dx;
          if (px < 2 || py < 2 || px > w - 2 || py > h - 2 || (px < 110 && py > h - 40)) {
            penalty += 100;
            continue;
          }
          for (const n of blockers) if ((n.x - px) ** 2 + (n.y - py) ** 2 < (n.r + 2) ** 2) penalty += 1;
        }
        if (penalty < lowest) {
          lowest = penalty;
          bend = k;
        }
        if (lowest < 1) break;
      }
      const path = `M${x} ${y}Q${(x + xx) / 2 - bend * dy} ${(y + yy) / 2 + bend * dx} ${xx} ${yy}`;
      return `<g data-edge="${e.index}" class="edge ${e.kind}" role="button" tabindex="0" aria-label="Transfer ${e.index + 1}, ${esc(a.name)} to ${esc(b.name)}"><path d="${path}" class="hit"/><path d="${path}" marker-end="url(#tip)" class="trace"/></g>`;
    })
    .join('');
  const circles = nodes
    .map((n) => {
      const big = n.r > 35,
        active = !n.peer && selected === n.rank;
      const lines = big && n.share != null;
      const title = n.peer
        ? 'Outside address · ' + n.address
        : n.name + ' · ' + n.balance + ' ' + t.measured;
      return `<g tabindex="0" role="button" aria-label="${esc(title)}" transform="translate(${n.x} ${n.y})" class="node ${n.peer ? 'peer' : n.excluded ? 'known' : 'unknown'} ${active ? 'active' : ''}" ${n.peer ? 'data-edge="' + edges.find((e) => [e.from, e.to].includes(n.address)).index + '"' : 'data-rank="' + n.rank + '"'}><title>${esc(title)}</title>
   ${n.peer ? `<rect x="${-n.r * 0.73}" y="${-n.r * 0.73}" width="${n.r * 1.46}" height="${n.r * 1.46}" rx="3" transform="rotate(45)"/>` : `<circle r="${n.r}"/><text y="${lines ? -5 : 4}" font-size="${Math.min(n.r * 0.99, big ? 22 : 13)}">${n.rank}</text>${lines ? `<text y="15" font-size="${Math.min(14, n.r * 0.32)}">${esc(pct(n.share))}</text>` : ''}`}
   </g>`;
    })
    .join('');
  return `<svg class="bubbles" role="group" aria-label="${esc(t.measured)} balances and transfers" viewBox="0 0 ${w} ${h}"><defs><marker id="tip" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path fill="#E5203F" d="M0 0L5 2.5L0 5Z"/></marker></defs>${paths}${circles}</svg>`;
}
