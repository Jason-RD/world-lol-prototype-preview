import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
const sizes = {
  VOL: '76,437.24',
  iVOL: '28,878.90',
  BULL: '38,777.20',
  iBULL: '53,094.56',
  BEAR: '22,129.59',
  iBEAR: '25,108.69',
};
const btn = (p: Page, name: string | RegExp) =>
  p.getByRole('button', { name, exact: typeof name === 'string' });
const click = async (p: Page, name: string | RegExp) => btn(p, name).click();
const errors = new WeakMap<Page, string[]>();
test.beforeEach(async ({ page }) => {
  errors.set(page, []);
  page.on('pageerror', (e) => errors.get(page)!.push(e.message));
});
test.afterEach(async ({ page }) => {
  expect(errors.get(page)).toEqual([]);
});
async function start(p: Page, path = '/perps/') {
  await p.goto(path);
  await expect(p.locator('.status')).toContainText('Simulated feed');
  await expect(p.locator('.warning')).toHaveCount(0);
  await p.evaluate(() => document.fonts.ready);
}
async function check(p: Page) {
  expect(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const text = await p.locator('main').innerText();
  expect(text).not.toMatch(
    /\b(GOD|APY|yield|guaranteed|risk.free|returns?|profit|several times)\b|\+\d+(?:\.\d+)?%/i,
  );
}
for (const [width, height] of [
  [390, 664],
  [393, 852],
  [1440, 900],
])
  for (const theme of ['light', 'dark'] as const) {
    test.describe(width + '×' + height + ' ' + theme, () => {
      test.use({ viewport: { width, height }, colorScheme: theme, hasTouch: width < 500 });
      test('Ticket, brand, chart and order book', async ({ page: p }) => {
        await start(p);
        await check(p);
        await expect(p.locator('#app')).toHaveAttribute('data-theme', theme);
        await expect(p.locator('header')).toHaveCSS('background-color', 'rgb(229, 32, 63)');
        await expect(p.locator('.cta')).toHaveCSS('background-color', 'rgb(204, 26, 54)');
        await expect(p.locator('.calc')).toContainText('liquidation');
        await expect(p.locator('.risk')).toContainText('Liquidation risk');
        await expect(p.locator('canvas')).toBeVisible();
        await click(p, 'Order book');
        await expect(p.locator('.level')).toHaveCount(16);
        await click(p, 'Order book');
        await click(p, 'Cross');
        await expect(p.locator('.calc')).toContainText('No positive level');
        await click(p, 'Short');
        await expect(p.locator('.calc')).not.toContainText('No positive level');
        await click(p, 'Isolated');
        await click(p, '20×');
        await expect(p.locator('.cta')).toContainText('Open short');
      });
      test('All six snapshot charts, risk line and Buy Box in the viewport', async ({ page: p }) => {
        await start(p, '/perp-tokens/');
        for (const [k, size] of Object.entries(sizes)) {
          await p
            .locator('.picker button')
            .filter({ has: p.getByText(k, { exact: true }) })
            .click();
          await expect(p.locator('.navchart')).toContainText('$' + size);
          await expect(p.locator('.buy .cta')).toContainText('Buy ' + k);
          await expect(p.locator('.navchart svg path').first()).toBeAttached();
          expect(await p.locator('canvas').evaluate((e) => e.getBoundingClientRect().height)).toBeGreaterThan(
            75,
          );
          const bottom = await p.locator('.buy').evaluate((e) => e.getBoundingClientRect().bottom);
          expect(bottom, k + ' full box').toBeLessThanOrEqual(height);
          await check(p);
          if (k === 'iBEAR') await expect(p.locator('.navchart')).toContainText('about twice');
        }
        await click(p, '30D');
        await click(p, '24H');
        await click(p, 'Trade BTC perps');
        await expect(p.locator('.ticket')).toBeVisible();
      });
      test('Three periods, ranking rules, inspect and copy without submission', async ({ page: p }) => {
        await start(p, '/perps/leaderboard/');
        await check(p);
        for (const key of ['Daily', 'Weekly', 'Season']) {
          await click(p, key);
          await expect(btn(p, key)).toHaveAttribute('aria-pressed', 'true');
        }
        await click(p, 'Ranking rules');
        await expect(p.locator('dialog')).toContainText('completed trades');
        await click(p, 'Close drawer');
        await p
          .locator('button.standing')
          .filter({ hasText: /Long |Short / })
          .first()
          .click();
        await expect(p.locator('dialog')).toContainText('BTC perpetual');
        await click(p, 'Copy trade to ticket');
        await expect(p.locator('.ticket')).toBeVisible();
        await expect(p.locator('.account')).toContainText('No open positions');
        await expect(p.locator('.toast')).toContainText('Copied');
      });
    });
  }
test('Market long, immediate rebate, close and ledger history', async ({ page: p }) => {
  await start(p);
  await click(p, 'Open long · Demo');
  await expect(p.locator('.position')).toContainText('BTC · Long');
  await expect(p.locator('.toast')).toContainText('LOL');
  expect(await p.locator('.position meter').evaluate((e) => (e as HTMLMeterElement).value)).toBeGreaterThan(
    0,
  );
  await p.waitForTimeout(1050);
  await click(p, 'Close · Flat');
  await expect(p.locator('.account')).toContainText('No open positions');
  await click(p, 'Fills');
  await expect(p.locator('.account .item')).toHaveCount(2);
  await click(p, 'Funding History');
  await expect(p.locator('.account')).toContainText('hour');
  await p.reload();
  await expect(p.locator('.points')).not.toHaveText('0 LOL');
});
test('Resting limit, reload and cancel', async ({ page: p }) => {
  await start(p);
  await click(p, 'Limit');
  await p.getByLabel('Limit price').fill('1000');
  await click(p, 'Open long · Demo');
  await expect(btn(p, 'Cancel')).toBeVisible();
  await p.reload();
  await click(p, /Open Orders/);
  await click(p, 'Cancel');
  await expect(p.locator('.account')).toContainText('No open orders');
});
test('Wallet settings, threshold, cap, token shares and recovery', async ({ page: p }) => {
  await start(p, '/perp-tokens/VOL/');
  for (const x of ['119.99', '120', '1000000']) {
    await click(p, 'Set Demo BTC holdings');
    await p.getByLabel('BTC holdings').fill(x);
    await click(p, 'Save settings');
    if (x === '119.99') await expect(p.locator('.hedge')).toHaveCount(0);
    else await expect(p.locator('.hedge')).toContainText(x === '120' ? '$10 of VOL' : '$7,640 of VOL');
  }
  await click(p, 'Use $7,640 of VOL');
  await expect(p.getByLabel('Spend')).toHaveValue('7640');
  await p.getByLabel('Spend').fill('7641');
  await expect(p.getByLabel('Spend')).toHaveValue('7640');
  await p.getByLabel('Spend').fill('100');
  await click(p, 'Buy VOL · Demo');
  await expect(p.locator('.ticketBottom')).toContainText('$100.00');
  await expect(p.locator('.hedge')).toContainText('$7,540');
  await p.locator('.wallet').click();
  await expect(p.locator('dialog')).toContainText('shares');
  await click(p, 'Reset Demo cash');
  await expect(p.locator('.wallet')).toContainText('$10,000');
});
test('Settings, shortcut, search, alternate chart, indicators, rewards, theme', async ({ page: p }) => {
  await start(p);
  await click(p, 'Switch chart type');
  for (const key of ['MA', 'EMA', 'Bollinger', 'MACD', 'RSI', 'Depth', 'Funding', 'Volume']) {
    await click(p, 'Indicators');
    await p
      .locator('dialog button.item')
      .filter({ has: p.getByText(key, { exact: true }) })
      .click();
    await expect(p.locator('.indicator')).toContainText(key);
  }
  await click(p, '5s');
  await click(p, '30s');
  await click(p, '1m');
  await click(p, 'Trading settings');
  await p.getByLabel('Daily loss limit').fill('150');
  await p.getByLabel('Play a sound on fills').check();
  await click(p, 'Save settings');
  await click(p, 'LOL rewards');
  await expect(p.locator('dialog')).toContainText('10%');
  await p.keyboard.press('Escape');
  await click(p, 'Switch theme');
  await p.keyboard.press('Control+k');
  await p.locator('#search').fill('iBULL');
  await p.locator('dialog button.item').first().click();
  await expect(p.locator('.navchart h1')).toHaveText('iBULL');
  await p.reload();
  await expect(p.locator('#app')).toHaveAttribute('data-theme', 'dark');
  await click(p, 'Perps');
  await click(p, 'Trading settings');
  await expect(p.getByLabel('Daily loss limit')).toHaveValue('150');
});
test('Advanced order guards, presets and cross short flip', async ({ page: p }) => {
  await start(p);
  await click(p, '10%');
  await expect(p.getByLabel('Margin', { exact: true })).toHaveValue('1000.00');
  await click(p, 'Stop loss / target');
  await p.getByLabel('Stop loss', { exact: true }).fill('200000');
  await expect(p.locator('.cta')).toBeDisabled();
  await p.getByLabel('Stop loss', { exact: true }).fill('90000');
  await click(p, 'Open long · Demo');
  await expect(p.locator('.position')).toContainText('Stop');
  await click(p, 'Stop loss / target');
  await click(p, 'Short');
  await click(p, 'Cross');
  await p.waitForTimeout(1050);
  await click(p, 'Flip to short · Demo');
  await expect(p.locator('.position')).toContainText('BTC · Short');
  await expect(p.locator('.position')).toContainText('cross');
});
test('React mount uses same snapshot, token UI and theme', async ({ page: p }) => {
  await p.route('**/lane2/start.js', (r) =>
    r.fulfill({ body: readFileSync('tests/react-bundle.js'), contentType: 'text/javascript' }),
  );
  await start(p);
  await expect(p.locator('.navchart h1')).toHaveText('iBEAR');
  await expect(p.locator('#app > div')).toHaveAttribute('data-theme', 'dark');
  await click(p, 'Perps');
  await expect(p.locator('.ticket')).toBeVisible();
});
test('Mobile reward pop clears on navigation and stays clear of the Buy Box', async ({ page: p }) => {
  await p.setViewportSize({ width: 390, height: 664 });
  await start(p);
  await click(p, 'Open long · Demo');
  await expect(p.locator('.toast')).toContainText('LOL');
  await click(p, 'Perp Tokens');
  await expect(p.locator('.toast')).toBeHidden();
  await p.waitForTimeout(1050);
  await click(p, 'Buy VOL · Demo');
  await expect(p.locator('.toast')).toContainText('Buy VOL');
  const top = await p.locator('.buy').evaluate(e => e.getBoundingClientRect().top);
  expect(await p.locator('.toast').evaluate(e => e.getBoundingClientRect().bottom)).toBeLessThan(top);
});
