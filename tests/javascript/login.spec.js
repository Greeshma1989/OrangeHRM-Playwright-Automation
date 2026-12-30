
const { test, expect } = require('@playwright/test');

test.describe('Verify OrangeHRM login page', () => {



    test.beforeEach(async ({ page }) => {

        // Open OrangeHRM application
        await page.goto('/');
    });

    test('LOGIN_001 - Valid login', async ({ page }) => {
        const username = 'Admin';
        const password = 'admin123';
        await page.getByPlaceholder('Username').fill(username);
        await page.getByPlaceholder('Password').fill(password);


        // Verify page title
        await expect(page).toHaveTitle(/OrangeHRM/);

        // Step 4: Click login
        await page.getByRole('button', { name: 'Login' }).click();

        // Step 5: Verify dashboard
        await expect(
            page.getByRole('heading', { name: 'Dashboard' })
        ).toBeVisible();


    });
    test('LOGIN_002 - Invalid password', async ({ page }) => {

        await page.locator('input[name="username"]').fill('Admin');

        await page.locator('input[name="password"]').fill('wrong123');

        await page.locator('button[type="submit"]').click();

        await expect(page.getByText('Invalid credentials')).toBeVisible();

    });

});