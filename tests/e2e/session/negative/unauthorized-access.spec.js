const { test, expect } = require('@playwright/test');

test.describe('Session Management - Unauthorized Access Tests @negative @security', () => {

    // Override: test ini harus berjalan TANPA session login
    test.use({ storageState: { cookies: [], origins: [] } });

    test('Should redirect to login when accessing protected pages without authentication', async ({ page }) => {
        const protectedPages = [
            '/inventory.html',
            '/cart.html',
            '/checkout-step-one.html',
            '/checkout-step-two.html',
            '/checkout-complete.html'
        ];

        for (const pagePath of protectedPages) {
            await page.goto(pagePath);

            // Assertion: Should redirect to login page
            await expect(page).toHaveURL('https://www.saucedemo.com/');
            await expect(page.locator('#login-button')).toBeVisible();
        }
    });

    test('Should not allow direct URL manipulation to skip checkout steps', async ({ page }) => {
        // Try to access checkout complete page directly
        await page.goto('/checkout-complete.html');

        // Assertion: Should redirect to login
        await expect(page).toHaveURL('https://www.saucedemo.com/');
    });
});
