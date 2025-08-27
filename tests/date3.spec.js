import { test, expect } from '@playwright/test';

test("Calendar demo with dynamic navigation", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  // 🎯 Target date
  const targetYear = 2024;
  const targetMonth = "May";   // must match UI text (e.g. "May", "June")
  const targetDay = "23";

  // Open calendar
  await page.click('#datepicker');

  while (true) {
    // Get current displayed month/year
    const month = (await page.locator('//span[@class="ui-datepicker-month"]').textContent()).trim();
    const year = parseInt(await page.locator('//span[@class="ui-datepicker-year"]').textContent());

    if (month === targetMonth && year === targetYear) {
      break; // ✅ correct page
    }

    // Convert month name to number for comparison
    const monthMap = {
      January: 1, February: 2, March: 3, April: 4, May: 5, June: 6,
      July: 7, August: 8, September: 9, October: 10, November: 11, December: 12
    };

    const currentMonthNum = monthMap[month];
    const targetMonthNum = monthMap[targetMonth];

    // Compare (year first, then month)
    if (year > targetYear || (year === targetYear && currentMonthNum > targetMonthNum)) {
      // 📅 target is in the past → click Prev
      await page.click('//a[@title="Prev"]');
    } else {
      // 📅 target is in the future → click Next
      await page.click('//a[@title="Next"]');
    }
  }

  // Select the day
  await page.click(`//a[text()="${targetDay}"]`);

  // Verify selected date
  const value = await page.inputValue('#datepicker');
  console.log("📅 Selected Date:", value);
});

