import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { CartPage } from '../Pages/CartPage';
import { CheckoutPage } from '../Pages/CheckoutPage';
import { PaymentPage } from '../Pages/PaymentPage';
import { RegisterPage } from '../Pages/RegisterPage';
import { AccountInformationPage } from '../Pages/AccountInformationPage';

// Test Case 15: Place Order: Register before Checkout
test('Test Case 15: Place Order - Register Before Checkout', async ({ page }) => {
    const home = new HomePage(page);
    const register = new RegisterPage(page);
    const accountInfo = new AccountInformationPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);
    const payment = new PaymentPage(page);

    await home.navigate();
    await expect(page.locator('text=Full-Fledged practice website for Automation Engineers')).toBeVisible();
    await page.getByRole('link', { name: 'Signup / Login' }).click();
    const uniqueEmail = `testuser${Date.now()}@example.com`;
    await register.register('OrderTestUser', uniqueEmail);
    await expect(page.locator('text=ENTER ACCOUNT INFORMATION')).toBeVisible();

    await accountInfo.fillAccountDetails({
        gender: 'mrs',
        password: 'TestPassword123',
        day: '20',
        month: '5',
        year: '1995',
        newsletter: true,
        specialOffers: true,
        firstName: 'Order',
        lastName: 'Test',
        company: 'TestCompany',
        address1: '456 Order Street',
        address2: 'Apt 789',
        country: 'Canada',
        state: 'Quebec',
        city: 'Montreal',
        zipcode: 'H2X1Y7',
        mobileNumber: '5145551234'
    });

    await expect(page.locator('text=ACCOUNT CREATED!')).toBeVisible();
    await page.getByRole('link', { name: 'Continue' }).click();
    await expect(page.locator('text=Logged in as OrderTestUser')).toBeVisible();
    await home.navigate();
    await page.locator('.product-image-wrapper').first().hover();
    await page.locator('.add-to-cart').first().click();
    await page.getByRole('button', { name: 'Continue Shopping' }).click();
    await page.getByRole('link', { name: 'Cart' }).click();
    await expect(page.locator('text=Review Your Order')).toBeVisible();
    await page.locator('a.btn.btn-default.check_out').click();
    await expect(page.locator('text=Address Details')).toBeVisible();
    await expect(page.locator('text=Review Your Order')).toBeVisible();
    await checkout.placeOrder('Please deliver on weekdays between 9 AM and 5 PM');
    await expect(page.locator('text=Payment Information')).toBeVisible();
    await payment.fillPaymentDetails('John Doe', '4111111111111111', '123', '12', '2030');
    await expect(page.locator('text=Your order has been placed successfully!')).toBeVisible({ timeout: 15000 });
    await page.getByRole('link', { name: 'Delete Account' }).click();
    await expect(page.locator('text=ACCOUNT DELETED!')).toBeVisible();
});