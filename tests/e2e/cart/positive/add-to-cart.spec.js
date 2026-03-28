const { test } = require('@playwright/test');
const { InventoryPage } = require('../../../pages/InventoryPage');

test.describe('Cart Feature - Positive Cases (Add to Cart) @positive', () => {

    let inventoryPage;

    test.beforeEach(async ({ page }) => {
        inventoryPage = new InventoryPage(page);
        await page.goto('/inventory.html');
    });

    test('Should add multiple items to cart and verify badge', async () => {
        const item1 = 'Sauce Labs Backpack';
        const item2 = 'Sauce Labs Bike Light';

        await inventoryPage.addToCart(item1);
        await inventoryPage.verifyProductAdded(item1);

        await inventoryPage.addToCart(item2);
        await inventoryPage.verifyProductAdded(item2);

        // Assertion: Badge should show 2 items
        await inventoryPage.verifyCartBadge('2');
    });
});
