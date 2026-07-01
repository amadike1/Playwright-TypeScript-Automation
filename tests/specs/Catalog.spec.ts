import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { ProductsPage } from '../Pages/ProductsPage';

test.describe('Product Catalog Suite', () => {

    test('Test Case 8 & 9: Verify Products and Search', async ({ page }) => {
        const home = new HomePage(page);
        const products = new ProductsPage(page);

        await home.navigate();
        await home.productsLink.click();
        
        // TC8: Verify All Products
        await expect(products.allProductsTitle).toBeVisible();
        await products.viewProductButtons.first().click();
        await expect(page).toHaveURL(/.*product_details/);

        // TC9: Search Product
        await home.productsLink.click();
        await products.searchProduct('blue top');
        await expect(page.getByText('SEARCHED PRODUCTS')).toBeVisible();
    });
});