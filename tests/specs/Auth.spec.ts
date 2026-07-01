import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { LoginPage } from '../Pages/LoginPage';
import { RegisterPage } from '../Pages/RegisterPage';
import { AccountInformationPage } from '../Pages/AccountInformationPage';

// Test Case 2: Login User with correct email and password
test.skip('Test Case 2: Login User', async ({ page }) => {
    const home = new HomePage(page);
    const login = new LoginPage(page);

    await home.navigate();
    await expect(page.locator('text=Full-Fledged practice website for Automation Engineers')).toBeVisible();
    await page.getByRole('link', { name: 'Signup / Login' }).click();
    await expect(page.locator('text=Login to your account')).toBeVisible();
    await login.login('testuser@example.com', 'password123');
    await expect(page.locator('text=Logged in as')).toBeVisible();
    await page.getByRole('link', { name: 'Delete Account' }).click();
    await expect(page.locator('text=ACCOUNT DELETED!')).toBeVisible();
});

// Test Case 1: Register User
test('Test Case 1: Register User', async ({ page }) => {
    const home = new HomePage(page);
    const register = new RegisterPage(page);
    const accountInfo = new AccountInformationPage(page);

    await home.navigate();
    await expect(page.locator('text=Full-Fledged practice website for Automation Engineers').first()).toBeVisible();
    await page.getByRole('link', { name: 'Signup / Login' }).click();
    await expect(page.locator('text=New User Signup!')).toBeVisible();
    const uniqueEmail = `testuser${Date.now()}@example.com`;
    await register.register('TestUser', uniqueEmail);
    await expect(page.locator('text=ENTER ACCOUNT INFORMATION')).toBeVisible();
    await accountInfo.fillAccountDetails({
        gender: 'mr',
        password: 'TestPassword123',
        day: '15',
        month: '3',
        year: '1990',
        newsletter: true,
        specialOffers: true,
        firstName: 'Test',
        lastName: 'User',
        company: 'TestCorp',
        address1: '123 Test Street',
        country: 'Canada',
        state: 'Ontario',
        city: 'Toronto',
        zipcode: 'M5V3A8',
        mobileNumber: '4165551234'
    });

    await expect(page.locator('text=ACCOUNT CREATED!')).toBeVisible();
    await page.getByRole('link', { name: 'Continue' }).click();
    await expect(page.locator('text=Logged in as TestUser')).toBeVisible();
    await page.getByRole('link', { name: 'Delete Account' }).click();
    await expect(page.locator('text=ACCOUNT DELETED!')).toBeVisible();
});