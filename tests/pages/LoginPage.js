const { expect } = require('@playwright/test');

class LoginPage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.usernameInput = page.locator('#user-name');
        this.passwordInput = page.locator('#password');
        this.loginBtn = page.locator('#login-button');
        this.errorMessage = page.locator('[data-test="error"]');
        this.inventoryList = page.locator('.inventory_list');
    }

    async goto() {
        await this.page.goto('/');
    }

    async submitLogin(username, password) {
        if (username) {
            await this.usernameInput.clear();
            await this.usernameInput.fill(username);
        } else {
            await this.usernameInput.clear();
        }

        if (password) {
            await this.passwordInput.clear();
            await this.passwordInput.fill(password);
        } else {
            await this.passwordInput.clear();
        }

        await this.loginBtn.click();
    }

    async verifyLoginSuccess() {
        await expect(this.page).toHaveURL(/.*inventory\.html/);
        await expect(this.inventoryList).toBeVisible();
    }

    async verifyLoginError(expectedMessage) {
        await expect(this.errorMessage).toBeVisible();
        await expect(this.errorMessage).toContainText(expectedMessage);
    }
}

module.exports = { LoginPage };
