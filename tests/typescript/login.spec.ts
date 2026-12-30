
import { test, expect } from '@playwright/test';

test('Verify OrangeHRM login using TypeScript', async ({ page }) => {

    // Step 1: Navigate to OrangeHRM
    await page.goto('/');

    // Step 2: Enter username
    await page.getByPlaceholder('Username').fill('Admin');

    // Step 3: Enter password
    await page.getByPlaceholder('Password').fill('admin123');

    // Step 4: Click login button
    await page.getByRole('button', { name: 'Login' }).click();

    // Step 5: Verify dashboard
    await expect(
        page.getByRole('heading', { name: 'Dashboard' })
    ).toBeVisible();

});
