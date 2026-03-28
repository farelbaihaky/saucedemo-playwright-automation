const { test, expect } = require('@playwright/test');
const { InventoryPage } = require('../../../../pages/InventoryPage');

test.describe('Logout Feature - Positive Cases @positive', () => {

    let inventoryPage;

    test.beforeEach(async ({ page }) => {
        inventoryPage = new InventoryPage(page);
        await page.goto('/inventory.html');
    });

    test('Should logout successfully from inventory page', async ({ page }) => {
        await inventoryPage.logout();

        // Assertions
        await expect(page).toHaveURL('https://www.saucedemo.com/');
        await expect(page.locator('#login-button')).toBeVisible();
    });
});
