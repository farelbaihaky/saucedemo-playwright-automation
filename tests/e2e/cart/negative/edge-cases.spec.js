const { test, expect } = require('@playwright/test');
const { InventoryPage } = require('../../../pages/InventoryPage');

test.describe('Cart Feature - Negative Cases (Edge Cases) @negative', () => {

    let inventoryPage;

    test.beforeEach(async ({ page }) => {
        inventoryPage = new InventoryPage(page);
        await page.goto('/inventory.html');
    });

    test('Should handle adding all products to cart (maximum capacity)', async () => {
        // Add all 6 products
        const products = [
            'Sauce Labs Backpack',
            'Sauce Labs Bike Light',
            'Sauce Labs Bolt T-Shirt',
            'Sauce Labs Fleece Jacket',
            'Sauce Labs Onesie',
            'Test.allTheThings() T-Shirt (Red)'
        ];

        for (const product of products) {
            await inventoryPage.addToCart(product);
        }

        // Assertion: Badge should show 6 items
        await inventoryPage.verifyCartBadge('6');

        // All add buttons should be changed to remove
        for (const product of products) {
            await inventoryPage.verifyProductAdded(product);
        }
    });

    test('Should update badge correctly after rapid add/remove', async ({ page }) => {
        const item = 'Sauce Labs Backpack';

        // Rapid add/remove
        await inventoryPage.addToCart(item);
        await inventoryPage.verifyProductAdded(item);
        await inventoryPage.verifyCartBadge('1');

        await inventoryPage.removeFromCart(item);

        // Assertion: Badge should disappear
        await expect(page.locator('.shopping_cart_badge')).not.toBeVisible();

        // Add again
        await inventoryPage.addToCart(item);

        // Assertion: Badge should show 1 again
        await inventoryPage.verifyCartBadge('1');
    });

    test('Should maintain cart state when navigating between pages', async ({ page }) => {
        const item1 = 'Sauce Labs Backpack';
        const item2 = 'Sauce Labs Bike Light';

        await inventoryPage.addToCart(item1);
        await inventoryPage.addToCart(item2);
        await inventoryPage.verifyCartBadge('2');

        // Navigate to product details
        await page.locator('.inventory_item_name').first().click();

        // Assertion: Badge should persist
        await inventoryPage.verifyCartBadge('2');

        // Navigate back
        await page.locator('#back-to-products').click();

        // Assertion: Badge should still show 2
        await inventoryPage.verifyCartBadge('2');
    });
});
