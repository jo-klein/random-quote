// The Tests and hosting card's browser test: proves the browser job runs.
// Card 1 replaces the placeholder page, and this test with it.
import { expect, test } from '@playwright/test';

test('the placeholder page says the site is coming, with no sideways scroll', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('body')).toContainText(/coming/i);
  const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(scrollWidth).toBeLessThanOrEqual(375);
});
