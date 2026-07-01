import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export type AccountDetails = {
    password: string;
    day: string;
    month: string;
    year: string;
    firstName: string;
    lastName: string;
    company: string;
    address1: string;
    address2: string;
    country: string;
    state: string;
    city: string;
    zipcode: string;
    mobile: string;
};

export class AccountInformationPage extends BasePage {
    readonly accountInfoTitle: Locator;
    readonly mrRadio: Locator;
    readonly passwordInput: Locator;
    readonly daysSelect: Locator;
    readonly monthsSelect: Locator;
    readonly yearsSelect: Locator;
    readonly newsletterCheckbox: Locator;
    readonly offersCheckbox: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly companyInput: Locator;
    readonly address1Input: Locator;
    readonly address2Input: Locator;
    readonly countrySelect: Locator;
    readonly stateInput: Locator;
    readonly cityInput: Locator;
    readonly zipcodeInput: Locator;
    readonly mobileNumberInput: Locator;
    readonly createAccountBtn: Locator;
    readonly accountCreatedTitle: Locator;
    readonly accountDeletedTitle: Locator;
    readonly continueBtn: Locator;

    constructor(page: Page) {
        super(page);
        this.accountInfoTitle = page.getByText('Enter Account Information');
        this.mrRadio = page.locator('#id_gender1');
        this.passwordInput = page.locator('#password');
        this.daysSelect = page.locator('#days');
        this.monthsSelect = page.locator('#months');
        this.yearsSelect = page.locator('#years');
        this.newsletterCheckbox = page.locator('#newsletter');
        this.offersCheckbox = page.locator('#optin');
        this.firstNameInput = page.locator('#first_name');
        this.lastNameInput = page.locator('#last_name');
        this.companyInput = page.locator('#company');
        this.address1Input = page.locator('#address1');
        this.address2Input = page.locator('#address2');
        this.countrySelect = page.locator('#country');
        this.stateInput = page.locator('#state');
        this.cityInput = page.locator('#city');
        this.zipcodeInput = page.locator('#zipcode');
        this.mobileNumberInput = page.locator('#mobile_number');
        this.createAccountBtn = page.locator('[data-qa="create-account"]');
        this.accountCreatedTitle = page.locator('[data-qa="account-created"]');
        this.accountDeletedTitle = page.locator('[data-qa="account-deleted"]');
        this.continueBtn = page.locator('[data-qa="continue-button"]');
    }

    async fillAccountDetails(data: AccountDetails) {
        await expect(this.accountInfoTitle).toBeVisible({ timeout: 15000 });
        await this.mrRadio.check();
        await this.passwordInput.fill(data.password);
        await this.daysSelect.selectOption(data.day);
        await this.monthsSelect.selectOption(data.month);
        await this.yearsSelect.selectOption(data.year);
        await this.newsletterCheckbox.check();
        await this.offersCheckbox.check();
        await this.firstNameInput.fill(data.firstName);
        await this.lastNameInput.fill(data.lastName);
        await this.companyInput.fill(data.company);
        await this.address1Input.fill(data.address1);
        await this.address2Input.fill(data.address2);
        await this.countrySelect.selectOption(data.country);
        await this.stateInput.fill(data.state);
        await this.cityInput.fill(data.city);
        await this.zipcodeInput.fill(data.zipcode);
        await this.mobileNumberInput.fill(data.mobile);
        await this.createAccountBtn.click();
    }

    async expectAccountCreatedAndContinue() {
        await expect(this.accountCreatedTitle).toBeVisible({ timeout: 15000 });
        await this.continueBtn.click();
    }

    async expectAccountDeletedAndContinue() {
        await expect(this.accountDeletedTitle).toBeVisible({ timeout: 15000 });
        await this.continueBtn.click();
    }
}
