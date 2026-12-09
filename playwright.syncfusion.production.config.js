import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: './tests/e2e/syncfusion', testMatch: '**/*.production.spec.js', fullyParallel: false,
  retries: 0, workers: 1, timeout: 45_000, expect: { timeout: 12_000 },
  reporter: [['list'], ['html', { outputFolder: 'playwright-report/syncfusion-production', open: 'never' }], ['junit', { outputFile: 'test-results/syncfusion-production-junit.xml' }]],
  outputDir: 'test-results/syncfusion-production',
  use: { baseURL: process.env.SYNCFUSION_PRODUCTION_URL || 'https://sagesetfitness.com', ...devices['Desktop Chrome'], trace: 'retain-on-failure', screenshot: 'only-on-failure' },
  projects: [{ name: 'chromium-production', use: { ...devices['Desktop Chrome'] } }],
});
