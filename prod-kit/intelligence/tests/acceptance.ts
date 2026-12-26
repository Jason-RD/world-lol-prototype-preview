import { chromium } from 'playwright';
import type { Page } from 'playwright';
import { strict as assert } from 'node:assert';
import { writeFileSync, mkdirSync } from 'node:fs';
import { service, catalog } from '../prod-kit/token-intel/server.ts';
import { chains } from '../prod-kit/token-intel/model.ts';
const data = catalog(),
  server = service({ data });
await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
const base = 'http://127.0.0.1:' + (server.address() as { port: number }).port;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const checks: { view: string; check: string }[] = [];
mkdirSync('evidence', { recursive: true });
async function test(p: Page, view: string, width: number, height: number, dark: boolean) {
  const phone = width < 700;
  const errors: string[] = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url() + ' ' + r.status());
  });
  const pass = (check: string) => checks.push({ view, check });
  const act = (what: string, val = '') =>
    p.locator('[data-act="' + what + '"]' + (val ? '[data-val="' + val + '"]' : ''));
  const tap = async (sel: string) => (phone ? p.locator(sel).tap() : p.locator(sel).click());
  const shot = async (id: string) => {
    await p.evaluate(() => document.fonts.ready);
    await p.evaluate(() => Promise.all(Array.from(document.images).map((x) => x.decode())));
    await p.screenshot({ path: 'evidence/' + view + '-' + id + '.png', fullPage: true });
  };
  async function contrast(selector: string) {
    const min = await p.locator(selector).evaluateAll((els) => {
      const lum = (color: string) => {
        const [r, g, b] = color
          .match(/[\d.]+/g)!
          .slice(0, 3)
          .map((x) => Number(x) / 255)
          .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      return Math.min(
        ...els.map((el) => {
          let bg = el;
          while (bg.parentElement && getComputedStyle(bg).backgroundColor === 'rgba(0, 0, 0, 0)')
            bg = bg.parentElement;
          const a = lum(getComputedStyle(el).color),
            b = lum(getComputedStyle(bg).backgroundColor);
          return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
        }),
      );
    });
    assert.ok(Number.isFinite(min) && min >= 4.5, selector + ' contrast ' + min);
  }
  const noOverflow = async () =>
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width);
  await p.goto(base + '/#/token/ondo-finance');
  await p.waitForSelector('.holder');
  assert.equal(await p.locator('.holder').count(), 5);
  assert.match(await p.locator('.statement').innerText(), /51.8%.*two of four/);
  assert.equal(await p.locator('.wl-intel').getAttribute('data-theme'), dark ? 'dark' : 'light');
  const body = await p.locator('main').innerText();
  for (const copy of ['Top-Holder Pulse', 'What X said, Dec 25', 'Key dates'])
    assert.ok(body.includes(copy));
  assert.doesNotMatch(body, /not checked|\b(insider|drama|live|gain|APY|profit|yield)\b/i);
  assert.doesNotMatch(await p.locator('.story').innerText(), /[$%]|price/i);
  assert.doesNotMatch(await p.locator('.feed>p').innerText(), /[%$]/);
  const posts = p.locator('.post');
  assert.ok((await posts.count()) >= 1);
  assert.ok(
    await posts.evaluateAll((els) =>
      els.every(
        (el) =>
          getComputedStyle(el).webkitLineClamp === '4' &&
          el.getBoundingClientRect().height <= 4 * parseFloat(getComputedStyle(el).lineHeight) + 1,
      ),
    ),
  );
  await contrast('.switch button,.avatar,.statement');
  await noOverflow();
  await shot('ondo');
  pass('D55 labels, price-free narrative, five rows, dated four-line excerpts and contrast');
  await act('days', '30').click();
  await p.waitForFunction(() =>
    document.querySelector('.statement')?.textContent?.includes('30-day'),
  );
  assert.match(await p.locator('.pulse').innerText(), /2 of 16/);
  await contrast('.switch button');
  await act('days', '7').click();
  await p.waitForFunction(() =>
    document.querySelector('.statement')?.textContent?.includes('7-day'),
  );
  pass('7D and 30D update verified coverage');
  assert.equal(await p.locator('.graph line').count(), 8);
  await p.locator('.bubble[aria-label^="Very active"]').click();
  assert.match(await p.locator('.chosen').innerText(), /12 transfers/);
  await act('exclude').click();
  assert.equal(await p.locator('.excluded').count(), 0);
  assert.equal(await p.locator('.bubble:not(.peer)').count(), 16);
  await act('zoom').click();
  assert.equal(await act('zoom').innerText(), 'Reset');
  await act('zoom').click();
  await act('exclude').click();
  assert.equal(await p.locator('.bubble.excluded').count(), 4);
  pass('Select, zoom and filter contract and exchange nodes');
  await act('all').click();
  assert.equal(await p.locator('.holder').count(), 20);
  await tap('[data-rank="8"]');
  await p.waitForSelector('.wallet-head');
  assert.ok(p.url().endsWith('?context=ondo-finance'));
  assert.match(await p.locator('h1').innerText(), /Multi-token/);
  assert.ok(
    await p
      .locator('h1')
      .evaluate(
        (el) =>
          !!(
            el.compareDocumentPosition(document.querySelector('.wallet-head .addr')!) &
            Node.DOCUMENT_POSITION_FOLLOWING
          ),
      ),
  );
  assert.equal(await p.locator('.holding').count(), 3);
  assert.equal(await p.locator('.holding').first().getAttribute('data-token'), 'ONDO');
  await contrast('.wallet-head h1,.wallet-head .addr,.shop .switch button,.cost,.primary');
  assert.ok((await act('pack').evaluate((el) => el.getBoundingClientRect().bottom)) <= height);
  assert.ok(
    await p
      .locator('.cost')
      .evaluate(
        (el) =>
          el.getBoundingClientRect().bottom <=
          document.querySelector('.primary')!.getBoundingClientRect().top,
      ),
  );
  await shot('wallet');
  pass('ONDO row → named wallet, context first, three visible holdings, pack and quote above fold');
  for (const amount of [25, 100, 50]) {
    await act('budget', String(amount)).click();
    await p.waitForFunction(
      (a) => document.querySelector('.shop [aria-pressed=true]')?.textContent === '$' + a,
      amount,
    );
    const picks = await p.locator('.picks').innerText();
    assert.deepEqual(picks.match(/[A-Z]{3,4}/g), ['LIT', 'ZRO', 'ENA']);
    assert.equal(
      (picks.match(/\$\d+/g) || []).reduce((s, x) => s + Number(x.slice(1)), 0),
      amount,
    );
    assert.match(await p.locator('.cost').innerText(), /\$\d+\.\d\d total · 4 signatures/);
  }
  pass('Three pack sizes, room, promotion and pre-tap signatures');
  await tap('[data-act=expand]');
  assert.equal(await p.locator('.holding').count(), 12);
  assert.ok(
    await p
      .locator('.holding .logo')
      .evaluateAll(
        (imgs) =>
          imgs.length === 12 &&
          imgs.every(
            (i) =>
              i.getBoundingClientRect().width === 32 && i.getBoundingClientRect().height === 32,
          ),
      ),
  );
  await noOverflow();
  await shot('holdings');
  const plus = await p
    .locator('.plus')
    .evaluateAll((els) => els.map((e) => e.getAttribute('data-val')!));
  assert.equal(plus.length, 6);
  for (const id of plus) {
    const add = act('add', id);
    await add.scrollIntoViewIfNeeded();
    assert.ok(
      await add.evaluate((el) => {
        const { x, y, width, height } = el.getBoundingClientRect();
        return (
          width >= 44 &&
          height >= 44 &&
          [0.25, 0.5, 0.75].every(
            (a) => document.elementFromPoint(x + width * a, y + height * 0.5) === el,
          )
        );
      }),
    );
    await tap('[data-act=add][data-val="' + id + '"]');
    await p.waitForFunction(() => document.querySelector('[data-count]')?.textContent === '1');
    if (id === 'lighter') assert.equal(await act('pack').innerText(), 'Already in your cart');
    await act('cart').click();
    assert.match(await p.locator('dialog').innerText(), /Subtotal \$25.00/);
    await act('remove').click();
    await act('close').click();
  }
  pass('Twelve 32px logos and every quick-add target tested with real cart round trips');
  await tap('[data-act=pack]');
  await p.waitForFunction(
    () => document.querySelector('.primary')?.textContent === 'Already in your cart',
  );
  assert.equal(await p.locator('[data-count]').innerText(), '3');
  assert.ok(await act('pack').isDisabled());
  assert.doesNotMatch(await p.locator('main').innerText(), /can.t be bought right now/i);
  await p.reload();
  await p.waitForSelector('.primary:disabled');
  assert.equal(await act('pack').innerText(), 'Already in your cart');
  await act('cart').click();
  assert.match(await p.locator('dialog').innerText(), /Subtotal \$50.00/);
  await act('close').click();
  pass('Atomic pack, persistent duplicate label and exact subtotal');
  await p.locator('nav a[href="#/whales"]').click();
  await p.waitForSelector('.leader');
  await shot('whales');
  for (const c of chains) {
    await act('chain', c).click();
    await p.waitForFunction(
      (c) =>
        document
          .querySelector('.leader')
          ?.getAttribute('href')
          ?.startsWith('#/wallet/' + c + '/'),
      c,
    );
    assert.ok((await p.locator('.leader').count()) > 0);
    await noOverflow();
  }
  pass('All six chain filters return address rows without page overflow');
  await p.locator('.leader').first().click();
  await p.waitForSelector('.wallet-head');
  await p.locator('input').fill(data.wallets[3].address);
  await p.locator('input').press('Enter');
  await p.waitForSelector('.primary');
  await p.locator('input').fill('USDT');
  await p.locator('input').press('Enter');
  await p.waitForSelector('.pulse');
  assert.equal(await p.locator('.map,.feed,.holder').count(), 0);
  await p.goto(base + '/#/token/pt-ivol');
  await p.waitForSelector('.story');
  await p.waitForFunction(() => document.querySelector('.identity')?.textContent?.includes('iVOL'));
  assert.equal(await p.locator('.pulse,.map').count(), 0);
  pass('Address and ticker search, hidden data gaps, iVOL without empty panels');
  await act('theme').click();
  assert.equal(await p.locator('.wl-intel').getAttribute('data-theme'), dark ? 'light' : 'dark');
  await noOverflow();
  assert.deepEqual(errors, []);
  pass('Theme switch, no JavaScript or HTTP errors');
}
try {
  for (const [width, height] of [
    [390, 664],
    [1440, 900],
    [393, 852],
  ]) {
    for (const dark of [false, true]) {
      const view = width + 'x' + height + '-' + (dark ? 'dark' : 'light');
      const p = await browser.newPage({
        viewport: { width, height },
        hasTouch: width < 700,
        isMobile: width < 700,
        colorScheme: dark ? 'dark' : 'light',
      });
      p.setDefaultTimeout(4500);
      try {
        await test(p, view, width, height, dark);
        console.log(view, 'passed');
      } catch (e) {
        console.log(view, checks.at(-1));
        await p.screenshot({ path: 'evidence/failure.png', fullPage: true });
        throw e;
      }
      await p.close();
    }
  }
  const p = await browser.newPage({ viewport: { width: 390, height: 664 } });
  await p.goto(base);
  const coverage = await p.evaluate(async () => {
    const api = await (await fetch('/api/catalog')).json();
    const views = await import('/web/' + 'views.js');
    const failures: string[] = [];
    const scratch = document.createElement('div');
    for (let i = 0; i < 433; i += 10) {
      await Promise.all(
        api.tokens.slice(i, Math.min(433, i + 10)).map(async (x: { id: string }) => {
          const t = await (await fetch('/api/token/' + x.id)).json();
          scratch.innerHTML = views.token(t, { days: 7, zoom: 1 });
          if (
            !scratch.querySelector('.pulse .statement')?.textContent ||
            !scratch.querySelector('.stats b') ||
            /not checked|undefined|\bNaN\b|\bInsider\b|Drama/i.test(scratch.textContent || '') ||
            !!scratch.querySelector('.map') !== !!t.holders.topHolders.length ||
            !!scratch.querySelector('.feed') !== !!t.xFeed.length ||
            !!scratch.querySelector('.story') !== !!t.story
          )
            failures.push(x.id);
        }),
      );
    }
    return failures;
  });
  assert.deepEqual(coverage, []);
  checks.push({
    view: 'all 433',
    check: 'Browser rendered all store pulse components with no empty panels',
  });
  console.log(checks.length + ' browser checks passed · 433 routes');
  writeFileSync(
    'evidence/acceptance.json',
    JSON.stringify({ engine: 'Chromium ' + browser.version(), checks }, null, 2) + '\n',
  );
} finally {
  await browser.close();
  server.close();
}
