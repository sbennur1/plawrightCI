import { test, expect } from '@playwright/test';

test('filter buttons example', async ({ page }) => {
  await page.goto('https://github.com/');

  // Get all buttons
  const allButtons = page.locator('button');

  // Filter only the one with text "Sign up"
  const signUpButton = allButtons.filter({ hasText: 'Submit' });

  await signUpButton.click();

  await page.waitForTimeout(3000); // just to see
});
