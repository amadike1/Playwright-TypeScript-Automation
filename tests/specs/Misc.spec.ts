import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { CommonPage } from '../Pages/CommonPage';

test.describe('Miscellaneous Suite', () => {
    test('Test Case 25: Scroll Up and Down with Arrow', async ({ page }) => {
        const home = new HomePage(page);
        const common = new CommonPage(page);
        await home.navigate();
        await common.scrollToBottom();
        await expect(page.getByText('SUBSCRIPTION')).toBeVisible();
        await common.scrollUpBtn.click();
        await expect(page.getByText('Full-Fledged practice website').first()).toBeVisible();
    });
});