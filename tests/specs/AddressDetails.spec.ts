import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { RegisterPage } from '../Pages/RegisterPage';
import { AccountInformationPage } from '../Pages/AccountInformationPage';
import { CartPage } from '../Pages/CartPage';

test.describe('Address Details Suite', () => {
    test('Test Case 23: Verify address details in checkout page', async ({ page }) => {
        const home = new HomePage(page);
        const register = new RegisterPage(page);
        const accountInfo = new AccountInformationPage(page);
        const cart = new CartPage(page);

        const email = `addressuser${Date.now()}@example.com`;

        await home.navigate();
        await page.getByRole('link', { name: 'Signup / Login' }).click();
        await register.register('AddressUser', email);
        await expect(page.locator('text=ENTER ACCOUNT INFORMATION')).toBeVisible();
        await accountInfo.fillAccountDetails({
            gender: 'mr',
            password: 'AddressPass123',
            day: '15',
            month: '3',
            year: '1990',
            firstName: 'Address',
            lastName: 'User',
            company: 'AddressCorp',
            address1: '123 Address Street',
            address2: 'Apt 456',
            country: 'Canada',
            state: 'Ontario',
            city: 'Toronto',
            zipcode: 'M5V3A8',
            mobileNumber: '4165551234'
        });
        await expect(page.locator('text=ACCOUNT CREATED!')).toBeVisible({ timeout: 15000 });
        await page.getByRole('link', { name: 'Continue' }).click();
        await expect(page.locator('text=Logged in as AddressUser')).toBeVisible();

        await home.navigate();
        await page.locator('.product-image-wrapper').first().hover();
        await page.locator('.add-to-cart').first().click({ force: true });
        await page.getByRole('button', { name: 'Continue Shopping' }).click({ force: true });

        await page.getByRole('link', { name: 'Cart' }).click();
        await cart.expectCartPageVisible();
        await page.locator('a.btn.btn-default.check_out').click();

        await expect(page.locator('text=Address Details')).toBeVisible();
        await expect(page.locator('#address_delivery')).toContainText('Address User');
        await expect(page.locator('#address_delivery')).toContainText('AddressCorp');
        await expect(page.locator('#address_delivery')).toContainText('123 Address Street');
        await expect(page.locator('#address_delivery')).toContainText('Apt 456');
        await expect(page.locator('#address_delivery')).toContainText('Toronto Ontario M5V3A8');
        await expect(page.locator('#address_delivery')).toContainText('Canada');
        await expect(page.locator('#address_delivery')).toContainText('4165551234');
    });
});
