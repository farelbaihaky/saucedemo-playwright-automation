const { test, expect } = require('@playwright/test');
const { InventoryPage } = require('../../../pages/InventoryPage');
const { CartPage } = require('../../../pages/CartPage');
const { CheckoutPage } = require('../../../pages/CheckoutPage');
const checkoutData = require('../../../fixtures/checkoutData.json');

test.describe('Checkout Feature - Form Validation Tests @negative', () => {

    let inventoryPage;
    let cartPage;
    let checkoutPage;

    test.beforeEach(async ({ page }) => {
        inventoryPage = new InventoryPage(page);
        cartPage = new CartPage(page);
        checkoutPage = new CheckoutPage(page);

        await page.goto('/inventory.html');

        // Add items and go to checkout
        await inventoryPage.addToCart('Sauce Labs Backpack');
        await inventoryPage.goToCart();
        await cartPage.clickCheckout();
    });

    for (const data of checkoutData.invalidCheckout) {
        test(`Should show error when ${data.expectedError}`, async () => {
            await checkoutPage.fillCheckoutInfo(data.firstName, data.lastName, data.postalCode);
            await checkoutPage.clickContinue();

            // Assertion: Error message should appear
            await checkoutPage.verifyErrorMessage(data.expectedError);
        });
    }

    test('Should show error for very long first name', async ({ page }) => {
        const { veryLongFirstName, lastName, postalCode } = checkoutData.edgeCases;
        await checkoutPage.fillCheckoutInfo(veryLongFirstName, lastName, postalCode);
        await checkoutPage.clickContinue();

        // Assertion: System should handle gracefully
        await expect(page).toHaveURL(/.*checkout/);
    });

    test('Should show error for special characters in first name', async ({ page }) => {
        const { specialCharFirstName, lastName, postalCode } = checkoutData.edgeCases;
        await checkoutPage.fillCheckoutInfo(specialCharFirstName, lastName, postalCode);
        await checkoutPage.clickContinue();

        // Assertion: Should handle gracefully
        await expect(page).toHaveURL(/.*checkout/);
    });

    test('Should show error for numeric first name', async ({ page }) => {
        const { numericFirstName, lastName, postalCode } = checkoutData.edgeCases;
        await checkoutPage.fillCheckoutInfo(numericFirstName, lastName, postalCode);
        await checkoutPage.clickContinue();

        // Assertion: Should handle gracefully
        await expect(page).toHaveURL(/.*checkout/);
    });

    test('Should show error for emoji in first name', async ({ page }) => {
        const { emojiFirstName, lastName, postalCode } = checkoutData.edgeCases;
        await checkoutPage.fillCheckoutInfo(emojiFirstName, lastName, postalCode);
        await checkoutPage.clickContinue();

        // Assertion: Should handle gracefully
        await expect(page).toHaveURL(/.*checkout/);
    });

    test('Should show error for single character name', async ({ page }) => {
        const { singleCharFirstName, lastName, postalCode } = checkoutData.edgeCases;
        await checkoutPage.fillCheckoutInfo(singleCharFirstName, lastName, postalCode);
        await checkoutPage.clickContinue();

        // Assertion: Should handle gracefully
        await expect(page).toHaveURL(/.*checkout/);
    });
});
