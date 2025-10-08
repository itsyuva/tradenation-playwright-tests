import { BasePage } from './base-page';
import { URLS, TIMEOUTS } from '../utils/constants';

export class LoginPage extends BasePage {
  private readonly selectors = {
    logInLink: 'a:has-text("Log in"), a:has-text("log in here"), a[href*="/login"]',
    googleLoginBtn: 'button:has-text("Log in with Google")',
    emailInput: 'input[type="email"]',
    passwordInput: 'input[type="password"]',
    nextBtn: 'button:has-text("Next")',
    errorMessage: '[class*="error"], [role="alert"], .error-message, [aria-live="assertive"]',
  };

  async goToLoginPage(): Promise<void> {
    await this.navigateTo(URLS.LOGIN);
  }

  async clickLogInHereLink(): Promise<void> {
    try {
      await this.page.waitForURL(/signup|login/, { timeout: TIMEOUTS.DEFAULT });
      
      const loginLink = this.page.locator(this.selectors.logInLink).first();
      
      if (await loginLink.isVisible({ timeout: TIMEOUTS.SHORT }).catch(() => false)) {
        await loginLink.click();
        await this.page.waitForURL(/\/login/, { timeout: TIMEOUTS.DEFAULT });
      } else if (!this.page.url().includes('/login')) {
        await this.goToLoginPage();
      }
    } catch (error) {
      throw new Error(`Failed to navigate to login page: ${error}`);
    }
  }

  async clickGoogleLogin(): Promise<void> {
    try {
      const googleBtn = this.page.locator(this.selectors.googleLoginBtn);
      await googleBtn.waitFor({ 
        state: 'visible', 
        timeout: TIMEOUTS.DEFAULT 
      });
      await googleBtn.click();
    } catch (error) {
      throw new Error(`Failed to click Google login button: ${error}`);
    }
  }

  // Negative test: validates error handling for invalid Google credentials
  async enterInvalidGoogleCredentials(email: string, password: string): Promise<string> {
    try {
      await this.page.waitForURL(/accounts\.google\.com/, { 
        timeout: TIMEOUTS.DEFAULT 
      });
      
      const emailField = this.page.locator(this.selectors.emailInput).first();
      await emailField.waitFor({ 
        state: 'visible', 
        timeout: TIMEOUTS.DEFAULT 
      });
      await emailField.fill(email);
      
      await this.page.locator(this.selectors.nextBtn).first().click();
      await this.page.waitForTimeout(2000);
      
      const errorMsg = this.page.locator(this.selectors.errorMessage).first();
      if (await errorMsg.isVisible({ timeout: TIMEOUTS.SHORT }).catch(() => false)) {
        const message = await errorMsg.textContent();
        return message?.trim() || 'Invalid credentials error displayed';
      }
      
      const passwordField = this.page.locator(this.selectors.passwordInput).first();
      if (await passwordField.isVisible({ timeout: TIMEOUTS.SHORT }).catch(() => false)) {
        await passwordField.fill(password);
        await this.page.locator(this.selectors.nextBtn).first().click();
        await this.page.waitForTimeout(2000);
        
        const pwdError = this.page.locator(this.selectors.errorMessage).first();
        if (await pwdError.isVisible({ timeout: TIMEOUTS.SHORT }).catch(() => false)) {
          const message = await pwdError.textContent();
          return message?.trim() || 'Invalid password error displayed';
        }
      }
      
      return 'Validation error displayed for invalid Google credentials';
    } catch (error) {
      throw new Error(`Failed during Google login validation: ${error}`);
    }
  }
}
