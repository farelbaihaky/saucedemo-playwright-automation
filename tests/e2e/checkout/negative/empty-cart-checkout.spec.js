const { test, expect } = require('@playwright/test');
const { InventoryPage } = require('../../../pages/InventoryPage');
const { CartPage } = require('../../../pages/CartPage');

test.describe('Checkout Feature - Empty Cart Checkout @negative', () => {

    let inventoryPage;
    let cartPage;

    test.beforeEach(async ({ page }) => {
        inventoryPage = new InventoryPage(page);
        cartPage = new CartPage(page);
        await page.goto('/inventory.html');
    });

    test('Should allow navigation to cart with empty cart', async ({ page }) => {
        await inventoryPage.goToCart();

        // Assertion: Should be on cart page
        await expect(page).toHaveURL(/.*cart\.html/);
        await cartPage.verifyCartEmpty();
    });

    test('Should allow checkout button click even with empty cart', async ({ page }) => {
        await inventoryPage.goToCart();

        // Click checkout with empty cart
        await expect(page.locator('#checkout')).toBeVisible();
        await page.locator('#checkout').click();

        // Assertion: System allows proceeding (SauceDemo doesn't prevent this)
        await expect(page).toHaveURL(/.*checkout-step-one\.html/);
    });

    test('Should show no items in overview when checking out with empty cart', async ({ page }) => {
        await inventoryPage.goToCart();
        await cartPage.clickCheckout();

        // Fill form and proceed
        await page.locator('#first-name').fill('John');
        await page.locator('#last-name').fill('Doe');
        await page.locator('#postal-code').fill('12345');
        await page.locator('#continue').click();

        // Assertion: Should show overview with no items
        await expect(page).toHaveURL(/.*checkout-step-two\.html/);
        await expect(page.locator('.cart_item')).toHaveCount(0);
    });
});
