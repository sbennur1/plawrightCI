import {test, expect} from '@playwright/test'

test("Mock API  ", async ({ page}) => {


    await page.route('*/**/api/v1/fruits', async(route) => {
    const json = [{ name:'user1', id: 40}]
    await route.fulfill({json})
    })

    await page.goto("https://demo.playwright.dev/api-mocking/")
    await expect(page.getByText('user1')).toBeVisible()

})