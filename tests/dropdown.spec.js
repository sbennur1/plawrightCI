// @ts-check
const { test, expect } = require('@playwright/test');

test('Check box Testing', async ({ page }) => {     
await page.goto('http://autopract.com/selenium/dropdown1/');
//await page.locator('.custom-select').selectOption('item2')
await page.locator('.custom-select').selectOption({label:'Football'})
//await page.locator('.custom-select').selectOption({index:2})
await page.pause()

})