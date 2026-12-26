import { createServer } from 'node:http';
import { readFileSync, statSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { extname } from 'node:path';
import { root, read } from './build.mjs';
import { statePath } from './refresh.mjs';
import { leaderRows, profile, pack, panel, chains } from '../public/model.mjs';
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain',
};
export function server() {
  let db = read('public/snapshot.json'),
    version;
  return createServer((req, res) => {
    const send = (status, value, type = 'application/json') => {
      res.writeHead(status, {
        'Content-Type': type,
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'no-referrer',
        'Content-Security-Policy':
          "default-src 'self'; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'",
      });
      res.end(type === 'application/json' ? JSON.stringify(value) : value);
    };
    try {
      if (req.method !== 'GET' && req.method !== 'HEAD') return send(405, { error: 'Read only' });
      const { pathname: p, searchParams: q } = new URL(req.url, 'http://localhost');
      const m = statSync(statePath, { throwIfNoEntry: false })?.mtimeMs;
      if (m && m !== version) {
        db = JSON.parse(readFileSync(statePath, 'utf8')).db;
        version = m;
      }
      if (p === '/snapshot.json') return send(200, db);
      const parts = p.split('/'),
        c = parts[3],
        a = parts[4];
      if (p.startsWith('/api/holders/')) {
        const t = panel(db, parts[3], q.get('chain'), q.get('contract') || '');
        return t ? send(200, t) : send(404, null);
      }
      if (parts[1] === 'api' && parts[2] === 'whales' && Object.hasOwn(chains, c))
        return send(200, leaderRows(db, c, q.get('coin') || ''));
      if (parts[1] === 'api' && parts[2] === 'wallet' && a) {
        const w = profile(db, c, a, q.get('from'));
        return w
          ? send(200, { ...w, pack: pack(db, w, Number(q.get('budget') || 50)) })
          : send(404, null);
      }
      const f = p === '/' ? '/index.html' : p;
      if (!/^\/(assets\/)?[\w.-]+$/.test(f) || !mime[extname(f)]) return send(404, null);
      send(200, readFileSync(root + 'public' + f), mime[extname(f)]);
    } catch (e) {
      send(e.code === 'ENOENT' ? 404 : 500, null);
    }
  });
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const s = server();
  s.listen(Number(process.env.PORT || 4175), '127.0.0.1', () =>
    console.log('http://127.0.0.1:' + s.address().port),
  );
}
