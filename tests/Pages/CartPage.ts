import { Page, Locator } from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly proceedToCheckoutBtn: Locator;
    readonly cartItems: Locator;

    constructor(page: Page) {
        this.page = page;
        this.proceedToCheckoutBtn = page.locator("a.check_out");
        this.cartItems = page.locator("tr[id^='product-']");
    }

    async clickProceedToCheckout() {
        await this.proceedToCheckoutBtn.click();
    }
}