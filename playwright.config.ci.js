const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  timeout: 120000,
  testDir: './',
  testMatch: '**/*.spec.js',
  reporter: [
    ['html', { open: 'never' }],
    ['allure-playwright', { outputFolder: 'allure-results' }],
  ],
  use: {
    headless: true,
    browserName: 'chromium',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    viewport: { width: 1920, height: 1080 },
  },
});