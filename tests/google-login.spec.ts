import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home-page';
import { LoginPage } from '../pages/login-page';
import { TEST_DATA } from '../utils/constants';

test.describe('Google Login (Negative Flow)', () => {
  
  test('Test2 - GoogleInvalidLogin - Negative test', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);

    await test.step('Navigate to Trade Nation home page', async () => {
      await homePage.goToHome();
      await homePage.acceptCookies();
    });

    await test.step('Click on Sign up / Log in link', async () => {
      await homePage.clickLoginLink();
    });

    await test.step('Navigate to login page via "log in here" link', async () => {
      await loginPage.clickLogInHereLink();
    });

    await test.step('Click on Log in with Google button', async () => {
      await loginPage.clickGoogleLogin();
    });

    await test.step('Validate invalid Google credentials show error', async () => {
      const validationMessage = await loginPage.enterInvalidGoogleCredentials(
        TEST_DATA.INVALID_CREDENTIALS.email,
        TEST_DATA.INVALID_CREDENTIALS.password
      );
      
      console.log(`✓ Validation Message: ${validationMessage}`);
      
      expect(validationMessage, 'Validation message should be displayed').toBeTruthy();
      expect(validationMessage.length, 'Validation message should not be empty').toBeGreaterThan(0);
    });
  });
});
