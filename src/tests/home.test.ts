import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Home tests', () => {

  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.openMainPage();
  });

  test('User Verify the main logo', async () => {
    await homePage.checkLogoIsDisplayed();
  });

  test('User verify amount of main menu navbar options', async () => {
    await homePage.checkNavbarCount(8);
  });

  test('User verify each navbar options expand', async () => {
    await homePage.checkNavbarContainsContent();
  });
});