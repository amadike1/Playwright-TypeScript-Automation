import { Page } from '@playwright/test';

export class BasePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigate(path: string = '/') {
        await this.page.goto(path, { waitUntil: 'domcontentloaded', timeout: 30000 });
        await this.handleAds();
    }

    async handleAds() {
        try {
            await this.page.keyboard.press('Escape', { delay: 500 });
        } catch (e) {
        }
    }

    async scrollToBottom() {
        await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    }

    async waitForText(text: string) {
        await this.page.waitForSelector(`text=${text}`, { timeout: 10000 });
    }
}