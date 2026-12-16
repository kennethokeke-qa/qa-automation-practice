import { defineConfig, devices } from '@playwright/test';

// Main settings for every test run.
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    // Change the site under test without editing code: BASE_URL=https://staging.example.com npm test
    baseURL: process.env.BASE_URL ?? 'https://www.saucedemo.com',
    // The practice site marks elements with data-test="...", so getByTestId() uses that.
    testIdAttribute: 'data-test',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
