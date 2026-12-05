import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { RegisterPage } from '../Pages/RegisterPage';
import { AccountInformationPage } from '../Pages/AccountInformationPage';
import { CartPage } from '../Pages/CartPage';
import { CheckoutPage } from '../Pages/CheckoutPage';
import { PaymentPage } from '../Pages/PaymentPage';

test.describe('Invoice Download Suite', () => {
    test('Test Case 24: Download Invoice after purchase order', async ({ page }) => {
        const home = new HomePage(page);
        const register = new RegisterPage(page);
        const accountInfo = new AccountInformationPage(page);
        const cart = new CartPage(page);
        const checkout = new CheckoutPage(page);
        const payment = new PaymentPage(page);

        const email = `invoiceuser${Date.now()}@example.com`;

        await home.navigate();
        await page.getByRole('link', { name: 'Signup / Login' }).click();
        await register.register('InvoiceUser', email);
        await expect(page.locator('text=ENTER ACCOUNT INFORMATION')).toBeVisible();
        await accountInfo.fillAccountDetails({
            gender: 'mr',
            password: 'InvoicePass123',
            day: '15',
            month: '3',
            year: '1990',
            firstName: 'Invoice',
            lastName: 'User',
            address1: '123 Invoice Street',
            country: 'Canada',
            state: 'Ontario',
            city: 'Toronto',
            zipcode: 'M5V3A8',
            mobileNumber: '4165551234'
        });
        await expect(page.locator('text=ACCOUNT CREATED!')).toBeVisible({ timeout: 15000 });
        await page.getByRole('link', { name: 'Continue' }).click();
        await expect(page.locator('text=Logged in as InvoiceUser')).toBeVisible();

        await home.navigate();
        await page.locator('.product-image-wrapper').first().hover();
        await page.locator('.add-to-cart').first().click({ force: true });
        await page.getByRole('button', { name: 'Continue Shopping' }).click({ force: true });

        await page.getByRole('link', { name: 'Cart' }).click();
        await cart.expectCartPageVisible();
        await page.locator('a.btn.btn-default.check_out').click();
        await expect(page.locator('text=Address Details')).toBeVisible();
        await checkout.placeOrder('Deliver to front door');
        await page.waitForURL(/payment/);
        await page.waitForLoadState('networkidle');

        await payment.fillPaymentDetails('Invoice User', '4111111111111111', '123', '12', '2030');
        await expect(page.locator('text=Order Placed!')).toBeVisible({ timeout: 30000 });

        const downloadPromise = page.waitForEvent('download');
        await page.getByRole('link', { name: /Download Invoice/i }).click();
        const download = await downloadPromise;
        expect(download.suggestedFilename()).toBeTruthy();
    });
});
