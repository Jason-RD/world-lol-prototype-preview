// Package the same modules and snapshot for file:// viewing. Assets remain local.
import { readFileSync } from 'node:fs';
import { root, atomic } from './build.mjs';
const text = (f) => readFileSync(root + 'public/' + f, 'utf8');
const scripts = ['model.mjs', 'map.mjs', 'app.mjs']
  .map((f) =>
    text(f)
      .replace(/import\s*\{[^}]+\}\s*from\s*['"][^'"]+['"];?/g, '')
      .replace(/^export /gm, ''),
  )
  .join('\n');
const data = text('snapshot.json').replaceAll('<', '\\u003c');
const html = text('index.html')
  .replace(/<link[^>]*href="styles.css"[^>]*>/, () => '<style>' + text('styles.css') + '</style>')
  .replace(
    /<script[^>]*src="app.mjs"><\/script>/,
    () => '<script type="module">window.__snapshot=' + data + ';\n' + scripts + '</script>',
  );
atomic(root + 'OPEN-DEMO.html', html.replaceAll('assets/', 'public/assets/'));
