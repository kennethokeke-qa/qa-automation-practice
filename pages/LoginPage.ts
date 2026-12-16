import { Page, Locator, expect } from '@playwright/test';

// A "page object": one place that knows how the login page works.
// If the page changes, you fix it here once instead of in every test.
export class LoginPage {
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly error: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username = page.getByTestId('username');
    this.password = page.getByTestId('password');
    this.loginButton = page.getByTestId('login-button');
    this.error = page.getByTestId('error');
  }

  async open() {
    await this.page.goto('/');
  }

  async login(user: string, pass: string) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }

  async expectError(text: string) {
    await expect(this.error).toContainText(text);
  }
}

// Public demo accounts printed on saucedemo.com's own login page.
export const USERS = {
  standard: 'standard_user',
  locked: 'locked_out_user',
  password: 'secret_sauce',
};
