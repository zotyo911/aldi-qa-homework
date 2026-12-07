import { expect, test } from '@playwright/test';
import { LoginPage } from '../../../pages/LoginPage';
import loginData from '../../../test-data/login.json';

test.describe('Login', () => {
  test('redirects to the account page with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(loginData.valid.email, loginData.valid.password);

    await expect(
    page.getByRole('heading', { name: 'My account' })).toBeVisible();
  });

  test('shows an error when logging in with an invalid password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(loginData.invalid.email, loginData.invalid.password);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Invalid email or password');
    await expect(page).toHaveURL(/\/auth\/login\/?$/);
  });
});
