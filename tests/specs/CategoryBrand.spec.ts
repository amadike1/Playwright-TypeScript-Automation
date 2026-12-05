import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';

test.describe('Category and Brand Suite', () => {
    test('Test Case 18: View Category Products', async ({ page }) => {
        const home = new HomePage(page);

        await home.navigate();
        await page.locator('a[href="#Women"]').click();
        await page.locator('a[href="/category_products/1"]').click();
        await expect(page.locator('h2.title')).toContainText('Women - Dress Products');

        await page.locator('a[href="#Men"]').click();
        await page.locator('a[href="/category_products/3"]').click();
        await expect(page.locator('h2.title')).toContainText('Men - Tshirts Products');
    });

    test('Test Case 19: View & Cart Brand Products', async ({ page }) => {
        const home = new HomePage(page);

        await home.navigate();
        await page.getByRole('link', { name: 'Products' }).click();
        await page.locator('a[href="/brand_products/Polo"]').click();
        await expect(page.locator('h2.title')).toContainText('Brand - Polo Products');

        await page.locator('a[href="/brand_products/H&M"]').click();
        await expect(page.locator('h2.title')).toContainText('Brand - H&M Products');
    });
});
