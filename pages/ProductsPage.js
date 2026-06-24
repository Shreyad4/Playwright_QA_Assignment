const { expect } = require('@playwright/test');

exports.ProductPage = class ProductPage {

    constructor(page) {
        this.page = page;
        this.sort_dropdown = page.locator('[data-test="product-sort-container"]');
        this.add_product1 = page.locator('[data-test="add-to-cart-sauce-labs-onesie"]');
        this.add_product2 = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.cartlink = page.locator('[data-test="shopping-cart-link"]');
    }

    async sortlowtohigh() {
        await this.sort_dropdown.selectOption('lohi')
    }

    async verifyFirstProductHasLowestPrice() {
        const prices = await this.page.locator('.inventory_item_price').allTextContents();

        const numericPrices = prices.map(price =>
            parseFloat(price.replace('$', ''))
        );

        expect(numericPrices[0]).toBe(Math.min(...numericPrices));
    }

    async addproduct() {
        await this.add_product1.click()
        await this.add_product2.click()
    }

    async check_cart_count() {
        await expect(this.cartBadge).toHaveText('2')
    }

    async gotocart() {
        await this.cartlink.click()
    }
}