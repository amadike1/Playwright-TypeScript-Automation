import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class UserProfilePage extends BasePage {
    readonly loggedInAs: Locator;
    readonly deleteAccountLink: Locator;
    readonly editProfileLink: Locator;
    readonly orderHistoryLink: Locator;
    readonly contactUsLink: Locator;

    constructor(page: Page) {
        super(page);
        this.loggedInAs = page.getByText('Logged in as');
        this.deleteAccountLink = page.getByRole('link', { name: 'Delete Account' });
        this.editProfileLink = page.getByRole('link', { name: /account/i });
        this.orderHistoryLink = page.getByRole('link', { name: /order/i });
        this.contactUsLink = page.getByRole('link', { name: 'Contact us' });
    }

    async expectLoggedInAs(username: string) {
        await expect(this.loggedInAs).toContainText(username);
    }

    async clickDeleteAccount() {
        await this.deleteAccountLink.click();
    }

    async expectAccountDeleted() {
        await expect(this.page.locator('text=ACCOUNT DELETED!')).toBeVisible();
    }
}
