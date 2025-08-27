// @ts-check
const { test, expect } = require('@playwright/test');

test('Radio Button Testing', async ({ page }) => {     
await page.goto('https://artoftesting.com/samplesiteforselenium');
const maleradio = page.locator("#male")
await maleradio.check();
await expect(maleradio).toBeChecked
//await page.pause()
const femaleradio = page.locator("#female")
await femaleradio.check();
await expect(femaleradio).toBeChecked
await page.pause()
});