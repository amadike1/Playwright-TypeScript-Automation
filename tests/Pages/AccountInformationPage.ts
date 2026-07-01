import { Page, Locator } from '@playwright/test';

export class AccountInformationPage {
    readonly page: Page;
    readonly mrRadio: Locator;
    readonly mrsRadio: Locator;
    readonly password: Locator;
    readonly days: Locator;
    readonly months: Locator;
    readonly years: Locator;
    readonly newsletter: Locator;
    readonly specialOffers: Locator;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly company: Locator;
    readonly address1: Locator;
    readonly address2: Locator;
    readonly country: Locator;
    readonly state: Locator;
    readonly city: Locator;
    readonly zipcode: Locator;
    readonly mobileNumber: Locator;
    readonly createAccountBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.mrRadio = page.locator('#id_gender1');
        this.mrsRadio = page.locator('#id_gender2');
        this.password = page.locator('#password');
        this.days = page.locator('#days');
        this.months = page.locator('#months');
        this.years = page.locator('#years');
        this.newsletter = page.locator('#newsletter');
        this.specialOffers = page.locator('#optin');
        this.firstName = page.locator('#first_name');
        this.lastName = page.locator('#last_name');
        this.company = page.locator('#company');
        this.address1 = page.locator('#address1');
        this.address2 = page.locator('#address2');
        this.country = page.locator('#country');
        this.state = page.locator('#state');
        this.city = page.locator('#city');
        this.zipcode = page.locator('#zipcode');
        this.mobileNumber = page.locator('#mobile_number');
        this.createAccountBtn = page.locator('[data-qa="create-account"]');
    }

    async fillAccountDetails(data: {
        gender: 'mr' | 'mrs';
        password: string;
        day: string;
        month: string;
        year: string;
        newsletter?: boolean;
        specialOffers?: boolean;
        firstName: string;
        lastName: string;
        company?: string;
        address1: string;
        address2?: string;
        country: string;
        state: string;
        city: string;
        zipcode: string;
        mobileNumber: string;
        
    }) 
    {    
        if (data.gender === 'mr') {
            await this.mrRadio.click();
        } else {
            await this.mrsRadio.click();
        }
        await this.password.fill(data.password);
        await this.days.selectOption(data.day);
        await this.months.selectOption(data.month);
        await this.years.selectOption(data.year);

        if (data.newsletter) {
            await this.newsletter.check();
        }

        if (data.specialOffers) {
            await this.specialOffers.check();
        }
        await this.firstName.fill(data.firstName);
        await this.lastName.fill(data.lastName);
        
        if (data.company) {
            await this.company.fill(data.company);
        }
        await this.address1.fill(data.address1);
        if (data.address2) {
            await this.address2.fill(data.address2);
        }
        await this.country.selectOption(data.country);
        await this.state.fill(data.state);
        await this.city.fill(data.city);
        await this.zipcode.fill(data.zipcode);
        await this.mobileNumber.fill(data.mobileNumber);
        await this.createAccountBtn.click();
    }
}