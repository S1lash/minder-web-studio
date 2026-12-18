import assert from 'node:assert/strict';

const choices = [
  { label: 'Home delivery', value: 'home' },
  { label: 'Store pickup', value: 'store' },
];
const email = 'reader@example.org';

export async function checkDelivery(browser, url) {
  const results = [];
  for (const width of [390, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 844 } });
    try {
      for (const variant of ['stable', 'swapped', 'unnamed', 'shifted']) {
        url.searchParams.set('variant', variant);
        for (const choice of choices) {
          const context = `${variant} at ${width}px, ${choice.label}`;
          const response = await page.goto(url.href);
          assert.equal(response.status(), 200, context);
          await page.getByLabel(choice.label).check();
          await page.getByLabel('Receipt email').fill(email);
          const review = page.getByRole('button', { name: 'Review' });
          const bounds = await review.boundingBox();
          assert.ok(bounds, context);
          const x = bounds.x + bounds.width / 2;
          const y = bounds.y + bounds.height / 2;
          await page.mouse.move(x, y);
          await page.evaluate(() => window.deliverEstimate('Ready tomorrow'));
          assert.equal(await page.getByRole('status').textContent(), 'Ready tomorrow', context);
          const stillUnderPointer = await review.evaluate((button, point) =>
            button.contains(document.elementFromPoint(point.x, point.y)), { x, y });
          assert.equal(stillUnderPointer, variant !== 'shifted', context);
          await page.mouse.click(x, y);
          const hit = await page.getByRole('heading', { name: 'Review delivery' }).isVisible();
          assert.equal(hit, stillUnderPointer, context);
          if (!hit) {
            // A successful retry separates a moving target from a broken submit action.
            await review.click();
          }
          const [method, receipt] = await page.getByRole('definition').allTextContents();
          const expected = variant === 'swapped' ? choices.find(item => item !== choice) : choice;
          assert.equal(method, expected.value, context);
          assert.equal(receipt, variant === 'unnamed' ? '' : email, context);
          results.push({ variant, width, choice: choice.label, hit,
            method, receivedEmail: receipt === email });
        }
      }
    } finally {
      await page.close();
    }
  }
  return results;
}
