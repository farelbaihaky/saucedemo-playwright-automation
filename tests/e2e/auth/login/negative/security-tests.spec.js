const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../../../pages/LoginPage');
const loginData = require('../../../../fixtures/loginData.json');

test.describe('Login Feature - Security Tests @negative @security', () => {

    let loginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.goto();
    });

    test('Should prevent SQL injection in login form', async ({ page }) => {
        const { username, password, expectedError } = loginData.securityTests.sqlInjection;
        await loginPage.submitLogin(username, password);
        await loginPage.verifyLoginError(expectedError);

        // Assertion: Should not bypass authentication
        await expect(page).not.toHaveURL(/.*inventory\.html/);
    });

    test('Should prevent XSS injection in login form', async ({ page }) => {
        const { username, password, expectedError } = loginData.securityTests.xssInjection;
        await loginPage.submitLogin(username, password);
        await loginPage.verifyLoginError(expectedError);

        // Assertion: Script should not execute
        const bodyText = await page.locator('body').textContent();
        expect(bodyText).not.toContain('XSS');
    });

    test('Should handle very long username gracefully', async () => {
        const { username, password, expectedError } = loginData.securityTests.veryLongUsername;
        await loginPage.submitLogin(username, password);
        await loginPage.verifyLoginError(expectedError);
    });

    test('Should handle special characters in credentials', async () => {
        const { username, password, expectedError } = loginData.securityTests.specialCharacters;
        await loginPage.submitLogin(username, password);
        await loginPage.verifyLoginError(expectedError);
    });

    test('Should handle numeric-only username', async () => {
        const { username, password, expectedError } = loginData.edgeCases.numericUsername;
        await loginPage.submitLogin(username, password);
        await loginPage.verifyLoginError(expectedError);
    });

    test('Should handle emoji in credentials', async () => {
        const { username, password, expectedError } = loginData.edgeCases.emojiUsername;
        await loginPage.submitLogin(username, password);
        await loginPage.verifyLoginError(expectedError);
    });
});
