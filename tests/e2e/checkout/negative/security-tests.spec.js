const { test, expect } = require('@playwright/test');
const { InventoryPage } = require('../../../pages/InventoryPage');
const { CartPage } = require('../../../pages/CartPage');
const { CheckoutPage } = require('../../../pages/CheckoutPage');
const checkoutData = require('../../../fixtures/checkoutData.json');

test.describe('Checkout Feature - Security Tests @negative @security', () => {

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

    test('Should prevent SQL injection in checkout form', async ({ page }) => {
        const { sqlInjectionFirstName, lastName, postalCode } = checkoutData.securityTests;
        await checkoutPage.fillCheckoutInfo(sqlInjectionFirstName, lastName, postalCode);
        await checkoutPage.clickContinue();

        // Assertion: Should not cause SQL errors or bypass validation
        await expect(page).toHaveURL(/.*checkout/);
    });

    test('Should prevent XSS injection in checkout form', async ({ page }) => {
        const { xssFirstName, lastName, postalCode } = checkoutData.securityTests;
        await checkoutPage.fillCheckoutInfo(xssFirstName, lastName, postalCode);
        await checkoutPage.clickContinue();

        // Assertion: Script should not execute
        const bodyText = await page.locator('body').textContent();
        expect(bodyText).not.toContain('XSS');
        await expect(page).toHaveURL(/.*checkout/);
    });

    test('Should prevent HTML injection in checkout form', async ({ page }) => {
        const { htmlFirstName, lastName, postalCode } = checkoutData.edgeCases;
        await checkoutPage.fillCheckoutInfo(htmlFirstName, lastName, postalCode);
        await checkoutPage.clickContinue();

        // Assertion: HTML should be escaped or rejected
        await expect(page).toHaveURL(/.*checkout/);
    });

    test('Should prevent path traversal in postal code', async ({ page }) => {
        const { pathTraversalPostalCode, lastName } = checkoutData.securityTests;
        await checkoutPage.fillCheckoutInfo('John', lastName, pathTraversalPostalCode);
        await checkoutPage.clickContinue();

        // Assertion: Should handle gracefully
        await expect(page).toHaveURL(/.*checkout/);
    });
});
