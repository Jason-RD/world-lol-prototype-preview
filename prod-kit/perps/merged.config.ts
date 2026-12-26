import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: 'tests',
  outputDir: 'merged-results',
  testMatch: 'merged.spec.ts',
  timeout: 32000,
  workers: 2,
  fullyParallel: true,
  retries: 0,
  reporter: [['list'], ['json', { outputFile: 'merged-results/results.json' }]],
  use: {
    baseURL: 'http://127.0.0.1:4318',
    launchOptions: { executablePath: process.env.CHROMIUM_PATH || undefined },
    reducedMotion: 'reduce',
    actionTimeout: 6500,
  },
  webServer: {
    command: 'node ../start-demo.mjs',
    env: {
      HOST: '127.0.0.1',
      PORT: '4318',
      NODE_ENV: 'test',
      FEED: 'demo',
      PUBLIC_ORIGIN: '',
      VOL_METRICS_URL: '',
      DATABASE_URL: '',
    },
    url: 'http://127.0.0.1:4318/healthz',
    reuseExistingServer: false,
  },
});
