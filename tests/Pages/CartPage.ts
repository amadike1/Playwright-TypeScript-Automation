import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
    readonly proceedToCheckoutBtn: Locator;
    readonly checkoutModal: Locator;
    readonly registerLoginLink: Locator;
    readonly cartInfoTable: Locator;

    constructor(page: Page) {
        super(page);
        this.proceedToCheckoutBtn = page.locator('a.check_out').filter({ hasText: 'Proceed To Checkout' });
        this.checkoutModal = page.locator('#checkoutModal');
        this.registerLoginLink = this.checkoutModal.getByRole('link', { name: 'Register / Login' });
        this.cartInfoTable = page.locator('#cart_info');
    }

    async expectCartPageVisible() {
        await expect(this.page).toHaveURL(/view_cart/);
        await expect(this.cartInfoTable).toBeVisible({ timeout: 15000 });
    }

    async clickProceedToCheckout() {
        await expect(this.proceedToCheckoutBtn).toBeVisible({ timeout: 15000 });
        await this.proceedToCheckoutBtn.click({ force: true });
    }
    
    async clickRegisterLoginFromCheckoutModal() {
        await expect(this.checkoutModal).toBeVisible({ timeout: 15000 });
        await this.registerLoginLink.click();
    }
}
