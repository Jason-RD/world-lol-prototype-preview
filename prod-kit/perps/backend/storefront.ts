import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import type { IncomingMessage, ServerResponse } from 'node:http';

const mime: Record<string, string> = {
  html: 'text/html; charset=utf-8',
  js: 'text/javascript; charset=utf-8',
  css: 'text/css',
  svg: 'image/svg+xml',
  json: 'application/json',
  woff2: 'font/woff2',
  webp: 'image/webp',
  png: 'image/png',
  txt: 'text/plain',
};

// Only the built store may be served. The API, sessions and upgrade handler
// stay on the same origin. There is no filesystem fallback to source or SQL.
export function storefront(root: string) {
  const cache = new Map<string, Buffer>();
  return (path: string, req: IncomingMessage, res: ServerResponse) => {
    const entry = /^\/(perps|perp-tokens)(\/[A-Za-z0-9_-]+){0,2}\/?$/.test(path);
    const file =
      entry || path === '/store-app.html'
        ? 'index.html'
        : ['/', '/index.html', '/store/', '/store/index.html'].includes(path)
          ? 'home.html'
          : path.replace(/^\/(store\/)?/, '');
    if (
      !/^(?:(?:brand|chains|css|data(?:\/p)?|fonts|js|logos|lane2)\/)?[A-Za-z0-9_-][A-Za-z0-9_.-]*\.(?:html|js|css|svg|json|woff2|webp|png|txt)$/.test(
        file,
      )
    )
      throw Error('NOT_FOUND');
    const ext = file.split('.').pop()!;
    const gzip =
      /\bgzip\b/.test(req.headers['accept-encoding'] || '') && !['woff2', 'png', 'webp'].includes(ext);
    const key = file + ':' + gzip;
    let buf = cache.get(key);
    if (!buf) {
      try {
        buf = readFileSync(join(root, file));
      } catch {
        throw Error('NOT_FOUND');
      }
      if (ext === 'html') {
        const doc = buf
          .toString()
          .replace('<body>', '<body data-book="server">')
          .replace(/<script>if\(location.hash.length>2\).*?<\/script>/, '')
          .replace('<head>', '<head><base href="/">');
        buf = Buffer.from(doc);
      }
      if (gzip) buf = gzipSync(buf, { level: 6 });
      cache.set(key, buf);
    }
    res.setHeader(
      'Content-Security-Policy',
      "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' ws: wss:; frame-ancestors 'self'; base-uri 'self'; object-src 'none'",
    );
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Vary', 'Accept-Encoding');
    if (gzip) res.setHeader('Content-Encoding', 'gzip');
    res.setHeader('Content-Type', mime[ext]);
    res.setHeader('Content-Length', buf.length);
    res.end(req.method === 'HEAD' ? undefined : buf);
  };
}
