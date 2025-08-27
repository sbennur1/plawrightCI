import {test, expect} from '@playwright/test'

// Test start - preparations - Opening web Page 
test.describe(
  'Example to demonstrate handling of JavaScript Alert, Confirm, Prompt in Playwright',
  () => {
    test.beforeEach(async ({page}) => {
      await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
      await page.pause()
    })

    
// Handles  Dialog box text verification and Accept Dialog Box 

   test('Handling JS Alert - Validate Alert Text and Click OK', async ({
      page,
    }) => {
      page.on('dialog', async (dialog) => {
        expect(dialog.message()).toEqual('I am a JS Alert')
        await dialog.accept()
      })

//  Verify Result text output after disappearing dialog box
      await page.locator('text=Click for JS Alert').click()
      await expect(page.locator('#result')).toHaveText(
        'You successfully clicked an alert'
      )
      
    })

})

 
