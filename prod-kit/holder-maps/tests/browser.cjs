const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const { resolve } = require('node:path');
const db = require('../public/snapshot.json');
const fs = require('node:fs');
(async () => {
  const { server } = await import('../src/server.mjs');
  const app = server();
  await new Promise((ok) => app.listen(0, '127.0.0.1', ok));
  const base = 'http://127.0.0.1:' + app.address().port;
  const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_BIN||undefined });
  const runs = [],
    errors = [];
  try {
    for (const width of [393, 1440]) {
      const p = await browser.newPage({ viewport: { width, height: width === 393 ? 852 : 900 } });
      p.setDefaultTimeout(5000);
      p.on('pageerror', (e) => errors.push(e.message));
      p.on('response', (r) => {
        if (r.status() >= 400) errors.push(r.url());
      });
      const run = { width, maps: 0, balances: 0, edges: 0, boards: 0, wallets: 0 };
      const check = async () => {
        assert.equal(
          await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
          true,
          p.url(),
        );
        assert.doesNotMatch(
          await p.locator('body').innerText(),
          /\b(profit|yield|APY|gains?)\b|[+]\d+(\.\d+)?%/i,
        );
      };
      await p.goto(base);
      await p.locator('.node').first().waitFor();
      await p.locator('[data-search]').first().click();
      await p.locator('#query').fill('FEUSD');
      await p.locator('#results a').first().click();
      await p.locator('h1').filter({ hasText: 'FEUSD' }).waitFor();
      await p.locator('[data-theme]').click();
      for (const [i, t] of db.tokens.entries()) {
        if (i === 32) await p.locator('[data-theme]').click();
        await p.goto(base + '/#/coin/' + t.id);
        await p.waitForFunction(
          (id) =>
            document
              .querySelector('#focus a')
              ?.getAttribute('href')
              .endsWith('?from=' + id),
          t.id,
        );
        const snap = await p.evaluate(() => {
          const hashes = [];
          for (const b of document.querySelectorAll('.evidence [data-edge]')) {
            b.click();
            hashes.push(document.querySelector('dialog a.out').href);
            document.querySelector('dialog').close();
          }
          return {
            ranks: [...document.querySelectorAll('svg .node[data-rank]')].map((n) =>
              Number(n.dataset.rank),
            ),
            links: document.querySelectorAll('svg .edge').length,
            hashes,
          };
        });
        assert.deepEqual(
          snap.ranks,
          t.rows.map((r) => r.rank),
          t.id,
        );
        assert.deepEqual(
          snap.hashes,
          t.edges.map((e) => e.proof.url),
          t.id,
        );
        assert.equal(snap.links, t.edges.length);
        run.maps++;
        run.edges += snap.links;
        run.balances += snap.ranks.length;
        await check();
        await p.locator('.node[data-rank="2"]').press('Enter');
        assert((await p.locator('#focus a').getAttribute('href')).includes(t.rows[1].address));
        await p.locator('#focus a').click();
        await p.locator('.featured').waitFor();
        assert((await p.locator('.featured h2').innerText()).endsWith(t.measured), t.id);
        await check();
        run.wallets++;
      }
      await p.goto(base + '/#/coin/bitcoin');
      await p.locator('#hide').check();
      assert.equal(await p.locator('svg .known').count(), 0);
      await p.locator('#hide').uncheck();
      await p.locator('#links').uncheck();
      assert.equal(await p.locator('svg .edge').count(), 0);
      await p.locator('#links').check();
      await p.locator('svg .edge').first().press('Enter');
      await p.locator('dialog a.out').waitFor();
      await p.keyboard.press('Escape');
      await p.locator('[data-zoom="1"]').click();
      assert(
        await p.evaluate(
          () =>
            document.querySelector('.scroll').scrollWidth >
            document.querySelector('.scroll').clientWidth,
        ),
      );
      for (const c of ['ethereum', 'solana', 'bnb', 'base', 'hyperevm', 'robinhood']) {
        await p.goto(base + '/#/whales/' + c);
        await p.waitForFunction((c) => document.querySelector('.tabs .on')?.hash.endsWith('/' + c), c);
        await check();
        assert((await p.locator('.boardrow').count()) > 0);
        const url = await p.locator('.boardrow').first().getAttribute('href');
        await p.locator('.boardrow').first().click();
        await p.locator('.featured').waitFor();
        await check();
        assert(
          (await p.locator('.featured h2').innerText()).endsWith(
            db.tokens.find((t) => t.id === url.split('=')[1]).measured,
          ),
        );
        run.boards++;
        run.wallets++;
      }
      await p.goto(base + '/#/whales/solana');
      await p.locator('#coinfilter').selectOption('solana');
      await p.locator('.tablehead').getByText('Mint rank').waitFor();
      await p.goto(base + '/#/coin/aave');
      await p.locator('.promo').click();
      await p.locator('#add').waitFor();
      assert.match(await p.locator('.featured h2').innerText(), /AAVE/);
      if (width === 393) await p.locator('#jump').click();
      await p.locator('[data-budget="100"]').click();
      await p.locator('#add').click();
      const basket = await p.locator('dialog').innerText();
      assert.match(basket, /LINK[\s\S]+CRV[\s\S]+ENA[\s\S]+\$100/);
      assert.doesNotMatch(basket, /CAP|SENT|ONDO/);
      await p.reload();
      await p.locator('[data-cart]').click();
      await p.locator('#clear').click();
      assert.equal(await p.locator('#size').innerText(), '0');
      await p.keyboard.press('Escape');
      await p.goto(base + '/#/coin/not-listed');
      await p
        .locator('h1')
        .getByText('Page unavailable')
        .or(p.getByText('Page unavailable'))
        .first()
        .waitFor();
      assert.equal(await p.locator('.map').count(), 0);
      await p.goto(pathToFileURL(resolve('OPEN-DEMO.html')).href);
      await p.locator('.bubbles').waitFor();
      await check();
      assert(await p.evaluate(() => Array.from(document.images).every((i) => i.naturalWidth > 0)));
      runs.push({
        ...run,
        filters: true,
        zoom: true,
        darkLight: true,
        demoCart: true,
        offline: true,
        missingPanelHidden: true,
      });
      console.log(runs.at(-1));
      await p.close();
    }
    assert.deepEqual(errors, []);
    fs.writeFileSync(
      'evidence/browser.json',
      JSON.stringify({ engine: 'Chromium ' + browser.version(), runs, errors }, null, 2) + '\n',
    );
  } finally {
    await browser.close();
    app.close();
    if (errors.length) console.log(errors.slice(0, 4));
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
