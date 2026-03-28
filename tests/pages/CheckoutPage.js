const { expect } = require('@playwright/test');

class CheckoutPage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.firstNameInput = page.locator('#first-name');
        this.lastNameInput = page.locator('#last-name');
        this.postalCodeInput = page.locator('#postal-code');
        this.continueBtn = page.locator('#continue');
        this.cancelBtn = page.locator('#cancel');
        this.errorMessage = page.locator('[data-test="error"]');
        this.finishBtn = page.locator('#finish');
        this.completeHeader = page.locator('.complete-header');
        this.completeText = page.locator('.complete-text');
        this.summaryTotal = page.locator('.summary_total_label');
        this.summarySubtotal = page.locator('.summary_subtotal_label');
        this.itemNames = page.locator('.inventory_item_name');
    }

    async fillCheckoutInfo(firstName, lastName, postalCode) {
        if (firstName) {
            await this.firstNameInput.clear();
            await this.firstNameInput.fill(firstName);
        }
        if (lastName) {
            await this.lastNameInput.clear();
            await this.lastNameInput.fill(lastName);
        }
        if (postalCode) {
            await this.postalCodeInput.clear();
            await this.postalCodeInput.fill(postalCode);
        }
    }

    async clickContinue() {
        await this.continueBtn.click();
    }

    async verifyCheckoutOverview() {
        await expect(this.page).toHaveURL(/.*checkout-step-two\.html/);
        await expect(this.summaryTotal).toBeVisible();
    }

    async verifyItemInOverview(productName) {
        await expect(this.itemNames).toContainText([productName]);
    }

    async finishCheckout() {
        await this.finishBtn.click();
    }

    async verifyOrderComplete() {
        await expect(this.page).toHaveURL(/.*checkout-complete\.html/);
        await expect(this.completeHeader).toBeVisible();
        await expect(this.completeHeader).toContainText('Thank you for your order!');
    }

    async verifyErrorMessage(expectedMessage) {
        await expect(this.errorMessage).toBeVisible();
        await expect(this.errorMessage).toContainText(expectedMessage);
    }
}

module.exports = { CheckoutPage };
