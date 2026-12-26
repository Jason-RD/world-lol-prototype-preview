import WebSocket from 'ws';
import { U, ensure, fresh } from './risk.ts';
export type Tick = {
  volume: number;
  at: number;
  mid: bigint;
  mark: bigint;
  rate: bigint;
  bids: number[][];
  asks: number[][];
  source: 'Demo' | 'Hyperliquid';
};
export { demo } from './demo-ticks.ts';
function positive(v: unknown) {
  const n = Number(v);
  ensure(Number.isFinite(n) && n > 0 && n <= 10000000, 'BAD_FEED');
  return n;
}
export function parseLevel(level: { px: string; sz: string }) {
  return [positive(level.px), positive(level.sz)];
}
export function feed() {
  let ctx: { mark: bigint; rate: bigint; at: number } | undefined;
  let last = 0,
    volume = 0;
  const trades = new Set<number>();
  return (data: string, now: number): Tick | null => {
    const { channel, data: d } = JSON.parse(data);
    if (channel === 'trades' && Array.isArray(d)) {
      for (const tr of d)
        if (
          tr.coin === 'BTC' &&
          Number.isSafeInteger(tr.tid) &&
          !trades.has(tr.tid) &&
          now - tr.time >= 0 &&
          now - tr.time < 3000
        ) {
          volume += positive(tr.sz);
          trades.add(tr.tid);
          if (trades.size > 10000) trades.delete(trades.values().next().value!);
        }
      return null;
    }
    if (d?.coin !== 'BTC') return null;
    if (channel === 'activeAssetCtx') {
      const mark = BigInt(Math.round(positive(d.ctx.markPx) * 1e6)),
        rate = BigInt(Math.round(Number(d.ctx.funding) * 1e6));
      ensure(
        typeof d.ctx.funding === 'string' && d.ctx.funding.length > 0 && rate > -U && rate < U,
        'BAD_RATE',
      );
      ctx = { at: now, mark, rate };
    }
    if (
      channel !== 'l2Book' ||
      !ctx ||
      now - ctx.at >= 3000 ||
      !Number.isSafeInteger(d.time) ||
      d.time <= last ||
      d.time > now ||
      now - d.time >= 3000
    )
      return null;
    const [bids, asks] = d.levels.map((l: { px: string; sz: string }[]) =>
      l.slice(0, 8).map(parseLevel),
    ) as number[][][];
    ensure(bids[0][0] < asks[0][0], 'CROSSED_BOOK');
    const mid = BigInt(Math.round((bids[0][0] + asks[0][0]) * 5e5));
    last = d.time;
    const v = volume;
    volume = 0;
    return {
      volume: v,
      at: d.time,
      mid,
      mark: ctx.mark,
      rate: ctx.rate,
      bids,
      asks,
      source: 'Hyperliquid',
    };
  };
}
export function publicPrices(accept: (t: Tick) => void) {
  let closed = false,
    socket: WebSocket,
    timer: NodeJS.Timeout;
  function connect() {
    const read = feed();
    socket = new WebSocket('wss://api.hyperliquid.xyz/ws', {
      handshakeTimeout: 5000,
    });
    let seen = Date.now();
    const watchdog = setInterval(() => {
      if (Date.now() - seen > 10000) socket.terminate();
    }, 2000);
    socket.on('open', () => {
      for (const type of ['activeAssetCtx', 'l2Book', 'trades'])
        socket.send(
          JSON.stringify({
            method: 'subscribe',
            subscription: { type, coin: 'BTC' },
          }),
        );
    });
    socket.on('message', (v) => {
      try {
        const t = read(v.toString(), Date.now());
        if (t) {
          seen = Date.now();
          accept(t);
        }
      } catch {
        socket.terminate();
      }
    });
    socket.on('error', () => socket.terminate());
    socket.on('close', () => {
      clearInterval(watchdog);
      if (!closed) timer = setTimeout(connect, 2500);
    });
  }
  connect();
  return () => {
    closed = true;
    clearTimeout(timer);
    socket.terminate();
  };
}
