import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { LoginPage } from '../Pages/LoginPage';

test('Test Case 2: Login User with correct credentials', async ({ page }) => {
    const home = new HomePage(page);
    const login = new LoginPage(page);

    await home.navigate();
    await home.signupLoginLink.click();
    await login.login("your@email.com", "yourpassword");
    
    await expect(page.getByText('Logged in as')).toBeVisible();
});