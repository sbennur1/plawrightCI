import { test, expect } from '@playwright/test';

test('Handle browser dialogs', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  // Listen for dialog event
  page.once('dialog', async dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept();   // or dialog.dismiss()
  });

  // Click button that triggers alert
  await page.click('text=Click for JS Alert');

  // Assert result
  await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
});
