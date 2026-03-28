const { expect } = require('@playwright/test');

class CartPage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.cartItems = page.locator('.cart_item');
        this.cartItemNames = page.locator('.inventory_item_name');
        this.checkoutBtn = page.locator('#checkout');
        this.continueShoppingBtn = page.locator('#continue-shopping');
        this.removeButtons = page.locator('button[id^="remove-"]');
    }

    async verifyItemInCart(productName) {
        await expect(this.cartItemNames).toContainText([productName]);
    }

    async removeFromCart(productName) {
        const item = this.cartItems.filter({
            has: this.page.locator('.inventory_item_name', { hasText: productName })
        });
        await item.locator('button').click();
    }

    async clickCheckout() {
        await this.checkoutBtn.click();
    }

    async verifyCartEmpty() {
        await expect(this.cartItems).toHaveCount(0);
    }

    async verifyCartItemCount(expectedCount) {
        if (expectedCount === 0) {
            await this.verifyCartEmpty();
        } else {
            await expect(this.cartItems).toHaveCount(expectedCount);
        }
    }
}

module.exports = { CartPage };
