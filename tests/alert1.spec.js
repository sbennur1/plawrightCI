import {test, expect} from '@playwright/test'

test.describe(
  'Example to demonstrate handling of JavaScript Alert, Confirm, Prompt in Playwright',
  () => {
    test.beforeEach(async ({page}) => {
      await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
    })
})