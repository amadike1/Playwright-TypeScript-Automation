import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { RegisterPage } from '../Pages/RegisterPage';
import { AccountInformationPage } from '../Pages/AccountInformationPage';
import { UserProfilePage } from '../Pages/UserProfilePage';

test.describe('User Profile and Dashboard Suite', () => {
    const password = 'ProfilePass123';

    test('Test Case: Verify User Profile and Dashboard after Registration', async ({ page }) => {
        const home = new HomePage(page);
        const register = new RegisterPage(page);
        const accountInfo = new AccountInformationPage(page);
        const profile = new UserProfilePage(page);
        const email = `profileuser${Date.now()}@example.com`;

        await home.navigate();
        await home.signupLoginLink.click();
        await register.register('ProfileUser', email);
        await expect(page.locator('text=ENTER ACCOUNT INFORMATION')).toBeVisible();
        await accountInfo.fillAccountDetails({
            gender: 'mr',
            password: password,
            day: '15',
            month: '3',
            year: '1990',
            firstName: 'Profile',
            lastName: 'User',
            address1: '123 Profile Street',
            country: 'Canada',
            state: 'Ontario',
            city: 'Toronto',
            zipcode: 'M5V3A8',
            mobileNumber: '4165551234'
        });
        await expect(page.locator('text=ACCOUNT CREATED!')).toBeVisible({ timeout: 15000 });
        await page.getByRole('link', { name: 'Continue' }).click();

        await profile.expectLoggedInAs('ProfileUser');
        await expect(page.getByRole('link', { name: 'Delete Account' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'Contact us' })).toBeVisible();
    });

    test('Test Case: Delete Account from Dashboard', async ({ page }) => {
        const home = new HomePage(page);
        const register = new RegisterPage(page);
        const accountInfo = new AccountInformationPage(page);
        const profile = new UserProfilePage(page);
        const email = `deleteuser${Date.now()}@example.com`;

        await home.navigate();
        await home.signupLoginLink.click();
        await register.register('DeleteUser', email);
        await expect(page.locator('text=ENTER ACCOUNT INFORMATION')).toBeVisible();
        await accountInfo.fillAccountDetails({
            gender: 'mrs',
            password: 'DeletePass123',
            day: '20',
            month: '5',
            year: '1995',
            firstName: 'Delete',
            lastName: 'User',
            address1: '456 Delete Street',
            country: 'Canada',
            state: 'Quebec',
            city: 'Montreal',
            zipcode: 'H2X1Y7',
            mobileNumber: '5145551234'
        });
        await expect(page.locator('text=ACCOUNT CREATED!')).toBeVisible({ timeout: 15000 });
        await page.getByRole('link', { name: 'Continue' }).click();

        await profile.expectLoggedInAs('DeleteUser');
        await profile.clickDeleteAccount();
        await profile.expectAccountDeleted();
    });
});
