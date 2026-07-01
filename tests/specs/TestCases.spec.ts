import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';

test('Test Case 7: Verify Test Cases Page', async ({ page }) => {
    // Arrange
    const home = new HomePage(page);
    
    // Act
    await home.navigate();
    await page.locator('a[href="/test_cases"]').first().click();
    
    // Assert
    await expect(page).toHaveURL(/.*test_cases/);
});