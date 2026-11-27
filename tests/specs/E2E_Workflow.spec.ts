import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { RegisterPage } from '../Pages/RegisterPage';
import { AccountInformationPage } from '../Pages/AccountInformationPage';
import { CartPage } from '../Pages/CartPage';
import { CheckoutPage } from '../Pages/CheckoutPage';
import { PaymentPage } from '../Pages/PaymentPage';

test('Full E2E Flow: Register, Buy, and Pay', async ({ page }) => {
    const home = new HomePage(page);
    const register = new RegisterPage(page);
    const account = new AccountInformationPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);
    const payment = new PaymentPage(page);

    await home.navigate();
    await home.signupLoginLink.click();
    await expect(page.locator('text=New User Signup!')).toBeVisible();
    const uniqueEmail = `testuser${Date.now()}@example.com`;
    await register.register('John Doe', uniqueEmail);
    await expect(page.locator('text=ENTER ACCOUNT INFORMATION')).toBeVisible();
    await account.fillAccountDetails({
        gender: 'mr',
        password: 'Password123',
        day: '15',
        month: '3',
        year: '1990',
        firstName: 'John',
        lastName: 'Doe',
        address1: '123 Main St',
        country: 'United States',
        state: 'Texas',
        city: 'Dallas',
        zipcode: '75001',
        mobileNumber: '1234567890'
    });

    await expect(page.locator('text=ACCOUNT CREATED!')).toBeVisible({ timeout: 15000 });
    await page.getByRole('link', { name: 'Continue' }).click();
    await expect(page.locator('text=Logged in as John Doe')).toBeVisible();
    await home.navigate();

    await page.locator('.product-image-wrapper').first().hover();
    await page.locator('.add-to-cart').first().click();
    await page.getByRole('button', { name: 'Continue Shopping' }).click();
    await page.getByRole('link', { name: 'Cart' }).click();
    await cart.expectCartPageVisible();
    await page.locator('a.btn.btn-default.check_out').click();
    await expect(page.locator('text=Address Details')).toBeVisible();
    await expect(page.locator('text=Review Your Order')).toBeVisible();
    await checkout.placeOrder('Deliver to front door');
    await page.waitForURL(/payment/);
    await page.waitForLoadState('networkidle');
    
    await payment.fillPaymentDetails('John Doe', '1234567890123456', '123', '12', '2028');
});