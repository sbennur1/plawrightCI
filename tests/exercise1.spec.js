const { test, expect } = require('@playwright/test');

test('get by label', async ({ page }) => {
  await page.goto('https://practice.expandtesting.com/form-validation');
  await page.locator('.form-select').selectOption({index:1})
   
     await page.pause()


})