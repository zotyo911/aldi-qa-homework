
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,

  timeout: 30_000,

  expect: {
    timeout: 10_000,
  },

  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],

  use: {
    trace: 'retain-on-failure',
  },

  projects: [
    {
      name: 'ui-chromium',
      testDir: './tests/ui',

      use: {
        testIdAttribute: 'data-test',
        ...devices['Desktop Chrome'],
        baseURL: process.env.UI_BASE_URL ||
          'https://practicesoftwaretesting.com',

        headless: true,
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
      },
    },

    {
      name: 'api',
      testDir: './tests/api',

      use: {
        baseURL: process.env.API_BASE_URL || 'https://api.apimocker.com',
      },
    },
  ],
});
