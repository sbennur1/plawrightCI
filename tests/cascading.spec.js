import {test, expect} from '@playwright/test'

test('Cascading Element ', async ({ page }) => {     
    await page.goto('https://www.manipalhospitals.com/');

    await page.getByRole("search",{name:"//input[@id='input-hospital']"}).fill("Goa")
 

})
