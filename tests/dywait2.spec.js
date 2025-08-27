import { test, expect } from '@playwright/test';

test('Dynamic wait example - Disappear & Appear', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');

  // Click Start to load element dynamically
  await page.click('button');

  // Wait until the loading bar disappears
  await expect(page.locator('#loading')).toBeHidden({ timeout: 10000 });

  // Wait for "Hello World!" text
  const text = page.locator('#finish h4');
  await expect(text).toHaveText('Hello World!');
});
