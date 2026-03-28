const { test, expect } = require('@playwright/test');
const { InventoryPage } = require('../../../pages/InventoryPage');
const { CartPage } = require('../../../pages/CartPage');
const { CheckoutPage } = require('../../../pages/CheckoutPage');
const checkoutData = require('../../../fixtures/checkoutData.json');

test.describe('Checkout Feature - Positive Cases @positive', () => {

    let inventoryPage;
    let cartPage;
    let checkoutPage;

    test.beforeEach(async ({ page }) => {
        inventoryPage = new InventoryPage(page);
        cartPage = new CartPage(page);
        checkoutPage = new CheckoutPage(page);

        await page.goto('/inventory.html');

        // Add items to cart
        await inventoryPage.addToCart('Sauce Labs Backpack');
        await inventoryPage.addToCart('Sauce Labs Bike Light');
        await inventoryPage.goToCart();
    });

    test('Should complete checkout with valid information', async ({ page }) => {
        const { firstName, lastName, postalCode } = checkoutData.validCheckout;

        // Verify items in cart
        await cartPage.verifyItemInCart('Sauce Labs Backpack');
        await cartPage.verifyItemInCart('Sauce Labs Bike Light');

        // Proceed to checkout
        await cartPage.clickCheckout();

        // Fill checkout information
        await expect(page).toHaveURL(/.*checkout-step-one\.html/);
        await checkoutPage.fillCheckoutInfo(firstName, lastName, postalCode);
        await checkoutPage.clickContinue();

        // Verify checkout overview
        await checkoutPage.verifyCheckoutOverview();
        await checkoutPage.verifyItemInOverview('Sauce Labs Backpack');
        await checkoutPage.verifyItemInOverview('Sauce Labs Bike Light');

        // Complete checkout
        await checkoutPage.finishCheckout();
        await checkoutPage.verifyOrderComplete();
    });
});
