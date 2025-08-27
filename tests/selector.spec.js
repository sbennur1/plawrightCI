// @ts-check
const { test, expect } = require('@playwright/test');

test('has selectors', async ({ page }) => {     
await page.goto('https://www.saucedemo.com/');

// first method - Object Properties
// user name text box - id="user-name"
await page.click('id=user-name');
await page.locator('id=user-name').fill('user1')

// Entering for Password Text box - id="password"
await page.locator('id=password').fill('user1')

// using CSS Selector - #login-button
//await page.locator('#login-button').click()

// using x-path
await page.locator('xpath=//input[@name="password"]').fill('user2')

// By using text 
await page.locator('input:has-text("Login")').click()
await page.pause();
})