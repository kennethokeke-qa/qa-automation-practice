import { test, expect } from '@playwright/test';
import { LoginPage, USERS } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Login', () => {
  test('a normal user can log in and see the products', { tag: '@smoke' }, async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login(USERS.standard, USERS.password);
    await new InventoryPage(page).expectLoaded();
  });

  test('a locked-out user sees a clear error', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login(USERS.locked, USERS.password);
    await login.expectError('Sorry, this user has been locked out.');
  });

  test('a wrong password is rejected', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login(USERS.standard, 'wrong-password');
    await login.expectError('Username and password do not match');
    await expect(page).not.toHaveURL(/inventory/);
  });
});
