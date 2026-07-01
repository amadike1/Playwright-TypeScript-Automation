import { expect, Locator, Page } from '@playwright/test';

export class CheckoutPage {
    readonly page: Page;
    readonly addressDetailsTitle: Locator;
    readonly reviewOrderTitle: Locator;
    readonly commentTextArea: Locator;
    readonly placeOrderBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.addressDetailsTitle = page.getByText('Address Details');
        this.reviewOrderTitle = page.getByText('Review Your Order');
        this.commentTextArea = page.locator('textarea[name="message"]');
        this.placeOrderBtn = page.getByRole('link', { name: 'Place Order' });
    }

    async expectCheckoutVisible() {
        await expect(this.addressDetailsTitle).toBeVisible({ timeout: 15000 });
        await expect(this.reviewOrderTitle).toBeVisible();
    }

    async placeOrder(comment: string) {
        await this.expectCheckoutVisible();
        await this.commentTextArea.fill(comment);
        await this.placeOrderBtn.click();
    }
}
