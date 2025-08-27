import {test, expect} from '@playwright/test' 
 
 test("Calendar demo date picker", async ({ page }) => {
     await page.goto("https://testautomationpractice.blogspot.com/");

     const textContent1 = await page.getByLabel('Select month').textContent
     //const textContent = await page.get('.ui-datepicker-year');
     console.log(textContent1);


 })