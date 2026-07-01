import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
    readonly signupLoginLink: Locator;
    readonly productsLink: Locator;
    readonly cartLink: Locator;
    readonly contactUsLink: Locator;

    constructor(page: Page) {
        super(page);
        this.signupLoginLink = page.getByRole('link', { name: 'Signup / Login' });
        this.productsLink = page.getByRole('link', { name: 'Products' });
        this.cartLink = page.getByRole('link', { name: 'Cart' });
        this.contactUsLink = page.getByRole('link', { name: 'Contact us' });
    }

    // Handle potential checkout modal if it appears
    async handleModal(): Promise<void> {
        const modal = this.page.locator('#checkoutModal');
        if (await modal.isVisible()) {
            // Try common close selectors, ignore errors if not present
            await modal.locator('.close').click().catch(() => {});
            await modal.locator('[aria-label="close"]').click().catch(() => {});
            await modal.locator('.modal-close').click().catch(() => {});
        }
    }
}


// Add this method to your HomePage class in tests/Pages/HomePage.ts
async handleModal() {
    const modal = this.page.locator('#checkoutModal');
    if (await modal.isVisible()) {
        // Many modals have a close button with a specific class or icon
        await modal.locator('.close').click().catch(() => {});
    }
}