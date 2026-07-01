import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly allProductsTitle: Locator;
    readonly viewProductButtons: Locator;
    readonly addToCartButtons: Locator;

    constructor(page: Page) {
        super(page);
        this.searchInput = page.locator("#search_product");
        this.searchButton = page.locator("#submit_search");
       this.allProductsTitle = page.locator("h2.title.text-center");
        this.viewProductButtons = page.locator("a[href*='/product_details']");
        this.addToCartButtons = page.locator(".add-to-cart");
    }

    async searchProduct(productName: string) {
        await this.searchInput.fill(productName);
        await this.searchButton.click();
    }
}