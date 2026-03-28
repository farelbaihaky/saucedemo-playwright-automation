const { expect } = require('@playwright/test');

class InventoryPage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.burgerMenuBtn = page.locator('#react-burger-menu-btn');
        this.logoutLink = page.locator('#logout_sidebar_link');
        this.shoppingCartBadge = page.locator('.shopping_cart_badge');
        this.inventoryItems = page.locator('.inventory_item');
        this.cartLink = page.locator('.shopping_cart_link');
        this.sortDropdown = page.locator('.product_sort_container');
        this.productNames = page.locator('.inventory_item_name');
    }

    async addToCart(productName) {
        const item = this.inventoryItems.filter({ hasText: productName });
        await item.getByRole('button', { name: 'Add to cart' }).click();
    }

    async removeFromCart(productName) {
        const item = this.inventoryItems.filter({ hasText: productName });
        await item.getByRole('button', { name: 'Remove' }).click();
    }

    async logout() {
        await this.burgerMenuBtn.click();
        await expect(this.logoutLink).toBeVisible();
        await this.logoutLink.click();
    }

    async verifyCartBadge(expectedCount) {
        await expect(this.shoppingCartBadge).toBeVisible();
        await expect(this.shoppingCartBadge).toContainText(expectedCount);
    }

    async verifyProductAdded(productName) {
        const item = this.inventoryItems.filter({ hasText: productName });
        await expect(item.getByRole('button', { name: 'Remove' })).toBeVisible();
    }

    async goToCart() {
        await this.cartLink.click();
    }

    async sortProducts(option) {
        await this.sortDropdown.selectOption(option);
    }

    async getProductNames() {
        const names = await this.productNames.allTextContents();
        return names;
    }

    async verifyFirstProductName(expectedName) {
        await expect(this.productNames.first()).toContainText(expectedName);
    }
}

module.exports = { InventoryPage };
