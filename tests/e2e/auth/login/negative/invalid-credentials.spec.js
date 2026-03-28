const { test } = require('@playwright/test');
const { LoginPage } = require('../../../../pages/LoginPage');
const loginData = require('../../../../fixtures/loginData.json');

test.describe('Login Feature - Invalid Credentials @negative', () => {

    let loginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.goto();
    });

    for (const user of loginData.invalidUsers) {
        test(`Should show error for user: ${user.username}`, async () => {
            await loginPage.submitLogin(user.username, user.password);
            await loginPage.verifyLoginError(user.expectedError);
        });
    }
});
