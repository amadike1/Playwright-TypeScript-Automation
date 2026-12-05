import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { LoginPage } from '../Pages/LoginPage';
import { RegisterPage } from '../Pages/RegisterPage';
import { AccountInformationPage } from '../Pages/AccountInformationPage';

test.describe('Login Suite', () => {
    test('Test Case 3: Login User with incorrect email and password', async ({ page }) => {
        const home = new HomePage(page);
        const login = new LoginPage(page);

        await home.navigate();
        await page.getByRole('link', { name: 'Signup / Login' }).click();
        await expect(page.locator('text=Login to your account')).toBeVisible();
        await login.login('invalid@example.com', 'wrongpassword');
        await expect(page.locator('text=Your email or password is incorrect!')).toBeVisible();
    });

    test('Test Case 4: Logout User', async ({ page }) => {
        const home = new HomePage(page);
        const register = new RegisterPage(page);
        const accountInfo = new AccountInformationPage(page);
        const login = new LoginPage(page);

        const email = `logoutuser${Date.now()}@example.com`;

        await home.navigate();
        await page.getByRole('link', { name: 'Signup / Login' }).click();
        await register.register('LogoutUser', email);
        await expect(page.locator('text=ENTER ACCOUNT INFORMATION')).toBeVisible();
        await accountInfo.fillAccountDetails({
            gender: 'mr',
            password: 'LogoutPass123',
            day: '15',
            month: '3',
            year: '1990',
            firstName: 'Logout',
            lastName: 'User',
            address1: '123 Logout Street',
            country: 'Canada',
            state: 'Ontario',
            city: 'Toronto',
            zipcode: 'M5V3A8',
            mobileNumber: '4165551234'
        });
        await expect(page.locator('text=ACCOUNT CREATED!')).toBeVisible({ timeout: 15000 });
        await page.getByRole('link', { name: 'Continue' }).click();
        await expect(page.locator('text=Logged in as LogoutUser')).toBeVisible();

        await page.getByRole('link', { name: 'Logout' }).click();
        await expect(page).toHaveURL(/login/);
        await expect(page.locator('text=Login to your account')).toBeVisible();
    });

    test('Test Case 5: Register User with existing email', async ({ page }) => {
        const home = new HomePage(page);
        const register = new RegisterPage(page);

        await home.navigate();
        await page.getByRole('link', { name: 'Signup / Login' }).click();
        await expect(page.locator('text=New User Signup!')).toBeVisible();
        await register.register('TestUser', 'testuser@example.com');
        await expect(page.locator('text=Email Address already exist!')).toBeVisible();
    });
});
