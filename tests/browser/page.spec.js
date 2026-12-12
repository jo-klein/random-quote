// PRD 5.1 (visible with no click) and 5.5 (no sideways scroll at 375 px).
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

test('the longest quote fits 375 px with no sideways scroll', async ({ page }) => {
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
});
