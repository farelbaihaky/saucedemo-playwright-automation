const { test, expect } = require('@playwright/test');
const { CartPage } = require('../../../pages/CartPage');

test.describe('Cart Feature - Negative Cases (Empty Cart) @negative', () => {

    let cartPage;

    test.beforeEach(async ({ page }) => {
        cartPage = new CartPage(page);
        await page.goto('/inventory.html');
    });

    test('Should display empty cart message when no items added', async ({ page }) => {
        await page.locator('.shopping_cart_link').click();

        // Assertion: Cart should be empty
        await cartPage.verifyCartEmpty();

        // Checkout button should still be visible but cart is empty
        await expect(page.locator('#checkout')).toBeVisible();
    });

    test('Should not display cart badge when cart is empty', async ({ page }) => {
        // Assertion: Badge should not exist
        await expect(page.locator('.shopping_cart_badge')).not.toBeVisible();
    });

    test('Should allow navigation to empty cart page', async ({ page }) => {
        // Navigate to cart via icon click (not direct URL)
        await page.locator('.shopping_cart_link').click();

        // Assertion: Should be on cart page even when empty
        await expect(page).toHaveURL(/.*cart\.html/);
        await cartPage.verifyCartEmpty();
    });
});
