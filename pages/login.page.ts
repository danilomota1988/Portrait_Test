import { Page, Locator } from '@playwright/test'

export class LoginPage {
  readonly page: Page
  readonly emailInput: Locator
  readonly passwordInput: Locator
  readonly loginButton: Locator
  readonly errorMessage: Locator
  readonly passwordToggle: Locator
  readonly logoutButton: Locator
  
  constructor(page: Page) {
    this.page = page
    this.emailInput = page.getByTestId('email-input')
    this.passwordInput = page.getByTestId('password-input')
    this.loginButton = page.getByTestId('login-button')
    this.errorMessage = page.getByTestId('error-message')
    this.passwordToggle = page.getByTestId('password-toggle')
    this.logoutButton = page.getByTestId('logout-button')
  }

    async goto() {
    //wait login page to be visible  
    await this.page.goto('http://localhost:3000/login', { waitUntil: 'load' })
    await this.emailInput.waitFor({ state: 'visible', timeout: 5000 })
  }

  async login(email: string, password: string) {
    //login
    await this.emailInput.fill(email)
    await this.passwordInput.fill(password)
    await this.loginButton.click()
  }

  async password(email: string, password: string) {
    await this.emailInput.fill(email)
    await this.passwordInput.fill(password)
    await this.emailInput.click()
    await this.passwordToggle.click()
  }

  // TODO: Candidates should implement these methods
  async isPasswordVisible(): Promise<boolean> {
    // Implementation needed
    throw new Error('Method not implemented')
  }

  async togglePasswordVisibility() {
    // Implementation needed
    throw new Error('Method not implemented')
  }

  async getErrorMessage(): Promise<string> {
    // Implementation needed
    throw new Error('Method not implemented')
  }
}