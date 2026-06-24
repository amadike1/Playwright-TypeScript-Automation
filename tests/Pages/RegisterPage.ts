import { Page, Locator } from '@playwright/test';

export class RegisterPage {
    readonly page: Page;
    readonly nameInput: Locator;
    readonly emailInput: Locator;
    readonly signupBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.nameInput = page.locator("input[data-qa='signup-name']");
        this.emailInput = page.locator("input[data-qa='signup-email']");
        this.signupBtn = page.locator("button[data-qa='signup-button']");
    }

    async register(name: string, email: string) {
        await this.nameInput.fill(name);
        await this.emailInput.fill(email);
        await this.signupBtn.click();
    }
}