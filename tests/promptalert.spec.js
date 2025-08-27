import {test, expect} from '@playwright/test'

test.describe(
  'Example to demonstrate handling of JavaScript Alert, Confirm, Prompt in Playwright',
  () => {
    test.beforeEach(async ({page}) => {
      await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
    })

    test('Handling JS Confirm - Validate Confirm Text and Click Cancel', async ({
        page,
      }) => {
        page.on('dialog', async (dialog) => {
          expect(dialog.message()).toEqual('I am a JS Confirm')
          await dialog.dismiss()
        })
        await page.locator('text=Click for JS Confirm').click()
        await expect(page.locator('#result')).toHaveText('You clicked: Cancel')
      })
  
      test('Handling JS Prompt - Input text in prompt, Click OK and Validate Input Text', async ({
        page,
      }) => {
        page.on('dialog', async (dialog) => {
          expect(dialog.message()).toEqual('I am a JS prompt')
          await dialog.accept('Hello Team')
        })
        await page.locator('text=Click for JS Prompt').click()
        await expect(page.locator('#result')).toHaveText(
          'You entered: Hello Team'
        )
      })
    })  
