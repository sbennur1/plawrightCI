import { test, expect } from '@playwright/test';

test('Dynamic wait example - DemoQA', async ({ page }) => {
  await page.goto('https://demoqa.com/dynamic-properties');

  // Button becomes visible after 5 seconds
  const visibleButton = page.locator('#visibleAfter');

  // Explicit dynamic wait
  await expect(visibleButton).toBeVisible({ timeout: 7000 });

  console.log("✅ Button appeared after delay");
});
