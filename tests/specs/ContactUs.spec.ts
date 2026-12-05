import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { ContactUsPage } from '../Pages/ContactUsPage';

test.describe('Contact Us Suite', () => {
    test('Test Case 6: Contact Us Form', async ({ page }) => {
        const home = new HomePage(page);
        const contactUs = new ContactUsPage(page);

        await home.navigate();
        await page.locator('a[href="/contact_us"]').first().click();
        await expect(page.getByRole('heading', { name: 'Contact Us' })).toBeVisible();

        page.on('dialog', dialog => dialog.accept());
        await contactUs.submitContactForm(
            'John Doe',
            'johndoe@example.com',
            'Test Subject',
            'This is a test message for the contact us form.'
        );

        await expect(page.locator('.status')).toContainText('Success! Your details have been submitted successfully.', { timeout: 15000 });
        await page.locator('a.btn.btn-success').click();
        await expect(page).toHaveURL(/automationexercise\.com\/?$/);
    });
});
