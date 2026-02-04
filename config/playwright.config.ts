import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
 testDir: '../src/tests',
 testMatch: '*.test.ts',
 retries: 2,
 timeout: 5000,
 globalTimeout: 30000,
  //  reporter: [
  //   ['list'],
  //   ['json']
  // ],
 reporter: [['html', { outputFolder: 'playwright-report' }]],
//  reporter: 'dot',
//  reporter: 'blob',
// reporter: [['json', { outputFile: 'results.json' }]],
// reporter: [['junit', { outputFile: 'results.xml' }]],
 use: {
   headless: true,
   baseURL: 'https://automationteststore.com',
   viewport: { width: 1280, height: 720 },
   screenshot: 'only-on-failure',
 },
 projects: [
   { name: 'Desktop Chromium', use: { browserName: 'chromium' } },
   { name: 'Mobile Safari', use: { ...devices['iPhone 12'] } },
 ],
});