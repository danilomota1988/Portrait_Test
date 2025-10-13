import { Page, Locator, expect } from '@playwright/test'

export class HomePage {
  readonly page: Page
  readonly logoutButton: Locator
  readonly dashboardTitle: Locator
  readonly productsButton: Locator

  constructor(page: Page) {
    this.page = page
    this.logoutButton = page.getByTestId('logout-button')
    this.dashboardTitle = page.getByTestId('dashboard-title')
    this.productsButton = page.getByTestId('nav-products')

  }

  async logout() {
    // Espera o botão de logout estar visível
    await expect(this.logoutButton).toBeVisible({ timeout: 5000 })

    // Clica no botão de logout
    await this.logoutButton.click()

    // Espera a página de login aparecer
    await expect(this.page.getByTestId('login-button')).toBeVisible({ timeout: 5000 })

  }

  async products() {
    await expect(this.productsButton).toBeVisible({ timeout: 5000 })
    await this.productsButton.click()

  }
}
