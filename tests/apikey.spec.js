import { test, expect, request } from '@playwright/test';

// Put your API key here
const API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY';
const CITY = 'London';

test('Weather API - validate temperature data', async ({ request }) => {
  // Create a new API context with baseURL
  const apiContext = await request.newContext({
    baseURL: 'https://api.openweathermap.org/data/2.5'
  });

  // Call the weather endpoint
  const response = await apiContext.get(`/weather?q=${CITY}&appid=${API_KEY}&units=metric`);

  // Ensure request succeeded
  expect(response.ok()).toBeTruthy();

  // Parse JSON
  const data = await response.json();
  console.log("🌤 Weather API Response:", data);

  // Validate fields
  expect(data.name).toBe(CITY);
  expect(data.main).toHaveProperty('temp');  // has temperature
  expect(typeof data.main.temp).toBe('number');
});
