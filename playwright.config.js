const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  // Test files are organized in several folders, including Login.
  testDir: './',
  testMatch: '**/*.spec.js',
  reporter: [
    ['html', { open: 'never' }],
    ['allure-playwright', { outputFolder: 'allure-results' }],
  ],
  use: {
    headless: false,
    browserName: 'chromium',
    channel: 'chrome',
    screenshot: 'on',
    video: {
      mode: 'on',
      size: { width: 1920, height: 1080 },
    },
    // Let Chrome use the available screen dimensions when launched.
    viewport: null,
    launchOptions: {
      args: ['--start-maximized'],
    },
  },
});
