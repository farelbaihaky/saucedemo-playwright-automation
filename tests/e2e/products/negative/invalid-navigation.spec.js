const { test, expect } = require('@playwright/test');

test.describe('Products Feature - Negative Cases (Invalid Navigation) @negative', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/inventory.html');
    });

    test('Should handle navigation to product details and back', async ({ page }) => {
        // Click on first product
        await page.locator('.inventory_item_name').first().click();

        // Assertion: Should be on product details page
        await expect(page).toHaveURL(/.*inventory-item\.html/);

        // Navigate back
        await page.locator('#back-to-products').click();

        // Assertion: Should be back on inventory page
        await expect(page).toHaveURL(/.*inventory\.html/);
    });

    test('Should display all 6 products on inventory page', async ({ page }) => {
        // Assertion: Should have exactly 6 products
        await expect(page.locator('.inventory_item')).toHaveCount(6);
    });

    test('Should display product images correctly', async ({ page }) => {
        // Assertion: All product images should be visible
        await expect(page.locator('.inventory_item_img img')).toHaveCount(6);

        const images = page.locator('.inventory_item_img img');
        const count = await images.count();
        for (let i = 0; i < count; i++) {
            await expect(images.nth(i)).toBeVisible();
        }
    });

    test('Should display product prices for all items', async ({ page }) => {
        // Assertion: All products should have prices
        await expect(page.locator('.inventory_item_price')).toHaveCount(6);

        const prices = page.locator('.inventory_item_price');
        const count = await prices.count();
        for (let i = 0; i < count; i++) {
            await expect(prices.nth(i)).toContainText('$');
        }
    });
});
