import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { ProductsPage } from '../Pages/ProductsPage';
import { CartPage } from '../Pages/CartPage';
import { RegisterPage } from '../Pages/RegisterPage';
import { AccountInformationPage } from '../Pages/AccountInformationPage';

test.describe('Search and Cart Verification Suite', () => {
    test('Test Case 20: Search Products and Verify Cart After Login', async ({ page }) => {
        const home = new HomePage(page);
        const products = new ProductsPage(page);
        const cart = new CartPage(page);
        const register = new RegisterPage(page);
        const accountInfo = new AccountInformationPage(page);

        const email = `searchcart${Date.now()}@example.com`;

        await home.navigate();
        await home.productsLink.click();
        await products.searchProduct('blue top');
        await expect(page.getByText('SEARCHED PRODUCTS')).toBeVisible();

        await page.locator('.product-image-wrapper').first().hover();
        await page.locator('.add-to-cart').first().click({ force: true });
        await page.getByRole('button', { name: 'Continue Shopping' }).click({ force: true });

        await page.getByRole('link', { name: 'Cart' }).click();
        await cart.expectCartPageVisible();

        await page.getByRole('link', { name: 'Signup / Login' }).click();
        await register.register('SearchCartUser', email);
        await expect(page.locator('text=ENTER ACCOUNT INFORMATION')).toBeVisible();
        await accountInfo.fillAccountDetails({
            gender: 'mr',
            password: 'SearchCartPass123',
            day: '15',
            month: '3',
            year: '1990',
            firstName: 'Search',
            lastName: 'Cart',
            address1: '123 Search Cart Street',
            country: 'Canada',
            state: 'Ontario',
            city: 'Toronto',
            zipcode: 'M5V3A8',
            mobileNumber: '4165551234'
        });
        await expect(page.locator('text=ACCOUNT CREATED!')).toBeVisible({ timeout: 15000 });
        await page.getByRole('link', { name: 'Continue' }).click();

        await page.getByRole('link', { name: 'Cart' }).click();
        await cart.expectCartPageVisible();
        await expect(page.locator('#cart_info tbody tr')).toHaveCount(1);
    });
});
