import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { RegisterPage } from '../Pages/RegisterPage';
import { AccountInformationPage } from '../Pages/AccountInformationPage';
import { LoginPage } from '../Pages/LoginPage';
import { CartPage } from '../Pages/CartPage';
import { CheckoutPage } from '../Pages/CheckoutPage';
import { PaymentPage } from '../Pages/PaymentPage';

test.describe('Checkout Flows Suite', () => {
    test('Test Case 14: Place Order - Register while Checkout', async ({ page }) => {
        const home = new HomePage(page);
        const cart = new CartPage(page);
        const checkout = new CheckoutPage(page);
        const payment = new PaymentPage(page);
        const register = new RegisterPage(page);
        const accountInfo = new AccountInformationPage(page);

        await home.navigate();
        await page.locator('.product-image-wrapper').first().hover();
        await page.locator('.add-to-cart').first().click();
        await page.getByRole('button', { name: 'Continue Shopping' }).click();

        await page.getByRole('link', { name: 'Cart' }).click();
        await cart.expectCartPageVisible();
        await page.locator('a.btn.btn-default.check_out').click();

        await page.getByRole('link', { name: 'Register / Login' }).click();
        const uniqueEmail = `checkoutuser${Date.now()}@example.com`;
        await register.register('CheckoutUser', uniqueEmail);
        await expect(page.locator('text=ENTER ACCOUNT INFORMATION')).toBeVisible();
        await accountInfo.fillAccountDetails({
            gender: 'mr',
            password: 'CheckoutPass123',
            day: '15',
            month: '3',
            year: '1990',
            firstName: 'Checkout',
            lastName: 'User',
            address1: '123 Checkout Street',
            country: 'Canada',
            state: 'Ontario',
            city: 'Toronto',
            zipcode: 'M5V3A8',
            mobileNumber: '4165551234'
        });
        await expect(page.locator('text=ACCOUNT CREATED!')).toBeVisible({ timeout: 15000 });
        await page.getByRole('link', { name: 'Continue' }).click();
        await page.waitForLoadState('networkidle');
        await expect(page.locator('text=Logged in as CheckoutUser')).toBeVisible({ timeout: 15000 });

        await page.getByRole('link', { name: 'Cart' }).click();
        await cart.expectCartPageVisible();
        await page.locator('a.btn.btn-default.check_out').click();
        await expect(page.locator('text=Address Details')).toBeVisible();
        await expect(page.locator('text=Review Your Order')).toBeVisible();
        await checkout.placeOrder('Deliver to front door');
        await page.waitForURL(/payment/);
        await page.waitForLoadState('networkidle');

        await payment.fillPaymentDetails('Checkout User', '4111111111111111', '123', '12', '2030');
        await page.waitForLoadState('networkidle');
        await expect(page.locator('text=Order Placed!')).toBeVisible({ timeout: 30000 });
    });

    test('Test Case 16: Place Order - Login before Checkout', async ({ page }) => {
        const home = new HomePage(page);
        const cart = new CartPage(page);
        const checkout = new CheckoutPage(page);
        const payment = new PaymentPage(page);
        const register = new RegisterPage(page);
        const accountInfo = new AccountInformationPage(page);

        const email = `logincheckout${Date.now()}@example.com`;

        await home.navigate();
        await page.getByRole('link', { name: 'Signup / Login' }).click();
        await register.register('LoginCheckoutUser', email);
        await expect(page.locator('text=ENTER ACCOUNT INFORMATION')).toBeVisible();
        await accountInfo.fillAccountDetails({
            gender: 'mr',
            password: 'LoginCheckoutPass123',
            day: '15',
            month: '3',
            year: '1990',
            firstName: 'Login',
            lastName: 'Checkout',
            address1: '123 Login Checkout Street',
            country: 'Canada',
            state: 'Ontario',
            city: 'Toronto',
            zipcode: 'M5V3A8',
            mobileNumber: '4165551234'
        });
        await expect(page.locator('text=ACCOUNT CREATED!')).toBeVisible({ timeout: 15000 });
        await page.getByRole('link', { name: 'Continue' }).click();
        await expect(page.locator('text=Logged in as LoginCheckoutUser')).toBeVisible();

        await page.getByRole('link', { name: 'Logout' }).click();

        await home.navigate();
        await page.locator('.product-image-wrapper').first().hover();
        await page.locator('.add-to-cart').first().click();
        await page.getByRole('button', { name: 'Continue Shopping' }).click();

        await page.getByRole('link', { name: 'Cart' }).click();
        await cart.expectCartPageVisible();
        await cart.clickProceedToCheckout();
        await cart.clickRegisterLoginFromCheckoutModal();
        await page.waitForLoadState('networkidle');

        const loginPage = new LoginPage(page);
        await loginPage.login(email, 'LoginCheckoutPass123');
        await expect(page.locator('text=Logged in as LoginCheckoutUser')).toBeVisible();

        await page.getByRole('link', { name: 'Cart' }).click();
        await cart.expectCartPageVisible();
        await page.locator('a.btn.btn-default.check_out').click();
        await expect(page.locator('text=Address Details')).toBeVisible();
        await expect(page.locator('text=Review Your Order')).toBeVisible();
        await checkout.placeOrder('Deliver to front door');
        await page.waitForURL(/payment/);
        await page.waitForLoadState('networkidle');

        await payment.fillPaymentDetails('Login Checkout', '4111111111111111', '123', '12', '2030');
        await expect(page.locator('text=Order Placed!')).toBeVisible({ timeout: 30000 });
    });
});
