import { test, expect } from '@playwright/test';

// test.beforeEach(async ({ page, context }) => {
// // Block any CSS requests for each test in this file
// await context.route(/\.css$/, route => route.abort());

// });

test('Login flow', async ({ page }) => {
    await page.goto('https://playwright.dev/');
 await page.click('text=Get started');
 await page.click('text=Search');
 await expect(page.locator('div[class*="DocSearch-Dropdown"]')).not.toBeVisible();
 await page.fill('input[placeholder="Search docs"]', 'test');
 await expect(page.locator('div[class*="DocSearch-Dropdown"]')).toBeVisible();
});

test('Testing some steps', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    await page.getByRole('link', {name: 'Get started'}).click();
    await page.getByRole('button', {name: 'Search'}).click();
    await expect(page.locator('div[class*="DocSearch-Dropdown"]')).not.toBeVisible();
    await page.fill('input[placeholder="Search docs"]', 'test');
    await expect(page.locator('div[class*="DocSearch-Dropdown"]')).toBeVisible();
})

test('Modify Request', async ({page}) => {
    await page.goto('https://playwright.dev/');
await page.route('**/*', async route => {
const headers = route.request().headers();
delete headers['X-Secret'];
await route.continue({ headers });
});

await page.route('**/*', route => route.continue({ method: 'POST' }));
});