// Local-file Demo only. A server session can never fall back to this book.
// Maintain one book across route changes in this tab. Dispose on document close.
import { Engine, initial } from '../backend/engine.ts';
import { demo } from '../backend/demo-ticks.ts';
import vaults from '../public/ensemble.json' with { type: 'json' };

function localBook() {
  const now = Date.now(),
    engine = new Engine(initial(now)),
    id = 'this-tab';
  engine.create(id, now);
  let tick = demo(now);
  const listeners = new Set<(frame: unknown) => void>();
  const frame = () => engine.frame(id, tick, Date.now());
  function send() {
    engine.entries = [];
    const data = frame();
    for (const update of listeners) update(data);
  }
  setInterval(() => {
    const next = demo(Date.now());
    if (next.at <= tick.at) return;
    tick = next;
    engine.step(tick, tick.at);
    send();
  }, 500);
  function bars(seconds: number) {
    const end = Math.floor(tick.at / (seconds * 1000)) * seconds;
    return Array.from({ length: 150 }, (_, i) => {
      const t = end - (149 - i) * seconds,
        row = [t, 0, 0, Infinity, 0, 0, 0, 0];
      for (let ms = t * 1000; ms < Math.min((t + seconds) * 1000, tick.at + 1); ms += 500) {
        const x = demo(ms),
          px = Number(x.mid) / 1e6;
        row[1] ||= px;
        row[2] = Math.max(px, row[2]);
        row[3] = Math.min(px, row[3]);
        row[4] = px;
        row[5] = x.asks.concat(x.bids).reduce((s, r) => s + r[1], 0);
        row[6] = Number(x.rate);
        row[7] += x.volume;
      }
      return row;
    });
  }
  return {
    vaults,
    subscribe(cb: (data: unknown) => void) {
      listeners.add(cb);
      cb(frame());
      return () => listeners.delete(cb);
    },
    async request(url: string, method: string, body: unknown) {
      const now = Date.now();
      if (url === '/paper/session' || url === '/account') return frame();
      if (url.startsWith('/candles?')) return bars(Number(url.split('=')[1]));
      let result: unknown;
      if (url === '/orders' && method === 'POST') result = engine.submit(id, body, tick, now);
      else if (url.startsWith('/orders/') && method === 'DELETE') result = engine.cancel(id, url.slice(8));
      else if (url === '/perp-tokens' && method === 'POST') result = engine.buy(id, body, now, tick);
      else if (url === '/account/settings' && method === 'PUT') engine.settings(id, body);
      else if (url === '/paper/refill' && method === 'POST') {
        engine.refill(id, now);
        result = frame();
      } else throw Error('NOT_FOUND');
      send();
      return result;
    },
  };
}
export const book = localBook();
