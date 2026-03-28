const { test, expect } = require('@playwright/test');
const { InventoryPage } = require('../../../pages/InventoryPage');

test.describe('Products Feature - Positive Cases (Sorting) @positive', () => {

    let inventoryPage;

    test.beforeEach(async ({ page }) => {
        inventoryPage = new InventoryPage(page);
        await page.goto('/inventory.html');
    });

    test('Should sort products A to Z (Name)', async () => {
        await inventoryPage.sortProducts('az');

        // Assertion: First product should be "Sauce Labs Backpack"
        await inventoryPage.verifyFirstProductName('Sauce Labs Backpack');
    });

    test('Should sort products Z to A (Name)', async () => {
        await inventoryPage.sortProducts('za');

        // Assertion: First product should start with "Test.allTheThings()"
        await inventoryPage.verifyFirstProductName('Test.allTheThings()');
    });

    test('Should sort products by price low to high', async () => {
        await inventoryPage.sortProducts('lohi');

        // Assertion: First product should be "Sauce Labs Onesie" (cheapest)
        await inventoryPage.verifyFirstProductName('Sauce Labs Onesie');
    });

    test('Should sort products by price high to low', async () => {
        await inventoryPage.sortProducts('hilo');

        // Assertion: First product should be "Sauce Labs Fleece Jacket" (most expensive)
        await inventoryPage.verifyFirstProductName('Sauce Labs Fleece Jacket');
    });

    test('Should verify product order changes after sorting', async () => {
        // Get initial product names
        const initialNames = await inventoryPage.getProductNames();

        // Sort Z to A
        await inventoryPage.sortProducts('za');

        // Get new product names
        const sortedNames = await inventoryPage.getProductNames();

        // Assertion: Order should be different
        expect(sortedNames).not.toEqual(initialNames);

        // Assertion: First should be last and vice versa
        expect(sortedNames[0]).toEqual(initialNames[initialNames.length - 1]);
    });
});
