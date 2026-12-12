// PRD 5.1 (visible with no click), 5.2 (one click changes the quote) and
// 5.5 (no sideways scroll at 375 px; the button is at least 44 px tall).
import { expect, test } from '@playwright/test';
import { quotes } from '../../site/quotes.js';

test('on load, a quote and its author are visible with no click', async ({ page }) => {
  await page.goto('/');
  const text = page.getByTestId('quote-text');
  const author = page.getByTestId('quote-author');
  await expect(text).toBeVisible();
  await expect(author).toBeVisible();
  await expect(text).not.toHaveText('');
  await expect(author).not.toHaveText('');
  const shown = await text.textContent();
  const match = quotes.find((quote) => quote.text === shown);
  expect(match, `shown text is one of the quotes: ${shown}`).toBeTruthy();
  await expect(author).toHaveText(match.author);
});

test('"Another quote" changes the quote, and never repeats the one just shown', async ({ page }) => {
  await page.goto('/');
  const text = page.getByTestId('quote-text');
  const author = page.getByTestId('quote-author');
  const button = page.getByRole('button', { name: 'Another quote' });
  await expect(text).not.toHaveText('');

  let before = await text.textContent();
  // One click, then 10 more.
  for (let i = 0; i < 11; i += 1) {
    await button.click();
    await expect(text).not.toHaveText(before);
    const shown = await text.textContent();
    const match = quotes.find((quote) => quote.text === shown);
    expect(match, `shown text is one of the quotes: ${shown}`).toBeTruthy();
    await expect(author).toHaveText(match.author);
    before = shown;
  }
});

test('the longest quote and the button fit 375 px with no sideways scroll', async ({ page }) => {
  let longest = 0;
  quotes.forEach((quote, index) => {
    if (quote.text.length > quotes[longest].text.length) longest = index;
  });
  // Stub Math.random so pickIndex lands in the middle of the longest quote's slot.
  const value = (longest + 0.5) / quotes.length;
  await page.addInitScript((v) => {
    Math.random = () => v;
  }, value);

  await page.goto('/');
  await expect(page.getByTestId('quote-text')).toHaveText(quotes[longest].text);
  await expect(page.getByTestId('quote-author')).toHaveText(quotes[longest].author);
  const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(scrollWidth).toBeLessThanOrEqual(375);

  const button = page.getByRole('button', { name: 'Another quote' });
  await expect(button).toBeVisible();
  const box = await button.boundingBox();
  expect(box.height).toBeGreaterThanOrEqual(44);
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(375);
});
