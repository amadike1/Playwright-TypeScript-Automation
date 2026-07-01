import { test } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { AccountInformationPage } from '../Pages/AccountInformationPage';
import { CheckoutPage } from '../Pages/CheckoutPage';
import { PaymentPage } from '../Pages/PaymentPage';

test('Full E2E Flow: Register, Buy, and Pay', async ({ page }) => {
    const home = new HomePage(page);
    const account = new AccountInformationPage(page);
    const checkout = new CheckoutPage(page);
    const payment = new PaymentPage(page);

    await home.navigate();
    await home.signupLoginLink.click();
    await account.fillAccountDetails({
        password: 'Password123',
        firstName: 'John',
        lastName: 'Doe',
        address: '123 Main St',
        country: 'United States',
        state: 'Texas',
        city: 'Dallas',
        zipcode: '75001',
        mobile: '1234567890'
    });

    await home.productsLink.click();
    await home.cartLink.click();
    await checkout.proceedBtn.click();
    await checkout.placeOrder('Deliver to front door');
    
    await payment.fillPaymentDetails({
        name: 'John Doe',
        number: '1234567890123456',
        cvc: '123',
        month: '12',
        year: '2028'
    });
});