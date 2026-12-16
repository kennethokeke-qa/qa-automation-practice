import { test, expect } from '@playwright/test';
import { LoginPage, USERS } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

// Runs before each test in this file: log in first.
test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.login(USERS.standard, USERS.password);
});

test('adding two products shows 2 on the cart badge', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.addToCart('sauce-labs-backpack');
  await inventory.addToCart('sauce-labs-bike-light');
  await expect(inventory.cartBadge).toHaveText('2');
});

test('sorting by price low to high really sorts the prices', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.sortMenu.selectOption('lohi');
  const prices = await inventory.priceList();
  const sorted = [...prices].sort((a, b) => a - b);
  expect(prices).toEqual(sorted);
});

test('a full checkout ends with a thank-you message', { tag: '@smoke' }, async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.addToCart('sauce-labs-backpack');
  await inventory.openCart();
  await page.getByTestId('checkout').click();
  await page.getByTestId('firstName').fill('Test');
  await page.getByTestId('lastName').fill('Buyer');
  await page.getByTestId('postalCode').fill('100001');
  await page.getByTestId('continue').click();
  await page.getByTestId('finish').click();
  await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
});
