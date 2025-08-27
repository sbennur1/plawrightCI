// @ts-check
const { test, expect } = require('@playwright/test');

test('[@funtest] get by plcaeholder', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page
    .getByPlaceholder('Username')
    .fill('Admin');
    await page
    .getByPlaceholder('Password')
    .fill('admin123');
    await page.locator('//button[@type="submit"]').click()

  await page.pause()
});