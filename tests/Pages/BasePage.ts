import { Page } from '@playwright/test';

export class BasePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    /**
     * Navigates to a path and automatically attempts to clear 
     * common overlay ads that block automation.
     */
    async navigate(path: string = '/') {
        // 'domcontentloaded' is often faster and less prone to timeout 
        // than 'networkidle' on websites with heavy ad scripts
        await this.page.goto(path, { waitUntil: 'domcontentloaded', timeout: 30000 });
        await this.handleAds();
    }

    /**
     * Attempts to press Escape to dismiss common modal/ad overlays.
     * This is a "blind spot" fix for interactions getting blocked.
     */
    async handleAds() {
        try {
            await this.page.keyboard.press('Escape', { delay: 500 });
        } catch (e) {
            // If no modal/ad is present, just continue
        }
    }

    async scrollToBottom() {
        await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    }

    /**
     * Added a helper for waiting for text, which is more robust than 
     * relying on element visibility alone for dynamic sites.
     */
    async waitForText(text: string) {
        await this.page.waitForSelector(`text=${text}`, { timeout: 10000 });
    }
}