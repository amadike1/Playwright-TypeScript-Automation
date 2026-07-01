import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { CommonPage } from '../Pages/CommonPage';

test.describe('Cart and Subscription Suite', () => {
    test('Test Case 10: Verify Subscription in Home', async ({ page }) => {
        const home = new HomePage(page);
        const common = new CommonPage(page);
        await home.navigate();
        await common.scrollToBottom();
        await common.subscriptionEmail.fill("test@email.com");
        await common.subscribeBtn.click();
        await expect(common.successMessage).toBeVisible();
    });
});