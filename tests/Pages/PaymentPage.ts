import { Page, Locator } from '@playwright/test';

export class PaymentPage {
    readonly page: Page;
    readonly nameOnCard: Locator;
    readonly cardNumber: Locator;
    readonly cvc: Locator;
    readonly expiryMonth: Locator;
    readonly expiryYear: Locator;
    readonly payButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.nameOnCard = page.locator("input[data-qa='name-on-card']");
        this.cardNumber = page.locator("input[data-qa='card-number']");
        this.cvc = page.locator("input[data-qa='cvc']");
        this.expiryMonth = page.locator("input[data-qa='expiry-month']");
        this.expiryYear = page.locator("input[data-qa='expiry-year']");
        this.payButton = page.locator("#submit");
    }

    async fillPaymentDetails(name: string, number: string, cvc: string, month: string, year: string) {
        await this.nameOnCard.fill(name);
        await this.cardNumber.fill(number);
        await this.cvc.fill(cvc);
        await this.expiryMonth.fill(month);
        await this.expiryYear.fill(year);
        await this.payButton.click();
    }
}