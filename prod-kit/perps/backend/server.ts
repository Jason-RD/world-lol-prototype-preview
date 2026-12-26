import { storefront } from './storefront.ts';
import { policy, watch } from './vaults.ts';
import { createServer } from 'node:http';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { randomBytes, createHash } from 'node:crypto';
import { WebSocketServer, WebSocket } from 'ws';
import { ZodError } from 'zod';
import { Engine, initial, dec } from './engine.ts';
import { demo, publicPrices } from './market.ts';
import type { Tick } from './market.ts';
import { postgres } from './store.ts';
import { fresh, ensure } from './risk.ts';
import { Session, OrderResult } from '../contracts/schema.ts';
const assets = fileURLToPath(new URL('../public/', import.meta.url));
const json = (res: ServerResponse, data: unknown, status = 200) => {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(data));
};
const sessionKey = (token: string) => createHash('sha256').update(token).digest('hex');
async function body(req: IncomingMessage) {
  ensure(req.headers['content-type']?.split(';')[0] === 'application/json', 'CONTENT_TYPE');
  let s = '';
  req.setEncoding('utf8');
  for await (const chunk of req) {
    s += chunk;
    ensure(s.length <= 4096, 'BODY_TOO_LARGE');
  }
  try {
    return JSON.parse(s);
  } catch {
    throw Error('BAD_JSON');
  }
}
export async function createApp(
  options: {
    store?: string;
    url?: string;
    hl?: boolean;
    origin?: string;
    manual?: boolean;
    live?: boolean;
    volUrl?: string;
    requireVol?: boolean;
  } = {},
) {
  ensure(!options.live, 'LIVE_DISABLED');
  const host = options.store ? storefront(options.store) : null;
  const db = options.url ? await postgres(options.url) : null,
    now = Date.now();
  let engine = new Engine((await db?.load()) || initial(now)),
    tick = demo(now),
    fault = false,
    stopping = false;
  if (options.requireVol || options.volUrl) engine.volReport = null;
  const stopVol = options.volUrl ? watch(options.volUrl, (v) => (engine.volReport = v)) : () => {};
  const tape: Tick[] = [],
    sockets = new Map<WebSocket, string>(),
    limits = new Map<string, number[]>();
  if (!options.hl) for (let i = 7200; i > 0; i--) tape.push(demo(now - i * 500));
  else tick = { ...tick, at: 0, bids: [], asks: [] };
  const wss = new WebSocketServer({ noServer: true, maxPayload: 512 });
  let chain = Promise.resolve<void>(undefined);
  const queue = <T>(fn: () => Promise<T>): Promise<T> => {
    const job = chain.then(fn);
    chain = job.then(
      () => {},
      () => {},
    );
    return job;
  };
  const state = (id: string) => engine.frame(id, tick, Date.now(), fault ? 'STORAGE_PAUSED' : '');
  function push() {
    for (const [ws, id] of sockets)
      if (ws.readyState === WebSocket.OPEN) {
        if (ws.bufferedAmount > 512000) ws.terminate();
        else ws.send(JSON.stringify(state(id)));
      }
  }
  async function commit(t?: Tick) {
    if (db && (engine.dirty || t)) {
      try {
        await db.save(engine.s, engine.entries, t);
      } catch (e) {
        fault = true;
        console.error('Storage unavailable. Restart after reconciliation.');
        for (const ws of sockets.keys()) ws.close(1011);
        throw Error('STORAGE_PAUSED');
      }
    }
    engine.entries = [];
    engine.dirty = false;
  }
  function accept(t: Tick) {
    if (stopping || fault || t.at <= tick.at) return;
    void queue(async () => {
      if (fault) return;
      const valid = engine.step(t, Date.now());
      tick = t;
      if (valid) {
        tape.push(t);
        while (tape.length && tape[0].at < t.at - 3700000) tape.shift();
      }
      await commit(t);
      push();
    }).catch(() => {
      fault = true;
      for (const ws of sockets.keys()) ws.close(1011);
    });
  }
  function candles(sec: number) {
    const out: number[][] = [];
    for (const x of tape) {
      const time = Math.floor(x.at / 1000 / sec) * sec,
        px = dec(x.mid),
        r = out.at(-1);
      const depth = x.asks.concat(x.bids).reduce((s, v) => s + v[1], 0);
      // Last observed top-of-book depth, never masquerades as executed volume.
      if (!r || r[0] !== time) out.push([time, px, px, px, px, depth, Number(x.rate), x.volume]);
      else {
        r[2] = Math.max(r[2], px);
        r[3] = Math.min(r[3], px);
        r[4] = px;
        r[5] = depth;
        r[6] = Number(x.rate);
        r[7] += x.volume;
      }
    }
    return out.slice(-150);
  }
  function identity(req: IncomingMessage) {
    const token = req.headers.cookie?.match(/(?:^|;\s*)wl_perps=([A-Za-z0-9_-]{43})(?:;|$)/)?.[1];
    return token ? sessionKey(token) : '';
  }
  function origin(req: IncomingMessage) {
    return options.origin || 'http://' + req.headers.host;
  }
  function limit(key: string, max: number, span: number) {
    const at = Date.now(),
      recent = (limits.get(key) || []).filter((x) => at - x < span);
    ensure(recent.length < max, 'RATE_LIMIT');
    recent.push(at);
    limits.set(key, recent);
  }
  const server = createServer(async (req, res) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'same-origin');
    res.setHeader(
      'Content-Security-Policy',
      "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; connect-src 'self' ws: wss:; frame-ancestors 'self'; base-uri 'none'; object-src 'none'",
    );
    try {
      const url = new URL(req.url || '/', 'http://localhost'),
        path = url.pathname,
        m = req.method;
      if (path === '/healthz' && m === 'GET') {
        const ok = !fault && fresh(tick, Date.now());
        return json(
          res,
          {
            book: 'paper',
            ready: ok,
            storage: fault ? 'paused' : db ? 'postgres' : 'memory',
            feed: options.hl ? 'hyperliquid' : 'demo',
          },
          ok ? 200 : 503,
        );
      }
      if (!path.startsWith('/v1/')) {
        if (host && (m === 'GET' || m === 'HEAD')) return host(path, req, res);
        ensure(m === 'GET', 'NOT_FOUND');
        let file = path.replace(/^\/lane2\//, '/').slice(1);
        if (!file || /^perps(?:\/.*)?$|^perp-tokens(?:\/.*)?$/.test(file)) file = 'index.html';
        ensure(/^[a-zA-Z0-9._-]+\.(js|html|svg|woff2|css|json|txt)$/.test(file), 'NOT_FOUND');
        const type: Record<string, string> = {
          html: 'text/html; charset=utf-8',
          js: 'text/javascript',
          woff2: 'font/woff2',
          css: 'text/css',
          json: 'application/json',
          svg: 'image/svg+xml',
          txt: 'text/plain',
        };
        let data;
        try {
          data = readFileSync(join(assets, file));
        } catch {
          throw Error('NOT_FOUND');
        }
        res.setHeader('Content-type', type[file.split('.').pop()!]);
        res.end(data);
        return;
      }
      ensure(!fault, 'STORAGE_PAUSED');
      ensure(!req.headers.origin || req.headers.origin === origin(req), 'ORIGIN');
      if (m !== 'GET') ensure(req.headers['x-wl-demo'] === '1', 'ORIGIN');
      if (/^\/v1\/(?:deposits|withdrawals|live|sign|wallet|mint)/.test(path)) throw Error('LIVE_DISABLED');
      const input = m === 'POST' || m === 'PUT' ? await body(req) : null;
      let id = identity(req);
      if (m === 'GET' && path === '/v1/vol-capacity') {
        return queue(async () => {
          if (fault) return json(res, { error: 'STORAGE_PAUSED' }, 503);
          const v = policy(engine.volReport, Date.now());
          return json(res, {
            source: v.source,
            sizeUsd: dec(v.size),
            observedAtMs: v.observedAtMs,
            heldUsd: dec(engine.s.users[id]?.holdings.VOL || 0n),
          });
        });
      }
      await queue(async () => {
        ensure(!fault, 'STORAGE_PAUSED');
        if (path === '/v1/paper/session' && m === 'POST') {
          const { referrer } = Session.parse(input);
          if (!engine.s.users[id]) {
            limit('ip' + req.socket.remoteAddress, 120, 60000);
            const secret = randomBytes(32).toString('base64url');
            id = sessionKey(secret);
            engine.create(id, Date.now(), referrer);
            res.setHeader(
              'Set-Cookie',
              'wl_perps=' +
                secret +
                '; Path=/v1; HttpOnly; SameSite=Strict; Max-Age=2592000' +
                (origin(req).startsWith('https:') ? '; Secure' : ''),
            );
          }
          await commit();
          return json(res, state(id));
        }
        const a = engine.account(id);
        if (m === 'GET') {
          limit(id, 10, 1000);
          if (path === '/v1/account') return json(res, state(id));
          if (path === '/v1/account/history')
            return json(res, {
              fills: a.fills,
              funding: a.funding,
              awards: a.awards,
            });
          if (path === '/v1/status') return json(res, state(id).status);
          if (path === '/v1/leaderboard') return json(res, state(id).boards);
          if (path === '/v1/candles') {
            const sec = Number(url.searchParams.get('seconds') || 15);
            ensure([5, 15, 30, 60].includes(sec), 'BAD_INTERVAL');
            return json(res, candles(sec));
          }
          if (path.startsWith('/v1/orders/')) {
            const o = a.orders.find((v) => v.clientOrderId === path.slice(11));
            ensure(o, 'ORDER_MISSING');
            return json(res, OrderResult.parse(o));
          }
        }
        limit('post' + id, 20, 1000);
        let data: unknown,
          status = 200;
        if (m === 'POST' && path === '/v1/orders') {
          data = engine.submit(id, input, tick, Date.now());
          status = 202;
        } else if (m === 'DELETE' && path.startsWith('/v1/orders/')) data = engine.cancel(id, path.slice(11));
        else if (m === 'POST' && path === '/v1/perp-tokens') data = engine.buy(id, input, Date.now(), tick);
        else if (m === 'PUT' && path === '/v1/account/settings') {
          engine.settings(id, input);
          data = a.settings;
        } else if (m === 'POST' && path === '/v1/paper/refill') {
          ensure(JSON.stringify(input) === '{}', 'INVALID_BODY');
          engine.refill(id, Date.now());
          data = state(id);
        } else throw Error('NOT_FOUND');
        await commit();
        json(res, data, status);
        push();
      });
    } catch (e) {
      const msg = e instanceof ZodError ? 'INVALID_BODY' : (e as Error).message,
        code = /^[A-Z_]+$/.test(msg) ? msg : 'INTERNAL';
      const statuses: Record<string, number> = {
        UNAUTHORIZED: 401,
        ORIGIN: 403,
        LIVE_DISABLED: 403,
        NOT_FOUND: 404,
        ORDER_MISSING: 404,
        ID_CONFLICT: 409,
        RATE_LIMIT: 429,
        STORAGE_PAUSED: 503,
        INTERNAL: 500,
      };
      if (!res.headersSent) json(res, { error: code }, statuses[code] || 400);
    }
  });
  server.on('upgrade', (req, socket, head) => {
    const id = identity(req);
    if (
      fault ||
      req.url !== '/v1/ws' ||
      req.headers.origin !== origin(req) ||
      !engine.s.users[id] ||
      [...sockets.values()].filter((x) => x === id).length >= 5
    ) {
      socket.destroy();
      return;
    }
    wss.handleUpgrade(req, socket, head, (ws) => {
      sockets.set(ws, id);
      ws.on('close', () => sockets.delete(ws));
      ws.on('error', () => ws.terminate());
      ws.on('message', () => ws.close(1008));
      void queue(async () => {
        if (!fault && ws.readyState === 1) ws.send(JSON.stringify(state(id)));
      });
    });
  });
  const timer = setInterval(() => {
    if (!options.manual && !options.hl) accept(demo(Date.now()));
    else if (!fresh(tick, Date.now()) && !fault) void queue(async () => push());
  }, 500);
  const stopFeed = options.hl ? publicPrices(accept) : () => {};
  return {
    server,
    accept,
    engine,
    async stop() {
      stopping = true;
      stopFeed();
      stopVol();
      clearInterval(timer);
      for (const ws of sockets.keys()) ws.terminate();
      wss.close();
      server.closeAllConnections();
      await new Promise<void>((r) => server.close(() => r()));
      await chain;
      await db?.end();
    },
  };
}
