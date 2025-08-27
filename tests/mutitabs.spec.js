import {test, expect} from '@playwright/test'

test('multi Tab Test', async ({ browser }) => {  
    
  const context = await browser.newContext()

  const page = await context.newPage()

  await page.goto("https://freelance-learn-automation.vercel.app/login")
  
 const [newPage] = await Promise.all 
 (
    [
         context.waitForEvent('page'),
         page.locator("(//a[contains(@href,'facebook')])[1]").click()
    ])

    

    await newPage.locator("(//input[@name='email'])[2]").fill("s@yahoo.com")

await page.pause()
})