import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { CartPage } from '../Pages/CartPage';
import { CheckoutPage } from '../Pages/CheckoutPage';

test('Test Case 14: Place Order Flow', async ({ page }) => {
    const home = new HomePage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    await home.navigate();
    await home.cartLink.click();
    await cart.clickProceedToCheckout();
    // ... continue the flow
});