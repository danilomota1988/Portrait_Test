import { Page, Locator, expect } from '@playwright/test'

export class NewProductsPage {
  readonly page: Page
  readonly skuField: Locator
  readonly nameField: Locator
  readonly descriptionField: Locator
  readonly categoryField: Locator
  readonly priceField: Locator
  readonly stockField: Locator
  readonly lowstockField: Locator
  readonly cancelButton: Locator
  readonly saveButton: Locator
    
  constructor(page: Page) {
    this.page = page
    this.skuField = page.getByTestId('sku-input')
    this.nameField = page.getByTestId('name-input')
    this.descriptionField = page.getByTestId('description-input')
    this.categoryField = page.getByTestId('category-input')
    this.priceField = page.getByTestId('price-input')
    this.stockField = page.getByTestId('stock-input')
    this.lowstockField = page.getByTestId('threshold-input')
    this.cancelButton = page.getByTestId('cancel-button')
    this.saveButton = page.getByTestId('save-button')

  }

  async newProduct(sku: string, name: string, description: string, category: string, price: number, stock: number, lowstock: number) {
    //Creating new product
    await this.skuField.fill(sku)
    await this.nameField.fill(name)
    await this.descriptionField.fill(description)
    await this.categoryField.selectOption(category)
    await this.priceField.fill(price.toString())
    await this.stockField.fill(stock.toString())
    await this.lowstockField.fill(lowstock.toString())
    await this.saveButton.click()
  }

 }
