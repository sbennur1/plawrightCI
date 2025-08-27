// @ts-check
 const { test, expect } = require('@playwright/test');

test('Check box Testing', async ({ page }) => {     
await page.goto('https://practice.expandtesting.com/upload');
await page.locator("//input[@id='fileInput']").setInputFiles('C:/playwright/tests/hello.js')
await page.locator('#fileSubmit').click()
await page.pause()

})


