const { test, expect } = require('@playwright/test');

test('test', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
    await page.getByRole('link', { name: 'PIM' }).click();
    await page.getByRole('button', { name: ' Add' }).click();
    await page.locator('div').filter({ hasText: /^Employee Full Name$/ }).nth(3).click();
    await page.locator('div').filter({ hasText: /^Employee Full Name$/ }).nth(3).click();
    await page.getByPlaceholder('First Name').click();
    await page.getByPlaceholder('First Name').fill('test');
    await page.getByPlaceholder('Middle Name').click();
    await page.getByPlaceholder('Middle Name').fill('test1');
    await page.getByPlaceholder('Last Name').click();
    await page.getByPlaceholder('Last Name').fill('test2');
    await page.locator('div').filter({ hasText: /^Employee Id$/ }).first().click();
    await page.getByRole('button', { name: 'Save' }).click();
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewPersonalDetails/empNumber/193');
  });