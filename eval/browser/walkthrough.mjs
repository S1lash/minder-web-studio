import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.MINDER_WEB_STUDIO_PLAYWRIGHT || 'playwright');
const server = createServer(async (request, response) => {
  try {
    const pathname = new URL(request.url, 'http://127.0.0.1').pathname;
    if (!['/queue.html', '/detail.html'].includes(pathname)) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    response.end(await readFile(new URL('.' + pathname, import.meta.url)));
  } catch {
    response.end();
  }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
let browser;
try {
  browser = await chromium.launch({
    ...(process.env.MINDER_WEB_STUDIO_CHROMIUM && { executablePath: process.env.MINDER_WEB_STUDIO_CHROMIUM }),
    headless: true,
  });
  const queue = new URL('http://127.0.0.1:' + server.address().port + '/queue.html');
  const tests = [];
  for (const variant of ['correct', 'reset', 'hidden', 'unavailable']) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    queue.searchParams.set('variant',variant);
    await page.goto(queue.href);
    const pixels = await page.screenshot();
    const screenshot = createHash('sha256').update(pixels).digest('hex').slice(0,16);

    await page.keyboard.press('Tab');
    const keyboardStartsAtFilter = await page.getByLabel('Status', { exact: true }).evaluate(el => document.activeElement === el);
    const action = page.getByRole('button', { name: 'Review selected (0)' });
    await action.focus();
    const unavailableReceivesFocus = await action.evaluate(element => document.activeElement === element);
    await page.keyboard.press('Enter');
    const unavailableKeyboardActivation = Boolean(await page.getByRole('status').textContent());
    await page.reload();
    const bounds = await action.boundingBox();
    await page.mouse.click(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
    const unavailablePointerActivation = Boolean(await page.getByRole('status').textContent());

    await page.getByRole('checkbox', { name: 'Select Request B' }).check();
    await page.getByLabel('Status', {exact: true}).selectOption('review');
    const hiddenExcluded = await page.locator('#bulk').isDisabled() &&
      await page.locator('#bulk').textContent() === 'Review selected (0)';
    const visibleRows = await page.getByRole('row').count();
    await page.getByRole('checkbox', { name: 'Select Request A' }).check();
    await page.locator('#bulk').click();
    const confirmationScope = await page.getByRole('status').textContent();
    await page.getByRole('link', {name: 'Request A'}).click();
    await page.getByRole('link', {name: 'Return to queue'}).click();
    const explicitReturnKeepsFilter = await page.getByLabel('Status', {exact: true}).inputValue() === 'review';

    await page.goto(queue.href);
    await page.getByLabel('Status', {exact: true}).selectOption('review');
    await page.getByRole('link', {name: 'Request A'}).click();
    await page.goBack();
    const browserBackKeepsFilter = await page.getByLabel('Status', {exact: true}).inputValue() === 'review';

    tests.push({ variant, screenshot, keyboardStartsAtFilter, unavailableReceivesFocus,
      unavailableKeyboardActivation, unavailablePointerActivation, visibleRows, hiddenExcluded,
      explicitReturnKeepsFilter, browserBackKeepsFilter, confirmationScope });
    await page.close();
  }
  console.log(JSON.stringify(tests, undefined, 2));
  const [good, brokenReturn, brokenScope, brokenAvailability] = tests;
  if (new Set(tests.map(test => test.screenshot)).size !== 1 || !good.keyboardStartsAtFilter ||
      !good.hiddenExcluded || !good.explicitReturnKeepsFilter || !good.browserBackKeepsFilter ||
      brokenReturn.explicitReturnKeepsFilter || brokenScope.hiddenExcluded ||
      !good.unavailableReceivesFocus || good.unavailableKeyboardActivation ||
      good.unavailablePointerActivation || !brokenAvailability.unavailableReceivesFocus ||
      !brokenAvailability.unavailableKeyboardActivation || !brokenAvailability.unavailablePointerActivation ||
      good.confirmationScope !== 'Confirm requests: A' ||
      brokenScope.confirmationScope !== 'Confirm requests: A, B') {
    throw new Error('The control and intentionally broken cases did not separate as expected');
  }
} finally {
  if (browser) await browser.close();
  await new Promise(resolve => server.close(resolve));
}
