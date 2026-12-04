import { defineConfig } from '@playwright/test';

const port = process.env.PLAYWRIGHT_PORT ?? '4173';

export default defineConfig({
  testDir: './visual-tests',
  testMatch: ['**/*.visual.ts', '**/*.ui.ts'],
  outputDir: './test-results/visual',
  reporter: 'list',
  use: {
    baseURL: `http://127.0.0.1:${port}/french/`,
    browserName: 'chromium',
    headless: true,
    launchOptions: process.env.PLAYWRIGHT_EXECUTABLE_PATH
      ? { executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH }
      : {},
    viewport: { width: 390, height: 844 },
  },
  webServer: {
    command: `pnpm preview --host 127.0.0.1 --port ${port}`,
    url: `http://127.0.0.1:${port}/french/`,
    reuseExistingServer: !process.env.CI,
  },
});
