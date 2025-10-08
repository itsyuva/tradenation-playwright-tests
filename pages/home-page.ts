import { BasePage } from './base-page';
import { URLS, TIMEOUTS } from '../utils/constants';

export class HomePage extends BasePage {
  private readonly selectors = {
    logo: 'a:has(img), nav a:first-child, a[href="/"]',
    loginLink: 'a:has-text("Sign up / Log in"), button:has-text("Sign up / Log in")',
  };

  async goToHome(): Promise<void> {
    await this.navigateTo(URLS.HOME);
  }

  async clickLogo(): Promise<void> {
    try {
      await this.page.waitForLoadState('domcontentloaded');
      
      const logoElement = this.page.locator(this.selectors.logo).first();
      await logoElement.waitFor({ 
        state: 'visible', 
        timeout: TIMEOUTS.DEFAULT 
      });
      await logoElement.click();
      
      await this.page.waitForLoadState('domcontentloaded');
    } catch (error) {
      throw new Error(`Failed to click logo: ${error}`);
    }
  }

  async clickLoginLink(): Promise<void> {
    try {
      const loginElement = this.page.locator(this.selectors.loginLink).first();
      await loginElement.waitFor({ 
        state: 'visible', 
        timeout: TIMEOUTS.DEFAULT 
      });
      await loginElement.click();
    } catch (error) {
      throw new Error(`Failed to click login link: ${error}`);
    }
  }
}
