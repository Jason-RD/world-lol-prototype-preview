// every text has one key, and one key has one text
import { mkdirSync as folder } from 'node:fs'; for (const d of ['accept', 'st', 'press', 'press2', 'defect', 'chk']) folder('results/' + d, { recursive: true });
import fs from 'node:fs'; import path from 'node:path'; const R = '../src', M = new Map(); let bad = 0, n = 0;
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.js') ? [path.join(d, e.name)] : []));
for (const f of walk(R)) for (const m of fs.readFileSync(f, 'utf8').matchAll(/'([a-z][a-z0-9]*(?:[.-][a-zA-Z0-9-]+)+)\|((?:[^'\\]|\\.)*)'/g)) { n++; const k = m[1], v = m[2].replace(/\\'/g, "'"), o = M.get(k); if (o && o.v !== v) { bad++; console.log(k, '\n   ', o.f, o.v, '\n   ', path.relative(R, f), v); } else if (!o) M.set(k, { v, f: path.relative(R, f) }); if (/[–—→]/.test(v)) { bad++; console.log('dash or arrow', k, v); } }
console.log('texts', n, 'keys', M.size, 'clashes', bad); fs.writeFileSync('results/words.json', JSON.stringify(Object.fromEntries([...M].map(([k, x]) => [k, x])), null, 1));
