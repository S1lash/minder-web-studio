import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { checkDelivery } from './delivery.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.MINDER_WEB_STUDIO_PLAYWRIGHT || 'playwright');
const server = createServer(async (request, response) => {
  try {
    const pathname = new URL(request.url, 'http://127.0.0.1').pathname;
    if (!['/queue.html', '/detail.html', '/search.html', '/delivery.html'].includes(pathname)) {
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
  for (const variant of ['correct', 'reset', 'hidden', 'unavailable', 'tab-only', 'shared-selection']) {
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
    const reopened = await browser.newPage();
    await reopened.goto(page.url());
    const reopenedFilter = await reopened.getByLabel('Status', {exact: true}).inputValue();
    const reopenedSelection = await reopened.locator('input:checked').count();
    const reopenedActionDisabled = await reopened.locator('#bulk').isDisabled();
    const reopenedConfirmation = await reopened.getByRole('status').textContent();
    const reopenedRows = await reopened.getByRole('link').allTextContents();
    await reopened.close();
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
      explicitReturnKeepsFilter, browserBackKeepsFilter, confirmationScope,
      reopenedFilter, reopenedSelection, reopenedActionDisabled, reopenedConfirmation, reopenedRows });
    await page.close();
  }
  const [good, brokenReturn, brokenScope, brokenAvailability, tabOnly, sharedSelection] = tests;
  const cleanAction = test => test.reopenedSelection === 0 && test.reopenedActionDisabled &&
    test.reopenedConfirmation === '';
  if (new Set(tests.map(test => test.screenshot)).size !== 1 || !good.keyboardStartsAtFilter ||
      !good.hiddenExcluded || !good.explicitReturnKeepsFilter || !good.browserBackKeepsFilter ||
      good.reopenedFilter !== 'review' || good.reopenedRows.join() !== 'Request A' || !cleanAction(good) ||
      !tabOnly.explicitReturnKeepsFilter || !tabOnly.browserBackKeepsFilter ||
      tabOnly.reopenedFilter !== 'all' || tabOnly.reopenedRows.join() !== 'Request A,Request B' ||
      tabOnly.confirmationScope !== 'Confirm requests: A' || !cleanAction(tabOnly) ||
      sharedSelection.reopenedFilter !== 'review' || sharedSelection.reopenedSelection !== 1 ||
      sharedSelection.reopenedActionDisabled || sharedSelection.confirmationScope !== 'Confirm requests: A' ||
      brokenReturn.explicitReturnKeepsFilter || brokenScope.hiddenExcluded ||
      !good.unavailableReceivesFocus || good.unavailableKeyboardActivation ||
      good.unavailablePointerActivation || !brokenAvailability.unavailableReceivesFocus ||
      !brokenAvailability.unavailableKeyboardActivation || !brokenAvailability.unavailablePointerActivation ||
      good.confirmationScope !== 'Confirm requests: A' ||
      brokenScope.confirmationScope !== 'Confirm requests: A, B') {
    throw new Error('The control and intentionally broken cases did not separate as expected');
  }
  const searchTests = [];
  for (const variant of ['current-query', 'stale']) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    const url = new URL('/search.html', queue);
    url.searchParams.set('variant', variant);
    await page.goto(url.href);
    const search = page.getByRole('searchbox', { name: 'Search' });
    const results = page.getByRole('listbox', { name: 'Results' });
    const apply = page.getByRole('button', { name: 'Apply selection' });
    async function deliver(query, response) {
      await page.evaluate(({ query, response }) => window.deliverSearchResult(query, response), { query, response });
    }
    await search.fill('a');
    await search.fill('ab');
    await deliver('ab', { items: ['Current item'] });
    await results.selectOption('Current item');
    await deliver('a', { items: ['Previous item'] });
    const keptSelection = await results.inputValue() === 'Current item' && await apply.isEnabled();
    const renderedItems = await results.getByRole('option').allTextContents();
    await search.fill('c');
    await search.fill('cd');
    await deliver('cd', { items: ['Latest item'] });
    await deliver('c', { error: true });
    const keptFocus = await search.evaluate(element => document.activeElement === element);
    const ignoredStaleError = await page.locator('#status').textContent() === 'Choose a result.';
    if (ignoredStaleError) {
      await results.focus();
      await page.keyboard.press('ArrowDown');
      await apply.focus();
      await page.keyboard.press('Enter');
    }
    searchTests.push({ variant, keptSelection, renderedItems, keptFocus, ignoredStaleError,
      applied: await page.locator('#output').textContent() });
    await page.close();
  }
  const [current, stale] = searchTests;
  if (!current.keptSelection || current.renderedItems.join() !== 'Current item' ||
      !current.keptFocus || !current.ignoredStaleError || current.applied !== 'Selected: Latest item' ||
      stale.keptSelection || stale.renderedItems.join() !== 'Previous item' || stale.ignoredStaleError) {
    throw new Error('Current and stale search results did not separate as expected');
  }
  const deliveryTests = await checkDelivery(browser, new URL('/delivery.html', queue));
  console.log(JSON.stringify([...tests, ...searchTests, ...deliveryTests], undefined, 2));
} finally {
  if (browser) await browser.close();
  await new Promise(resolve => server.close(resolve));
}
