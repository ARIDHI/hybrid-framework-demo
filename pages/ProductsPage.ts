
import { $, expect } from '@wdio/globals';

class ProductsPage {

    private get pageTitle() {
        return $('.title');
    }

    private get cartBadge() {
        return $('.shopping_cart_badge');
    }

    private get cartLink() {
        return $('.shopping_cart_link');
    }

    async verifyProductsPage(): Promise<void> {
        await expect(this.pageTitle).toHaveText('Products');
    }

    async addProductToCart(productId: string): Promise<void> {
        await $(`#add-to-cart-${productId}`).click();
    }

    async getCartCount(): Promise<string> {
        return await this.cartBadge.getText();
    }

    async openCart(): Promise<void> {
        await this.cartLink.click();
    }
}

export default new ProductsPage();
