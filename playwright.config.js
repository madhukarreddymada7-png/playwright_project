const { devices } = require('@playwright/test');

module.exports = {
  testDir: './tests',
  retries: 1,
  workers: 2,
  reporter: [['html', { open: 'never' }]],

  use: {
    baseURL: 'https://www.saucedemo.com',
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },

  projects: [
    { name: 'Chromium', use: { ...devices['Desktop Chrome'] } },
  ],
};
