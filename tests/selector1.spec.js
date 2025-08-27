// @ts-check
const { test, expect } = require('@playwright/test');

test('has title', async ({ page }) => {
     
  await page.goto('https://www.saucedemo.com/');
  await page.pause();
  //using object property
  await page.click('id=user-name');
  await page.locator('id=user-name').fill('user1')
  // using CSS Selector 
  //#login-button
  await page.locator('#login-button').click()
  // using x-path
  // //input[@name='password']
  await page.locator('xpath=//input[@name="password"]').fill('user2')
  await page.locator('//input[@name="password"]').fill('user2')
// using text
await page.locator('text=Login').click()
await page.locator('input:has-text("Login")').click()
});