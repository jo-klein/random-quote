import { defineConfig } from '@playwright/test';

// One browser at one width (TDD, "Test plan"): Chromium at 375 x 667.
export default defineConfig({
  testDir: './tests/browser',
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://127.0.0.1:8081',
  },
  projects: [
    {
      name: 'chromium-375',
      use: {
        browserName: 'chromium',
        viewport: { width: 375, height: 667 },
      },
    },
  ],
  webServer: {
    // Its own port, so it doesn't collide with `npm start` on 8080.
    command: 'npx http-server site -c-1 -p 8081 -a 127.0.0.1 --silent',
    url: 'http://127.0.0.1:8081',
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
