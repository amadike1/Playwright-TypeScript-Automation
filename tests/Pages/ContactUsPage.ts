import { Page, Locator } from '@playwright/test';

export class ContactUsPage {
    readonly page: Page;
    readonly name: Locator;
    readonly email: Locator;
    readonly subject: Locator;
    readonly message: Locator;
    readonly submitBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.name = page.locator("input[data-qa='name']");
        this.email = page.locator("input[data-qa='email']");
        this.subject = page.locator("input[data-qa='subject']");
        this.message = page.locator("#message");
        this.submitBtn = page.locator("input[data-qa='submit-button']");
    }

    async submitContactForm(name: string, email: string, subject: string, message: string) {
        await this.name.fill(name);
        await this.email.fill(email);
        await this.subject.fill(subject);
        await this.message.fill(message);
        await this.submitBtn.click();
    }
}