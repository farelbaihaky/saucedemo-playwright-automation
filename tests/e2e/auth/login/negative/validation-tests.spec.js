const { test } = require('@playwright/test');
const { LoginPage } = require('../../../../pages/LoginPage');
const loginData = require('../../../../fixtures/loginData.json');

test.describe('Login Feature - Validation Tests @negative', () => {

    let loginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.goto();
    });

    test('Should show error when username is empty', async () => {
        const { username, password, expectedError } = loginData.validationTests.emptyUsername;
        await loginPage.submitLogin(username, password);
        await loginPage.verifyLoginError(expectedError);
    });

    test('Should show error when password is empty', async () => {
        const { username, password, expectedError } = loginData.validationTests.emptyPassword;
        await loginPage.submitLogin(username, password);
        await loginPage.verifyLoginError(expectedError);
    });

    test('Should show error when both fields are empty', async () => {
        const { username, password, expectedError } = loginData.validationTests.bothEmpty;
        await loginPage.submitLogin(username, password);
        await loginPage.verifyLoginError(expectedError);
    });

    test('Should trim spaces and fail with invalid credentials', async () => {
        const { username, password, expectedError } = loginData.validationTests.usernameWithSpaces;
        await loginPage.submitLogin(username, password);
        await loginPage.verifyLoginError(expectedError);
    });
});
