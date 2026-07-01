import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CommonPage extends BasePage {
    readonly subscriptionEmail: Locator;
    readonly subscribeBtn: Locator;
    readonly successMessage: Locator;
    readonly scrollUpBtn: Locator;

    constructor(page: Page) {
        super(page);
        this.subscriptionEmail = page.locator("#susbscribe_email");
        this.subscribeBtn = page.locator("#subscribe");
        this.successMessage = page.locator(".alert-success");
        this.scrollUpBtn = page.locator("#scrollUp");
    }
}