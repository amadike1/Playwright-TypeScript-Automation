import { Page, Locator } from '@playwright/test';

export class RegisterPage {
    readonly page: Page;
    readonly signupName: Locator;
    readonly signupEmail: Locator;
    readonly signupButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.signupName = page.locator('[data-qa="signup-name"]');
        this.signupEmail = page.locator('[data-qa="signup-email"]');
        this.signupButton = page.locator('[data-qa="signup-button"]');
    }

    async register(name: string, email: string) {
        await this.signupName.fill(name);
        await this.signupEmail.fill(email);
        await this.signupButton.click();
    }
}