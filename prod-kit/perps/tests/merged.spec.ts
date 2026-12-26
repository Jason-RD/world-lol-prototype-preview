import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const evidence = resolve('../evidence/lane6');
mkdirSync(evidence, { recursive: true });
const file = (s: string) => pathToFileURL(resolve('../' + s)).href;
const desk = (p: Page) => p.locator('wl-perps');
const button = (p: Page, name: string | RegExp) =>
  desk(p).getByRole('button', { name, exact: typeof name === 'string' });
const errors = new WeakMap<Page, string[]>();
const navigate = (p: Page, path: string) => p.evaluate((path) => (location.hash = '/' + path), path);
const data = (p: Page) => p.evaluate(() => (window as any).W.S.cart);
const account = async (p: Page) => (await (await p.request.get('/v1/account')).json()).account;
test.beforeEach(async ({ page: p }) => {
  errors.set(p, []);
  p.on('pageerror', (e) => errors.get(p)!.push(e.message));
  p.on('console', (m) => {
    if (m.type() === 'error') errors.get(p)!.push(m.text());
  });
});
test.afterEach(async ({ page: p }) => {
  expect(errors.get(p)).toEqual([]);
});
async function opened(p: Page, path: string) {
  await p.goto(path);
  await expect(desk(p).locator('.status')).toContainText('Simulated feed');
  await expect(desk(p).locator('.warning')).toHaveCount(0);
  await expect(p.locator('.w-head .wallet-choice')).toContainText('Demo');
  await expect(p.locator('.w-head')).toHaveCount(1);
  await p.evaluate(() => document.fonts.ready);
}
const order = async (p: Page) => {
  expect(
    await p.evaluate(() => [
      document.querySelector('.p-picks') ? 'Market' : '',
      ...[...document.querySelectorAll('.w-rows>.w-row')].slice(0, 3).map((n) => n.getAttribute('data-k')),
    ]),
  ).toEqual(['Market', 'home:popular', 'home:ptoks', 'home:trios']);
};
for (const [width, height] of [
  [390, 664],
  [393, 852],
  [1440, 900],
])
  for (const colorScheme of ['light', 'dark'] as const) {
    test.describe(width + '×' + height + ' ' + colorScheme, () => {
      test.use({ viewport: { width, height }, colorScheme, hasTouch: width < 500, isMobile: width < 500 });
      test('Cold guest bytes, shelf order, first add and shared cart', async ({ page: p }) => {
        await p.goto('/');
        await p.evaluate(() => document.fonts.ready);
        await p.waitForTimeout(1000);
        const files = await p.evaluate(() =>
          [...performance.getEntriesByType('navigation'), ...performance.getEntriesByType('resource')].map(
            (e: any) => ({
              name: new URL(e.name).pathname,
              encoded: e.encodedBodySize,
              transfer: e.transferSize,
              raw: e.decodedBodySize,
            }),
          ),
        );
        const bytes = files.reduce((n, x) => n + x.encoded, 0),
          transfer = files.reduce((n, x) => n + x.transfer, 0);
        writeFileSync(
          evidence + '/home-' + width + '-' + colorScheme + '.json',
          JSON.stringify({ bytes, transfer, files }, null, 2),
        );
        expect(bytes).toBeLessThan(170000);
        expect(bytes).toBeGreaterThan(0);
        expect(files.filter((x) => /lane2|desk\.js|v1\//.test(x.name))).toEqual([]);
        await order(p);
        expect(await p.locator('.w-row--ptoks').innerText()).not.toMatch(/[%]|All 9/);
        await p.locator('.p-picks [data-act=add]').first().click();
        await p.waitForFunction(() => (window as any).W?.S.cart.length === 1);
        const basket = await data(p);
        expect(basket).toEqual([{ id: 'ethena', usd: 25 }]);
        await order(p);
        await p.locator('[data-act=dismiss]:visible').first().click();
        await p.locator('.w-aisles__p').click();await p.locator('.desk-enter').click();
        await expect(desk(p).locator('.ticket')).toBeVisible();
        expect(await data(p)).toEqual(basket);
        await p.locator(width < 500 ? '.w-tabs [href="#/cart"]' : '.w-cartbtn').click();
        await expect(p.locator('[data-testid=cart-line]')).toHaveCount(1);
        expect(await data(p)).toEqual(basket);
      });
      test('Six full Buy Boxes clear the bottom bar with no gain or social panels', async ({ page: p }) => {
        await opened(p, '/perp-tokens/');
        await expect(desk(p)).toHaveAttribute('data-theme', colorScheme);
        await expect(desk(p).locator('.picker button')).toHaveCount(6);
        const boxes = [];
        for (const sym of ['VOL', 'iVOL', 'BULL', 'iBULL', 'BEAR', 'iBEAR']) {
          await desk(p)
            .locator('.picker button')
            .filter({ has: p.getByText(sym, { exact: true }) })
            .click();
          await expect(desk(p).locator('.buy .cta')).toHaveText('Buy ' + sym + ' · Demo');
          await p.waitForFunction((s) => location.hash.endsWith('/' + s + '/'), sym);
          await expect(desk(p).locator('.navchart h1')).toHaveText(sym);
          const text = await desk(p).locator('main').innerText();
          expect(text).not.toMatch(
            /\b(GOD|returns?|profit|APY|yield|bull case|bear case|X feed|what X said)\b|[+−-]\d+(\.\d+)?%/i,
          );
          expect(text.replace(/0\.25%/g, '')).not.toContain('%');
          const r = await desk(p)
            .locator('.buy')
            .evaluate((n) => {
              const a = n.getBoundingClientRect(),
                bar = document.querySelector('.w-tabs')!.getBoundingClientRect(),
                head = document.querySelector('.w-head')!.getBoundingClientRect();
              const c = n.querySelector('.cta')!.getBoundingClientRect();
              return {
                bottom: a.bottom,
                top: a.top,
                header: head.bottom,
                edge: bar.height ? bar.top : innerHeight,
                overflow: document.documentElement.scrollWidth - innerWidth,
                clear: document.elementFromPoint(c.left + 20, c.top + 9)?.tagName === 'WL-PERPS',
              };
            });
          expect(r.bottom, sym).toBeLessThanOrEqual(r.edge);
          expect(r.top).toBeGreaterThanOrEqual(r.header);
          expect(r.overflow).toBeLessThanOrEqual(0);
          expect(r.clear).toBe(true);
          boxes.push({ sym, ...r });
        }
        writeFileSync(
          evidence + '/boxes-' + width + '-' + colorScheme + '.json',
          JSON.stringify(boxes, null, 2),
        );
      });
      test('Leaderboard, ranking rules, copy drawer and draft survive host redraw', async ({ page: p }) => {
        await opened(p, '/perps/leaderboard/');
        for (const period of ['Daily', 'Weekly', 'Season']) {
          await button(p, period).click();
          await expect(button(p, period)).toHaveAttribute('aria-pressed', 'true');
          await expect(desk(p).locator('.board')).not.toContainText(/prize|LOL|award/i);
          const counts=await desk(p).locator('button.standing > span:nth-child(4)').allTextContents();expect(counts.length).toBeGreaterThan(1);expect(counts.map(Number)).toEqual(counts.map(Number).sort((a,b)=>b-a));
        }
        await expect(desk(p).locator('.board')).not.toContainText(/\bGOD\b/);
        await button(p, 'Ranking rules').click();
        await expect(desk(p).locator('dialog')).toContainText('completed trades');
        await button(p, 'Close drawer').click();
        await desk(p)
          .locator('button.standing')
          .filter({ hasText: /Long |Short / })
          .first()
          .click();
        const drawer = desk(p).locator('dialog');
        await expect(drawer).toBeVisible();
        const values = await drawer.locator('.pair b').allTextContents();
        await button(p, 'Copy trade to ticket').click();
        await expect(desk(p).locator('.toast')).toContainText('Copied');
        await expect(p).toHaveURL(/#\/perps\/desk$/);
        await expect(desk(p).locator('.sides [aria-pressed=true]')).toContainText(values[0]);
        await expect(desk(p).locator('.leverage [aria-pressed=true]')).toHaveText(values[1]);
        expect(Number(await desk(p).getByLabel('Margin', { exact: true }).inputValue())).toEqual(
          Number(values[3].replace(/[$,]/g, '')),
        );
        expect((await account(p)).orders).toEqual([]);
        await p.goBack();
        await expect(desk(p).locator('.standings')).toBeVisible();
        await p.goForward();
        await expect(desk(p).locator('.ticket')).toBeVisible();
      });
    });
  }
for (const width of [390, 1440])
  test.describe('Journey ' + width, () => {
    test.use({ viewport: { width, height: width < 500 ? 664 : 900 }, hasTouch: width < 500 });
    test('Long, risk, rebate, reload, flip, close, funding and fills', async ({ page: p }) => {
      await opened(p, '/perps/');
      await expect(desk(p).locator('.calc')).toContainText('Est. liquidation');
      await button(p, 'Open long · Demo').click();
      await expect(desk(p).locator('.position')).toContainText('BTC · Long');
      await expect(desk(p).locator('.toast')).toContainText(/\+.+LOL.+Demo/);
      const a = await account(p);
      expect(a.lol).toBeGreaterThan(0);
      expect(a.lol).toEqual(a.fills[0].lol);
      expect(
        await desk(p)
          .locator('.risk meter')
          .evaluate((e) => (e as HTMLMeterElement).value),
      ).toBeGreaterThan(0);
      await p.reload();
      await expect(desk(p).locator('.position')).toContainText('BTC · Long');
      await button(p, 'Short').click();
      await button(p, 'Flip to short · Demo').click();
      await expect(desk(p).locator('.position')).toContainText('BTC · Short');
      await expect(desk(p).locator('.toast')).toContainText(/Flipped.*LOL/);
      await p.waitForTimeout(1050);
      await button(p, 'Close · Flat').click();
      await expect(desk(p).locator('.account')).toContainText('No open positions');
      await expect(desk(p).locator('.toast')).toContainText(/\+.+LOL/);
      await button(p, 'Fills').click();
      await expect(desk(p).locator('.account .item')).toHaveCount(4);
      await button(p, 'Funding History').click();
      await expect(desk(p).locator('.account')).toContainText('hour');
      expect(await data(p)).toEqual([]);
    });
    test('Search basket, review, simulate all signatures, confirm order', async ({ page: p }) => {
      await p.goto('/');
      await p.locator('.wallet-choice').click();
      await p.locator('[data-act=who][data-a=buyer]').click();
      await p.locator('#find').fill('sol 100, eth, wif 25');
      await p.locator('[data-act="find.list"]').click();
      await p.waitForFunction(() => (window as any).W.S.cart.length === 3);
      const basket = await data(p);
      await navigate(p, 'perps/desk');
      await expect(desk(p).locator('.ticket')).toBeVisible();
      await navigate(p, 'cart');
      await expect(p.locator('[data-testid=cart-line]')).toHaveCount(3);
      expect(await data(p)).toEqual(basket);
      await p.locator('a[href="#/checkout"]:visible').first().click();
      await expect(p.locator('#main')).toContainText('56.25 LOL');
      await p.locator('[data-act="co.sign"]:visible').first().click();
      const begin = p.locator('[data-act="sig.next"]');
      await expect(p.locator('[data-act="sig.next"],[data-act="sig.yes"]').first()).toBeVisible({
        timeout: 10000,
      });
      if (await begin.isVisible()) await begin.click();
      for (let i = 0; i < 10; i++) {
        await p.waitForFunction(
          () =>
            (window as any).W.S.route.name === 'order' ||
            document.querySelector('[data-act="sig.yes"]:enabled'),
        );
        if (await p.evaluate(() => (window as any).W.S.route.name === 'order')) break;
        await p.locator('[data-act="sig.yes"]').click();
        await p.waitForTimeout(450);
      }
      await expect(p).toHaveURL(/#\/order\//);
      expect(await data(p)).toEqual([]);
    });
    test('Token cart consent, capacity deduction and separate Demo buy', async ({ page: p }) => {
      await opened(p, '/perp-tokens/VOL/');
      await button(p, 'Set Demo BTC holdings').click();
      await desk(p).getByLabel('BTC holdings').fill('250000');
      await button(p, 'Save settings').click();
      await expect(desk(p).locator('.hedge')).toContainText('$7,640 of VOL');
      await button(p, 'Add VOL to store cart').click();
      await expect(p.locator('#over')).toContainText('go to zero');
      await expect(p.locator('#over')).not.toContainText('%');
      await p.locator('[data-act=agreePT]').click();
      expect(await data(p)).toEqual([{ id: 'pt-vol', usd: 100 }]);
      await expect(desk(p).locator('.hedge')).toContainText('$7,540 of VOL');
      await button(p, 'Buy VOL · Demo').click();
      await expect(desk(p).locator('.hedge')).toContainText('$7,440 of VOL');
      await expect(desk(p).locator('.toast')).toContainText('LOL');
      const report = await (await p.request.get('/v1/vol-capacity')).json();
      expect(report.heldUsd).toEqual(100);
      expect(report.source).toEqual('snapshot');
      expect(await data(p)).toEqual([{ id: 'pt-vol', usd: 100 }]);
    });
  });
test('Static file build uses the same paper engine, including trades', async ({ page: p }) => {
  await opened(p, file('store/index.html') + '#/perps/desk');
  await button(p, 'Open long · Demo').click();
  await expect(desk(p).locator('.position')).toContainText('BTC · Long');
  await expect(desk(p).locator('.toast')).toContainText('LOL');
  await navigate(p, 'cart');
  await expect(desk(p)).toHaveCount(0);
  await navigate(p, 'perps/desk');
  await expect(desk(p).locator('.position')).toContainText('BTC · Long');
});
test('Cold search, token alias, theme persistence, Home, ETH and other markets', async ({ page: p }) => {
  await p.goto('/');
  await p.locator('#find').fill('hedge');
  await p.locator('.w-find__row[data-coin=pt-vol] a').click();
  await expect(p.locator('.w-ptbuy')).toContainText(/Buy .*VOL/); await navigate(p,'perp-tokens/VOL');await expect(desk(p).locator('.buy .cta')).toContainText('Buy VOL');
  await button(p, 'Switch theme').click();
  await expect(p.locator('html')).toHaveAttribute('data-theme', 'dark');
  await p.locator('.w-logo').click();
  await p.waitForFunction(() => (window as any).W.S.route.name === 'home');
  await order(p);
  await navigate(p, 'perps/ETH');
  await expect(p.locator('.w-pch')).toBeVisible();
  await navigate(p, 'perps?tab=markets');
  await expect(p.locator('.hub15')).toContainText('BTC trading desk');
  await navigate(p, 'coin/pt-ibull');
  await expect(p.locator('.w-ptbuy')).toContainText(/Buy .*iBULL/); await navigate(p,'perp-tokens/iBULL');await expect(desk(p).locator('.buy .cta')).toContainText('Buy iBULL');
  await expect(desk(p)).toHaveAttribute('data-theme', 'dark');
});
test('Restricted mode hides the engine, suppresses the shelf, preserves spot checkout', async ({
  page: p,
}) => {
  await opened(p, '/perps/');
  await p.evaluate(() => (window as any).SH.region(true));
  await expect(desk(p)).toHaveCount(0);
  await navigate(p, 'perp-tokens/VOL/');
  await expect(p.locator('#main')).toContainText("aren't available in your region");
  await navigate(p, '');
  await expect(p.locator('.w-row--popular')).toBeVisible();
  await expect(p.locator('.w-row--ptoks')).toHaveCount(0);
  await p.locator('.p-picks [data-act=add]').first().click();
  await navigate(p, 'cart');
  await expect(p.locator('[data-testid=cart-line]')).toHaveCount(1);
});
test('A smaller verified observation and unavailable observation control Home and BTC', async ({
  page: p,
}) => {
  await p.route('**/v1/vol-capacity', (r) =>
    r.fulfill({ json: { source: 'verified', sizeUsd: 12000, observedAtMs: Date.now(), heldUsd: 100 } }),
  );
  await p.goto('/');
  await p.locator('.wallet-choice').click();
  await p.locator('[data-act=who][data-a=cycle_whale]').click();
  await expect(p.locator('.pw-idea button')).toHaveAttribute('data-a', 'pt-vol:1100');
  await navigate(p, 'coin/bitcoin');
  await expect(p.locator('.s-hedge button')).toHaveAttribute('data-a', 'pt-vol:1100');
  await p.evaluate(() => (window as any).WLVol.update(null));
  await expect(p.locator('.s-hedge')).toHaveCount(0);
  await navigate(p, '');
  await expect(p.locator('.w-row--ptoks')).toBeVisible();
  await expect(p.locator('.pw-idea')).toHaveCount(0);
});

test('Cold tap opens the host desk and reload restores the order and theme', async ({ page: p }) => {
  await p.goto('/');
  await p.locator('.w-aisles__p').click();await p.locator('.desk-enter').click();
  await expect(desk(p).locator('.ticket')).toBeVisible();
  await button(p, 'Switch theme').click();
  await p.locator('.w-logo').click();
  await p.locator('.p-picks [data-act=add]').first().click();
  await expect(p.locator('.notice')).toBeVisible();
  const before = await data(p);
  await p.reload();
  await p.waitForFunction(() => !!(window as any).SH);
  expect(await data(p)).toEqual(before);
  await expect(p.locator('html')).toHaveAttribute('data-theme', 'dark');
  await order(p);
});
test('An expired capacity reading cannot be checked out and the spot basket survives', async ({
  page: p,
}) => {
  await p.goto('/');
  await p.locator('.wallet-choice').click();
  await p.locator('[data-act=who][data-a=buyer]').click();
  await p.evaluate(() => {
    const w = (window as any).W;
    w.S.cart = [
      { id: 'pt-vol', usd: 100 },
      { id: 'solana', usd: 25 },
    ];
    w.draw(true);
  });
  await navigate(p, 'checkout');
  await expect(p.locator('[data-act="co.sign"]:visible').first()).toBeVisible();
  await p.evaluate(() => (window as any).WLVol.update(null));
  await expect(p.locator('#fix')).toContainText('VOL capacity changed');
  await expect(p.locator('[data-act="co.sign"]')).toHaveCount(0);
  await p.locator('#fix a').click();
  await expect(p.locator('[data-testid=cart-line]')).toHaveCount(2);
  await p.locator('[data-coin="pt-vol"] [data-act="drop"]').first().click();
  expect(await data(p)).toEqual([{ id: 'solana', usd: 25 }]);
});
test('Every runtime asset is reachable, while SQL, inputs and source stay private', async ({ request }) => {
  const fs = await import('node:fs');
  const files = fs
    .readdirSync(resolve('../store'), { recursive: true, withFileTypes: true })
    .filter((f) => f.isFile());
  expect(files.length).toBeGreaterThan(614);
  for (let i = 0; i < files.length; i += 16) {
    await Promise.all(
      files.slice(i, i + 16).map(async (f) => {
        const k = (await import('node:path'))
          .relative(resolve('../store'), resolve(f.parentPath, f.name))
          .split('\\')
          .join('/');
        const r = await request.head('/' + k);
        expect(r.status(), k).toBe(200);
        expect(Number(r.headers()['content-length'])).toBeGreaterThan(0);
      }),
    );
  }
  for (const k of [
    '/inputs/GODCANDLE_SPEC_V1.md',
    '/prod-kit/perps/sql/001_perps.sql',
    '/backend/server.ts',
    '/source/package.json',
  ]) {
    expect((await request.get(k)).status()).toBe(404);
  }
});
test('All six supplied NAVs and vault sizes match the store and accept paper buys', async ({ request }) => {
  const facts = JSON.parse(
    (await import('node:fs')).readFileSync('../source/gen/market-facts.json', 'utf8'),
  );
  const vaults = await (await request.get('/lane2/ensemble.json')).json();
  expect(Object.keys(vaults).length).toEqual(6);
  for (const [symbol, v] of Object.entries<any>(vaults)) {
    expect([v.navPerShareUsd, v.vaultSizeUsd]).toEqual([
      facts[symbol].value.mark[0],
      facts[symbol].value.size,
    ]);
    const { request: api } = await import('@playwright/test');
    const ctx = await api.newContext({
      baseURL: 'http://127.0.0.1:4318',
      extraHTTPHeaders: { 'X-WL-Demo': '1' },
    });
    try {
      await ctx.post('/v1/paper/session', { data: {} });
      const result = await ctx.post('/v1/perp-tokens', {
        data: { book: 'paper', clientOrderId: 'order_' + symbol + '_six', symbol, amount: 25 },
      });
      expect((await result.json()).status).toEqual('filled');
      const a = (await (await ctx.get('/v1/account')).json()).account;
      expect(a.holdings[symbol]).toEqual(25);
      expect(a.shares[symbol]).toBeGreaterThan(0);
      expect(a.lol).toEqual(6.25);
    } finally {
      await ctx.dispose();
    }
  }
});
