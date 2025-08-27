import {test, expect} from '@playwright/test'

test.describe(
  'Example to demonstrate handling of JavaScript Alert, Confirm, Prompt in Playwright',
  () => {
    test.beforeEach(async ({page}) => {
      await page.goto('https://www.wakefit.co/')
      page.locator("//p[@class='pb-1'][normalize-space()='Zense']").hover()

    })


})