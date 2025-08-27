// tests/auth.setup.js
import { test as setup, expect } from '@playwright/test';

const authFile = 'storageState.json';

setup('Login via UI once and save auth state', async ({ page }) => {
  // 1. Go to SauceDemo login
  await page.goto('https://www.saucedemo.com/');

  // 2. Fill login form
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  // 3. Verify login success
  await expect(page).toHaveURL(/inventory\.html/);
  console.log('✅ Logged in via UI');

  // 4. Save cookies + local/sessionStorage
  await page.context().storageState({ path: authFile });
  console.log(`📌 Auth state saved at ${authFile}`);
});


