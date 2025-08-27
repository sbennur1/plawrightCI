// @ts-check
const { test, expect } = require('@playwright/test');

test('visit web page', async ({ page }) => {
  await page.goto('https://www.wakefit.co/');

   
  //const optionFirst = await page.locator("/html/body/script[22]/text()").click()
  const optionSecond = await page.locator("//p[@class='border-b border-b-dusk pb-2 text-sm font-semibold text-dusk transition-colors duration-300 hover:text-dawn']").click() 

  //optionFirst.hover()
  //optionSecond.hover()
  await page.waitForTimeout(10000)
});

 