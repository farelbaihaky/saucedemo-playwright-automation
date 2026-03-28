const { test } = require('@playwright/test');
const { InventoryPage } = require('../../../pages/InventoryPage');
const { CartPage } = require('../../../pages/CartPage');

test.describe('Cart Feature - Positive Cases (Remove from Cart) @positive', () => {

    let inventoryPage;
    let cartPage;

    test.beforeEach(async ({ page }) => {
        inventoryPage = new InventoryPage(page);
        cartPage = new CartPage(page);
        await page.goto('/inventory.html');
    });

    test('Should remove item from inventory page and update badge', async () => {
        const item1 = 'Sauce Labs Backpack';
        const item2 = 'Sauce Labs Bike Light';

        // Add items
        await inventoryPage.addToCart(item1);
        await inventoryPage.verifyProductAdded(item1);
        await inventoryPage.addToCart(item2);
        await inventoryPage.verifyProductAdded(item2);

        // Verify badge shows 2 items
        await inventoryPage.verifyCartBadge('2');

        // Remove one item from inventory page
        await inventoryPage.removeFromCart(item1);

        // Assertion: Badge should now show 1
        await inventoryPage.verifyCartBadge('1');
    });

    test('Should remove item from cart page and verify cart updates', async () => {
        const item1 = 'Sauce Labs Backpack';
        const item2 = 'Sauce Labs Bike Light';
        const item3 = 'Sauce Labs Bolt T-Shirt';

        // Add multiple items
        await inventoryPage.addToCart(item1);
        await inventoryPage.addToCart(item2);
        await inventoryPage.addToCart(item3);
        await inventoryPage.verifyCartBadge('3');

        // Go to cart
        await inventoryPage.goToCart();

        // Verify all items are in cart
        await cartPage.verifyItemInCart(item1);
        await cartPage.verifyItemInCart(item2);
        await cartPage.verifyItemInCart(item3);

        // Remove one item from cart page
        await cartPage.removeFromCart(item2);

        // Assertions: Cart should have 2 items now
        await cartPage.verifyCartItemCount(2);
        await cartPage.verifyItemInCart(item1);
        await cartPage.verifyItemInCart(item3);
    });

    test('Should remove all items and verify cart is empty', async () => {
        const item = 'Sauce Labs Backpack';

        // Add item
        await inventoryPage.addToCart(item);
        await inventoryPage.verifyCartBadge('1');

        // Go to cart
        await inventoryPage.goToCart();
        await cartPage.verifyItemInCart(item);

        // Remove the item
        await cartPage.removeFromCart(item);

        // Assertion: Cart should be empty
        await cartPage.verifyCartEmpty();
    });
});
