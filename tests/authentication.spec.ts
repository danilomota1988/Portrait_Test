import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/login.page'
import { HomePage } from '@/pages/home.page'

test.describe('Login Functionality', () => {
  test('should successfully login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page)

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
  })

  test('should show error message with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page)

    await loginPage.goto()
    await loginPage.login('invalid@test.com', 'wrongpassword')

    // Verify error message is displayed
    await expect(loginPage.errorMessage).toBeVisible()
    await expect(loginPage.errorMessage).toContainText('Invalid email or password')
  })

  test('should show error message submitting empty fields', async ({ page }) => {
    const loginPage = new LoginPage(page)

    await loginPage.goto()
    await loginPage.login('', '')

    // Verify error message is displayed
    await expect(page.locator('input[type="email"]')).toHaveJSProperty('validationMessage', 'Please fill out this field.')
  })

  test('Login with invalid format e-mail without @', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.login('teste', 'Admin123!')
    // Verify error message is displayed
    await expect(page.locator('input[type="email"]')).toHaveJSProperty('validationMessage', "Please include an '@' in the email address. 'teste' is missing an '@'.")
  })

  test('Password visibility', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.password('teste@', 'Admin123!')
    // Verify password is visible
    await expect(page.locator('input[type="text"]')).toHaveValue('Admin123!')
  })

  test('Login with invalid format e-mail', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.login('teste@', 'Admin123!')
    // Verify error message is displayed
    await expect(page.locator('input[type="email"]')).toHaveJSProperty('validationMessage', "Please enter a part following '@'. 'teste@' is incomplete.")
  })

  test('Logout successfully', async ({ page }) => {
    const loginPage = new LoginPage(page)
    const homePage = new HomePage(page)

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

    // ogout
    await homePage.logout()

    // Validate login page
    await expect(page.getByTestId('login-button')).toBeVisible()
  })

})