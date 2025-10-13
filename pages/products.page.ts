import { Page, Locator, expect } from '@playwright/test'

export class ProductsPage {
  readonly page: Page
  readonly addButton: Locator
  readonly productsTitle: Locator
  readonly productsTable: Locator
  readonly searchField: Locator
  readonly row1Field: Locator
  readonly row2Field: Locator
  readonly deleteProduct2Button: Locator
  readonly confirmDeleteProductButton: Locator
  readonly noProductsText: Locator

  constructor(page: Page) {
    this.page = page
    this.addButton = page.getByTestId('add-product-button')
    this.productsTitle = page.getByTestId('products-title')
    this.productsTable = page.getByTestId('products-table')
    this.searchField = page.getByTestId('search-input')
    this.row1Field = page.getByTestId('product-row-1')
    this.row2Field = page.getByTestId('product-row-2')
    this.deleteProduct2Button = page.getByTestId('delete-product-2')
    this.confirmDeleteProductButton = page.getByTestId('confirm-delete-button') 
    this.noProductsText = page.getByTestId('no-products-message') 

  }

  async addProduct() {
    // Wait logout button visible
    await expect(this.addButton).toBeVisible({ timeout: 5000 })
    
    // Click logout button
    await this.addButton.click()

    // Wait login page to be visible
    await expect(this.page.getByTestId('new-product-title')).toBeVisible({ timeout: 5000 })
  }

  async validateNewProduct() {
    // Validating new product created
    await expect(this.productsTitle).toHaveText('Products')
    await expect(this.productsTable).toHaveText(/HEA-001/)

  }

  async searchProduct(sku: string) {
    //Searching product
    await this.searchField.fill(sku)
  }

  async deleteProduct() {
    //Deleting product
    await this.deleteProduct2Button.click()
    await this.confirmDeleteProductButton.click()

  }
}
