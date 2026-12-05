import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';

test.describe('Product Review and Recommended Items Suite', () => {
    test('Test Case 21: Add review on product', async ({ page }) => {
        const home = new HomePage(page);

        await home.navigate();
        await page.getByRole('link', { name: 'Products' }).click();
        await page.locator('a[href="/product_details/1"]').first().click();
        await expect(page).toHaveURL(/product_details/);

        await expect(page.locator('text=Write Your Review')).toBeVisible({ timeout: 10000 });
        await page.locator('#name').fill('John Doe');
        await page.locator('#email').fill('johndoe@example.com');
        await page.locator('#review').fill('This is a great product! Highly recommended.');
        await page.getByRole('button', { name: 'Submit' }).click();
        await expect(page.locator('text=Thank you for your review.')).toBeVisible();
    });

    test('Test Case 22: Add to cart from Recommended items', async ({ page }) => {
        const home = new HomePage(page);

        await home.navigate();
        await home.scrollToBottom();
        await expect(page.getByText('recommended items')).toBeVisible();

        await page.locator('.recommended_items .product-image-wrapper').first().hover();
        await page.locator('.recommended_items .add-to-cart').first().click({ force: true });
        await page.getByRole('button', { name: 'Continue Shopping' }).click({ force: true });

        await page.getByRole('link', { name: 'Cart' }).click();
        await expect(page.locator('#cart_info')).toBeVisible();
    });
});
