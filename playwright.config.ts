import { defineConfig, devices } from '@playwright/test';
import { existsSync } from 'node:fs';

// Usa o Chrome do sistema quando o Chromium do Playwright não está instalado (ex.: ambientes sem rede).
const chromePath =
  process.env.CHROME_PATH ??
  ['/usr/bin/google-chrome', 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'].find(existsSync);

export default defineConfig({
  testDir: './tests',
  testMatch: /.*\.spec\.ts$/,
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env.CI,
  reporter: [['list']],
  outputDir: 'test-results/.playwright',
  use: {
    baseURL: 'http://localhost:5173',
    viewport: { width: 900, height: 700 },
    deviceScaleFactor: 1,
  },
  webServer: {
    command: 'npx vite',
    url: 'http://localhost:5173/harness.html',
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        deviceScaleFactor: 1,
        launchOptions: {
          ignoreDefaultArgs: ['--hide-scrollbars'],
          ...(chromePath ? { executablePath: chromePath } : {}),
        },
      },
    },
  ],
});
