import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { CartPage } from '../Pages/CartPage';
import { CheckoutPage } from '../Pages/CheckoutPage';

test('Test Case 14: Place Order Flow', async ({ page }) => {

    const home = new HomePage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    await home.navigate();

    // Add first product
    await page.locator('.product-image-wrapper').first().hover();

    await page
        .locator('.add-to-cart')
        .first()
        .click({ force: true });

    await page
        .locator('button')
        .filter({ hasText: 'Continue Shopping' })
        .click();

    // Open Cart
    await page.goto('https://automationexercise.com/view_cart');

    await expect(page).toHaveURL(/view_cart/);

    // Checkout
    await cart.clickProceedToCheckout();

    // Register / Login popup
    await home.signupLoginLink.click();

    if (await registerLogin.isVisible()) {
        await registerLogin.click();

        // Test Case 14 requires full registration.
        // Your framework currently does not implement it.
        throw new Error(
            'Registration workflow is incomplete. Implement Account Information page before running Test Case 14.'
        );
    }

    await checkout.placeOrder('Please deliver ASAP');
});