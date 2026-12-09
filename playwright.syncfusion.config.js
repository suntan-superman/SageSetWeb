import { defineConfig, devices } from '@playwright/test';
import { resolve } from 'node:path';
const root = process.cwd();
export default defineConfig({
  testDir: './tests/e2e/syncfusion', testMatch: '**/*.spec.js', testIgnore: '**/*.production.spec.js', fullyParallel: false,
  forbidOnly: Boolean(process.env.CI), retries: 0, workers: 1, timeout: 30_000, expect: { timeout: 8_000 },
  reporter: [['list'], ['html', { outputFolder: 'playwright-report/syncfusion', open: 'never' }], ['junit', { outputFile: 'test-results/syncfusion-junit.xml' }]],
  outputDir: 'test-results/syncfusion',
  use: { baseURL: 'http://127.0.0.1:4182', ...devices['Desktop Chrome'], trace: 'retain-on-failure', screenshot: 'only-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: { command: 'node node_modules/vite/bin/vite.js --config vite.syncfusion.config.js --host 127.0.0.1 --port 4182 --strictPort', url: 'http://127.0.0.1:4182/tests/e2e/syncfusion/sageset-fixture.html', reuseExistingServer: !process.env.CI, timeout: 60_000 },
});

