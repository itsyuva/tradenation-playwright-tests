import { Page } from '@playwright/test';
import { TIMEOUTS } from '../utils/constants';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateTo(url: string): Promise<void> {
    await this.page.goto(url, { 
      waitUntil: 'domcontentloaded',
      timeout: TIMEOUTS.NAVIGATION 
    });
  }

  async acceptCookies(): Promise<void> {
    try {
      const acceptBtn = this.page.locator(
        'button:has-text("Accept all cookies"), button:has-text("Accept All")'
      );
      
      if (await acceptBtn.isVisible({ timeout: TIMEOUTS.SHORT }).catch(() => false)) {
        await acceptBtn.click();
        await this.page.waitForTimeout(1000);
      }
    } catch (error) {
      console.log('Cookie banner not found or already accepted');
    }
  }

  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  async waitForElement(selector: string, timeout: number = TIMEOUTS.DEFAULT): Promise<void> {
    await this.page.locator(selector).first().waitFor({ 
      state: 'visible', 
      timeout 
    });
  }
}
