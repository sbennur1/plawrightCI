import { test, expect } from '@playwright/test';

test('Dynamic wait example - Enabled button', async ({ page }) => {
  await page.goto('https://demoqa.com/dynamic-properties');

  const enableButton = page.locator('#enableAfter');

  // Initially disabled, then becomes enabled after 5s
  await expect(enableButton).toBeEnabled({ timeout: 7000 });

  await enableButton.click();
  console.log("✅ Button enabled and clicked");
});
