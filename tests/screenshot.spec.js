import { test } from '@playwright/test';

test('full page screenshot', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.screenshot({ path: 'fullpage1.png', fullPage: true });
});
