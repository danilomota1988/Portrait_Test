import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/login.page'
import { HomePage } from '@/pages/home.page'
import { ProductsPage } from '../pages/products.page'
import { NewProductsPage } from '../pages/newproducts.page'
import { devNull } from 'os'
import { searchProducts } from '@/app/lib/products'


test.describe('Product Functionality', () => {
  test('Creating new product', async ({ page }) => {
    const loginPage = new LoginPage(page)
    const homePage = new HomePage(page)
    const productsPage = new ProductsPage(page)
    const newProductsPage = new NewProductsPage(page)

    // Navigate to login page
    await loginPage.goto()

    // Verify login page is loaded
    await expect(loginPage.emailInput).toBeVisible()
    await expect(loginPage.passwordInput).toBeVisible()

    // Perform login
    await loginPage.login('admin@test.com', 'Admin123!')

    // Verify successful login by checking navigation to dashboard
    await page.waitForURL('http://localhost:3000/dashboard')
    await expect(page.getByTestId('dashboard-title')).toContainText('Dashboard')

    // Acessing products page
    await homePage.products()

    // Validating Products page
    await page.waitForURL('http://localhost:3000/products')
    await expect(page.getByTestId('products-title')).toContainText('Products')

    // Acessing new product page
    await productsPage.addProduct()

    // Validating New Products page
    await page.waitForURL('http://localhost:3000/products/new')
    await expect(page.getByTestId('new-product-title')).toContainText('Add New Product')

    // Adding a new product
    await newProductsPage.newProduct('HEA-001', 'Headset Bluetooth', 'JBJ Bluetooth headset 155', 'Accessories', 99.99, 10, 5)

    // Validating new product
    await productsPage.validateNewProduct()
    //await page.waitForTimeout(5000)
  })

  test('Validate form field requirements', async ({ page }) => {
    const loginPage = new LoginPage(page)
    const homePage = new HomePage(page)
    const productsPage = new ProductsPage(page)
    const newProductsPage = new NewProductsPage(page)

    
    // Navigate to login page
    await loginPage.goto()

    // Verify login page is loaded
    await expect(loginPage.emailInput).toBeVisible()
    await expect(loginPage.passwordInput).toBeVisible()

    // Perform login
    await loginPage.login('admin@test.com', 'Admin123!')

    // Verify successful login by checking navigation to dashboard
    await page.waitForURL('http://localhost:3000/dashboard')
    await expect(page.getByTestId('dashboard-title')).toContainText('Dashboard')

    // Acessing products page
    await homePage.products()

    // Validating Products page
    await page.waitForURL('http://localhost:3000/products')
    await expect(page.getByTestId('products-title')).toContainText('Products')

    // Acessing new product page
    await productsPage.addProduct()

    // Validating New Products page
    await page.waitForURL('http://localhost:3000/products/new')
    await expect(page.getByTestId('new-product-title')).toContainText('Add New Product')
 
    // Validating new product SKU requirements
    await newProductsPage.newProduct('', 'Headset Bluetooth', 'JBJ Bluetooth headset 155', 'Accessories', 99.99, 10, 5)
    await expect(page.getByText('SKU is required')).toBeVisible()

    // Validating new product Name requirements
    await newProductsPage.newProduct('HEA-001', '', 'JBJ Bluetooth headset 155', 'Accessories', 99.99, 10, 5)
    await expect(page.getByText('Name is required')).toBeVisible()

    // Validating negative price
    await newProductsPage.newProduct('HEA-001', 'Headset Bluetooth', 'JBJ Bluetooth headset 155', 'Accessories', -99.99, 10, 5)
    await expect(page.getByText('Price must be greater than 0')).toBeVisible()

    await page.waitForTimeout(10000)
  })

   test('Search for product', async ({ page }) => {
    const loginPage = new LoginPage(page)
    const homePage = new HomePage(page)
    const productsPage = new ProductsPage(page)
    
    // Navigate to login page
    await loginPage.goto()

    // Verify login page is loaded
    await expect(loginPage.emailInput).toBeVisible()
    await expect(loginPage.passwordInput).toBeVisible()

    // Perform login
    await loginPage.login('admin@test.com', 'Admin123!')

    // Verify successful login by checking navigation to dashboard
    await page.waitForURL('http://localhost:3000/dashboard')
    await expect(page.getByTestId('dashboard-title')).toContainText('Dashboard')

    // Acessing products page
    await homePage.products()

    // Validating Products page
    await page.waitForURL('http://localhost:3000/products')
    await expect(page.getByTestId('products-title')).toContainText('Products')

    await productsPage.searchProduct('LAP-001')
    await expect(productsPage.row1Field).toHaveText(/LAP-001/)


  })

    test.only('Deleting product', async ({ page }) => {
    const loginPage = new LoginPage(page)
    const homePage = new HomePage(page)
    const productsPage = new ProductsPage(page)
    
    // Navigate to login page
    await loginPage.goto()

    // Verify login page is loaded
    await expect(loginPage.emailInput).toBeVisible()
    await expect(loginPage.passwordInput).toBeVisible()

    // Perform login
    await loginPage.login('admin@test.com', 'Admin123!')

    // Verify successful login by checking navigation to dashboard
    await page.waitForURL('http://localhost:3000/dashboard')
    await expect(page.getByTestId('dashboard-title')).toContainText('Dashboard')

    // Acessing products page
    await homePage.products()

    // Validating Products page
    await page.waitForURL('http://localhost:3000/products')
    await expect(page.getByTestId('products-title')).toContainText('Products')

    await productsPage.searchProduct('MOU-002')
    await expect(productsPage.row2Field).toHaveText(/MOU-002/)

    await productsPage.deleteProduct()
    await expect(productsPage.noProductsText).toHaveText('No products found')
    //await page.waitForTimeout(10000)

    })
})