import { Page, Locator, expect } from '@playwright/test'

export class HomePage {
  readonly page: Page
  readonly logoutButton: Locator
  readonly dashboardTitle: Locator

  constructor(page: Page) {
    this.page = page
    this.logoutButton = page.getByTestId('logout-button')
    this.dashboardTitle = page.getByTestId('dashboard-title')
  }


  async logout() {
    // Wait logout button visible
    await expect(this.logoutButton).toBeVisible({ timeout: 5000 })
    
    // Click logout button
    await this.logoutButton.click()

    // Wait login page to be visible
    await expect(this.page.getByTestId('login-button')).toBeVisible({ timeout: 5000 })
  }
}
