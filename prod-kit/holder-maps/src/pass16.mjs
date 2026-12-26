import { key, pack } from '../public/model.mjs';
// Pair the network code at each index with the address at that same index.
// A ticker, an array position alone or another network's record is never a match.
export function attachHolderData(coins, addr, db) {
  const i = Object.fromEntries(coins.col.map((name, index) => [name, index]));
  for (const name of ['id', 'chains', 'home', 'holders', 'top10'])
    if (i[name] == null) throw Error('Missing column ' + name);
  const panels = new Map(),
    patched = [];
  const rows = coins.rows.map((row) => {
    const id = row[i.id],
      networks = row[i.chains],
      addresses = addr[id] || [];
    const scoped = db.tokens.filter((t) => (t.storeId || t.id) === id);
    if (!scoped.length) return row.slice();
    const out = row.slice();
    out[i.holders] = null;
    out[i.top10] = null;
    if (!Array.isArray(networks) || networks.length !== addresses.length) return out;
    networks.forEach((code, j) => {
      const chain = coins.chains[code],
        a = addresses[j];
      if (!chain || !a) return;
      const hits = scoped.filter(
        (t) => t.rows.length && t.chain === chain && key(chain, t.contract) === key(chain, a),
      );
      if (hits.length !== 1) return;
      const t = hits[0];
      panels.set(id + '|' + key(chain, a), t);
      if (code === row[i.home]) {
        out[i.holders] = t.count;
        out[i.top10] = t.top10;
        patched.push(id);
      }
    });
    return out;
  });
  return {
    coins: { ...coins, rows },
    patched,
    lookup: (id, chain, a) => (a ? panels.get(id + '|' + key(chain, a)) || null : null),
  };
}
// For the Pass 16 cart, pass homeLeg from prod-kit/holder.js and the host's route-level checks.
// All 3 legs are rechecked with existing cart amounts before producing a preview.
export function previewForStore(db, user, budget, { homeLeg, resolve, inCart = () => 0, owned = [] }) {
  const scoped = {
    ...db,
    pools: db.pools.map((p) => {
      const coin = resolve(p.id, p.chain, p.contract);
      const held = inCart(p.id, p.chain);
      const ok = coin && homeLeg(coin) && Number.isFinite(held) && held >= 0;
      return {
        ...p,
        allowed: !!(ok && p.allowed),
        room: ok && Number.isFinite(p.room) ? Math.min(p.room, p.depth) - 10 * held : null,
      };
    }),
  };
  return pack(scoped, user, budget, owned);
}
