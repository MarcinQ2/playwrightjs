import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Incorrect Login user', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.openLoginPage();
  await loginPage.loginAs("tester1", "pass1");
  await loginPage.checkErrorLogin();
});