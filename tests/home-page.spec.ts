import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home-page';

test.describe('Trade Nation Home Page', () => {
  
  test('Test1 - TradeNationHomePage - Positive test', async ({ page }) => {
    const homePage = new HomePage(page);

    await test.step('Navigate to Trade Nation home page', async () => {
      await homePage.goToHome();
    });

    await test.step('Accept cookie consent', async () => {
      await homePage.acceptCookies();
    });

    await test.step('Click on Trade Nation logo', async () => {
      await homePage.clickLogo();
    });

    await test.step('Verify page title contains "Trade Nation"', async () => {
      const title = await homePage.getTitle();
      console.log(`✓ Current Page Title: ${title}`);
      expect(title, 'Page title should contain "Trade Nation"').toContain('Trade Nation');
    });
  });
});
