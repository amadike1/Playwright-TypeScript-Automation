import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
    readonly page: Page;
    readonly commentTextArea: Locator;
    readonly placeOrderBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.commentTextArea = page.locator('textarea[name="message"]');
        this.placeOrderBtn = page.locator('text=Place Order');
    }

    async placeOrder(comment: string) {
        await this.commentTextArea.fill(comment);
        await this.placeOrderBtn.click({ force: true });
    }
}