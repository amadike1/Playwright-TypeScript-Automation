import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { ProductsPage } from '../Pages/ProductsPage';
import { CartPage } from '../Pages/CartPage';
import { CommonPage } from '../Pages/CommonPage';

test.describe('Cart Operations Suite', () => {
    test.skip('Test Case 11: Verify Subscription in Cart page', async ({ page }) => {
        const home = new HomePage(page);
        const common = new CommonPage(page);

        await home.navigate();
        await page.getByRole('link', { name: 'Cart' }).click();
        await common.scrollToBottom();
        await common.subscriptionEmail.fill('test@email.com');
        await common.subscribeBtn.click();
        await expect(common.successMessage).toBeVisible();
    });

    test('Test Case 12: Add Products in Cart', async ({ page }) => {
        const home = new HomePage(page);
        const products = new ProductsPage(page);
        const cart = new CartPage(page);

        await home.navigate();
        await home.productsLink.click();

        await page.locator('.product-image-wrapper').first().hover();
        await page.locator('.add-to-cart').first().click();
        await page.getByRole('button', { name: 'Continue Shopping' }).click();

        await page.goto('/products');
        await page.locator('.product-image-wrapper').nth(1).scrollIntoViewIfNeeded();
        await page.locator('.product-image-wrapper').nth(1).hover();
        await page.locator('.product-image-wrapper').nth(1).locator('.add-to-cart').first().click({ force: true });
        await page.getByRole('button', { name: 'Continue Shopping' }).click();

        await page.getByRole('link', { name: 'Cart' }).click();
        await cart.expectCartPageVisible();
        await expect(page.locator('#cart_info tbody tr')).toHaveCount(2);
    });

    test('Test Case 13: Verify Product quantity in Cart', async ({ page }) => {
        const home = new HomePage(page);
        const cart = new CartPage(page);

        await home.navigate();
        await page.locator('a[href="/product_details/1"]').first().click();
        await expect(page).toHaveURL(/product_details/);
        await page.locator('#quantity').fill('4');
        await page.getByRole('button', { name: 'Add to cart' }).click();
        await page.getByRole('button', { name: 'Continue Shopping' }).click();

        await page.getByRole('link', { name: 'Cart' }).click();
        await cart.expectCartPageVisible();
        await expect(page.locator('.cart_quantity button')).toHaveText('4');
    });

    test('Test Case 17: Remove Products From Cart', async ({ page }) => {
        const home = new HomePage(page);
        const cart = new CartPage(page);

        await home.navigate();
        await page.locator('.product-image-wrapper').first().hover();
        await page.locator('.add-to-cart').first().click();
        await page.getByRole('button', { name: 'Continue Shopping' }).click();

        await page.getByRole('link', { name: 'Cart' }).click();
        await cart.expectCartPageVisible();
        await page.locator('.cart_quantity_delete').first().click();
        await expect(page.locator('#empty_cart')).toBeVisible();
    });
});
