import { expect, test } from '@playwright/test';
import { LoginPage } from '../../../pages/LoginPage';
import loginData from '../../../test-data/login.json';

test.describe('Login', () => {
  test('TC01 - redirects to the account page with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(loginData.valid.email, loginData.valid.password);

    await expect(page).toHaveURL(/\/account\/?$/);
    await expect(page.getByRole('heading', { name: 'My account' })).toBeVisible();
    await expect(loginPage.accountMenu).toHaveText(loginData.valid.fullName);
  });

  test('TC02 - shows an error when logging in with an invalid password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(loginData.valid.email, loginData.invalid.password);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Invalid email or password');
    await expect(page).toHaveURL(/\/auth\/login\/?$/);
  });

  test('TC03 - shows an error when logging in with a malformed email', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(loginData.malformed.email, loginData.valid.password);

    await expect(loginPage.emailError).toBeVisible();
    await expect(loginPage.emailError).toHaveText('Email format is invalid');
    await expect(page).toHaveURL(/\/auth\/login\/?$/);
  });

  test('TC04 - shows an error when logging in with missing email and password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('', '');

    await expect(loginPage.emailError).toBeVisible();
    await expect(loginPage.emailError).toHaveText('Email is required');
    await expect(loginPage.passwordError).toBeVisible();
    await expect(loginPage.passwordError).toHaveText('Password is required');
    await expect(page).toHaveURL(/\/auth\/login\/?$/);
  });

  test('TC05 - shows an error when logging in with a valid email and an empty password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(loginData.valid.email, '');
    
    await expect(loginPage.passwordError).toBeVisible();
    await expect(loginPage.passwordError).toHaveText('Password is required');
    await expect(page).toHaveURL(/\/auth\/login\/?$/);
  });

  test('TC06 - shows an error when logging in with missing email and valid password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('', loginData.valid.password);

    await expect(loginPage.emailError).toBeVisible();
    await expect(loginPage.emailError).toHaveText('Email is required');
    await expect(page).toHaveURL(/\/auth\/login\/?$/);
  });

  test('TC07 - shows an error when logging in with invalid email and valid password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(loginData.invalid.email, loginData.valid.password);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Invalid email or password');
    await expect(page).toHaveURL(/\/auth\/login\/?$/);
  });

  test('TC08 - shows an error when logging in with invalid email and invalid password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(loginData.invalid.email, loginData.invalid.password);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Invalid email or password');
    await expect(page).toHaveURL(/\/auth\/login\/?$/);
  });
});
