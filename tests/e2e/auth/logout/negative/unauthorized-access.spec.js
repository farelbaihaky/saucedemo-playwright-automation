const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../../../pages/LoginPage');
const loginData = require('../../../../fixtures/loginData.json');

test.describe('Logout Feature - Unauthorized Access Tests @negative', () => {

    // Override: test ini harus berjalan TANPA session login
    test.use({ storageState: { cookies: [], origins: [] } });

    test('Should redirect to login when accessing inventory without authentication', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await page.goto('/inventory.html');

        // Assertion: Should redirect to login page
        await expect(page).toHaveURL('https://www.saucedemo.com/');
        await expect(loginPage.loginBtn).toBeVisible();
    });

    test('Should redirect to login when accessing cart without authentication', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await page.goto('/cart.html');

        // Assertion: Should redirect to login page
        await expect(page).toHaveURL('https://www.saucedemo.com/');
        await expect(loginPage.loginBtn).toBeVisible();
    });

    test('Should redirect to login when accessing checkout without authentication', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await page.goto('/checkout-step-one.html');

        // Assertion: Should redirect to login page
        await expect(page).toHaveURL('https://www.saucedemo.com/');
        await expect(loginPage.loginBtn).toBeVisible();
    });

    test('Should not allow back button navigation after logout', async ({ page }) => {
        const loginPage = new LoginPage(page);

        // Login first
        await loginPage.goto();
        const { username, password } = loginData.validUser;
        await loginPage.submitLogin(username, password);
        await loginPage.verifyLoginSuccess();

        // Logout
        await page.locator('#react-burger-menu-btn').click();
        await page.locator('#logout_sidebar_link').click();

        // Try to go back
        await page.goBack();

        // Assertion: Should be redirected back to login
        await expect(page).toHaveURL('https://www.saucedemo.com/');
    });
});
