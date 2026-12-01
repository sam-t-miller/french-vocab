import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './visual-tests',
  testMatch: '**/*.visual.ts',
  outputDir: './test-results/visual',
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:4173/french/',
    browserName: 'chromium',
    headless: true,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 1000 } },
    },
  ],
  webServer: {
    command: 'pnpm preview -- --host 127.0.0.1',
    url: 'http://127.0.0.1:4173/french/',
    reuseExistingServer: !process.env.CI,
  },
});
