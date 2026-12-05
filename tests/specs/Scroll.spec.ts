import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';

test.describe('Scroll Suite', () => {
    test('Test Case 26: Verify Scroll Up without Arrow button and Scroll Down functionality', async ({ page }) => {
        const home = new HomePage(page);

        await home.navigate();
        await home.scrollToBottom();
        await expect(page.getByText('SUBSCRIPTION')).toBeVisible();
        await page.evaluate(() => window.scrollTo(0, 0));
        await expect(page.getByText('Full-Fledged practice website').first()).toBeVisible();
    });
});
