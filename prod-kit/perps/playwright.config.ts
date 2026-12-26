import { defineConfig } from '@playwright/test';
export default defineConfig({
  fullyParallel: true,
  testDir: 'tests',
  testMatch: 'acceptance.spec.ts',
  timeout: 25000,
  workers: 2,
  retries: 0,
  reporter: [['list'], ['json', { outputFile: 'test-results/results.json' }]],
  use: {
    baseURL: 'http://127.0.0.1:4357',
    launchOptions: { executablePath: process.env.CHROMIUM_PATH || undefined },
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'node backend/main.ts',
    env: {
      PORT: '4357',
      HOST: '127.0.0.1',
      NODE_ENV: 'test',
      DATABASE_URL: '',
      VOL_METRICS_URL: '',
      FEED: 'demo',
      PUBLIC_ORIGIN: '',
    },
    url: 'http://127.0.0.1:4357/perps/',
    reuseExistingServer: false,
  },
});
