const { test, expect } = require('@playwright/test');

const invalidLoginData = [
    {
        username: 'WrongUser',
        password: 'admin123',
        scenario: 'Invalid username'
    },
    {
        username: 'Admin',
        password: 'wrong123',
        scenario: 'Invalid password'
    },
    {
        username: 'WrongUser',
        password: 'wrong123',
        scenario: 'Invalid username and password'
    }
];

test.describe('Data Driven Login Tests', () => {

    for (const data of invalidLoginData) {

        test(`Validate ${data.scenario}`, async ({ page }) => {

            await page.goto('/web/index.php/auth/login');

            await page.locator('input[name="username"]').fill(data.username);

            await page.locator('input[name="password"]').fill(data.password);

            await page.locator('button[type="submit"]').click();

            await expect(
                page.getByText('Invalid credentials')
            ).toBeVisible();

        });

    }

});