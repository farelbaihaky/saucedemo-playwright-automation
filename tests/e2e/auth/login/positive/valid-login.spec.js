const { test } = require('@playwright/test');
const { LoginPage } = require('../../../../pages/LoginPage');
const loginData = require('../../../../fixtures/loginData.json');

test.describe('Login Feature - Positive Cases @positive', () => {

    let loginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.goto();
    });

    test('Should login successfully with valid credentials', async () => {
        const { username, password } = loginData.validUser;

        await loginPage.submitLogin(username, password);
        await loginPage.verifyLoginSuccess();
    });
});
