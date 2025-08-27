 import { test, expect } from '@playwright/test';

test('Dynamic elements demo', async ({ page }) => {
  await page.goto('https://demoqa.com/dynamic-properties');

  // 1. Handle button with dynamic ID
  // Instead of using its ID (changes every time), use text or CSS
  const dynamicButton = page.locator('button:has-text("Will enable 5 seconds")');
  await expect(dynamicButton).toBeDisabled();

  // 2. Wait until it becomes enabled
  await expect(dynamicButton).toBeEnabled({ timeout: 7000 });

  // 3. Handle element that becomes visible after delay
  const visibleButton = page.locator('#visibleAfter');
  await expect(visibleButton).toBeVisible({ timeout: 7000 });

  // 4. Dynamic ID example
  // Page has a button like <button id="dynamic-id-xyz123">Click Me</button>
  // Instead of `#dynamic-id-xyz123`, use:
  const dynamicIdButton = page.locator('button:has-text("Color Change")');
  await expect(dynamicIdButton).toBeVisible();

  console.log("✅ Dynamic elements handled successfully");
});
