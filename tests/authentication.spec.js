import {test, expect} from '@playwright/test'

test('Authentication testing', async ({ page }) => {     
    await page.goto('https://admin:admin@the-internet.herokuapp.com/basic_auth');
    await expect(page.locator("div.example>h3")).toHaveText("Basic Auth")
    await page.pause()
})