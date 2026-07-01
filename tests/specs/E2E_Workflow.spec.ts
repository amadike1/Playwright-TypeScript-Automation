import { test } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { AccountInformationPage } from '../Pages/AccountInformationPage'; 

test('Test Case 14: Place Order while Registering', async ({ page }) => {
    const home = new HomePage(page);
    const accountInfo = new AccountInformationPage(page);
    
    await home.navigate();
    
    // Use the POM object, not a raw locator
    await home.signupLoginLink.click();

    // Call the method exactly as defined in the class above
    await accountInfo.fillAccountDetails("Password123");
    
    // Handle the continue button
    await accountInfo.clickContinue();
});