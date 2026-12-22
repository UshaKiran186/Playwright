import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  testDir: './tests',

  timeout: 30000,

  reporter: 'html',

  use: {
    headless: true,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
    video: 'retain-on-failure'
  },

  projects: [

    {
      name: 'Android Chrome',

      use: {
        ...devices['Pixel 7'],
        browserName: 'chromium',
      },
    },

    {
      name: 'iPhone Safari',

      use: {
        ...devices['iPhone 13'],
        browserName: 'webkit',
      },
    },

  ],

});