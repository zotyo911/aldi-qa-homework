import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get url(): string {
    return '/auth/login';
  }

  // Locators (use getters for lazy evaluation)
  get emailInput(): Locator {
    return this.page.locator('#email');
  }

  get passwordInput(): Locator {
    return this.page.locator('#password');
  }

  get submitButton(): Locator {
  return this.page.getByTestId('login-submit');
  }

  get errorMessage(): Locator {
    return this.page.getByTestId('login-error');
  }

  get forgotPasswordLink(): Locator {
    return this.page.getByTestId('forgot-password-link');
  }

  get emailError(): Locator {
    return this.page.getByTestId('email-error');
  }

  get passwordError(): Locator {
    return this.page.getByTestId('password-error');
  }

  // Actions
  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}