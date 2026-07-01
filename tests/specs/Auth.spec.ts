import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { RegisterPage } from '../Pages/RegisterPage';

test.describe('Authentication Suite', () => {
    test('Test Case 1: Register User', async ({ page }) => {
        const home = new HomePage(page);
        const register = new RegisterPage(page);
        
        // UNIQUE EMAIL GENERATION: Prevents "Email already exists" error
        const uniqueEmail = `testuser${Date.now()}@automation.com`;
        
        await home.navigate();
        await page.waitForLoadState('domcontentloaded');
        await home.signupLoginLink.click();
        
        // Use the unique email here
        await register.register("TestUser", uniqueEmail);
        
        // Robust assertion
        const header = page.locator('h2'); 
        await expect(header.first()).toContainText('Enter Account Information', { timeout: 15000 });
    });
});