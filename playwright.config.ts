import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './visual-tests',
  testMatch: '**/*.visual.ts',
  outputDir: './test-results/visual',
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:4173/french/',
    browserName: 'chromium',
    headless: true,
    viewport: { width: 390, height: 844 },
  },
  webServer: {
    command: 'pnpm preview --host 127.0.0.1',
    url: 'http://127.0.0.1:4173/french/',
    reuseExistingServer: !process.env.CI,
  },
});
