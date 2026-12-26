import { build } from 'esbuild';
import fs from 'node:fs';
const orig = fs.readFileSync('public/tokens.css', 'utf8');
fs.writeFileSync(
  'public/perps.css',
  orig
    .slice(0, orig.indexOf('@media'))
    .replace(':root[data-theme="dark"]', ':host([data-theme="dark"])')
    .replace(':root', ':host') + fs.readFileSync('frontend/style.css', 'utf8'),
);
await build({
  entryPoints: ['frontend/app.js'],
  bundle: true,
  format: 'esm',
  minify: true,
  outfile: 'public/perps.js',
  target: 'es2022',
});
await build({
  entryPoints: ['tests/react-fixture.tsx'],
  bundle: true,
  format: 'esm',
  minify: true,
  outfile: 'tests/react-bundle.js',
  target: 'es2022',
  define: { 'process.env.NODE_ENV': '"production"' },
});
for (const name of ['lucide', 'lit-html'])
  fs.copyFileSync('node_modules/' + name + '/LICENSE', 'docs/LICENSE-' + name + '.txt');
// One-command local Demo without a dependency install. No real-money route exists.
await build({
  entryPoints: ['backend/main.ts'],
  outfile: 'backend/demo.mjs',
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: 'node22',
  banner: {
    js: "import {createRequire as createLocalRequire} from 'node:module'; const require = createLocalRequire(import.meta.url);",
  },
  external: ['pg-native', 'utf-8-validate', 'bufferutil'],
  legalComments: 'inline',
  minify: true,
});
const deps = JSON.parse(fs.readFileSync('package-lock.json')).packages;
const licenses = [];
for (const [path, pkg] of Object.entries(deps)) {
  if (!path || pkg.dev || !fs.existsSync(path)) continue;
  const file = fs.readdirSync(path).find((n) => /^license(\.\w+)?$/i.test(n));
  licenses.push(
    path.replace(/^node_modules\//, '') +
      ' ' +
      pkg.version +
      ' · ' +
      pkg.license +
      '\n' +
      (file ? fs.readFileSync(path + '/' + file, 'utf8') : ''),
  );
}
fs.writeFileSync('docs/THIRD-PARTY.txt', licenses.join('\n\n'));
// Static-store entry points for both the connected and local-file builds.
for (const [entry, globalName] of [
  ['app.js', 'WLPerps'],
  ['offline.ts', 'WLLocal'],
]) {
  await build({
    entryPoints: ['frontend/' + entry],
    bundle: true,
    minify: true,
    format: 'iife',
    globalName,
    target: 'es2022',
    outfile: 'public/' + globalName + '.js',
  });
}
