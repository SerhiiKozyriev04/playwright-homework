
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: 'Sign up' }).click();

    await expect(page.getByRole('heading', {
        name: 'Registration'
    })).toBeVisible();
});

test('Successful registration with valid data', async ({ page }) => {
    await page.locator('#signupName').fill('John');
    await page.locator('input[id="signupLastName"]').fill('Smith');

    await expect(page.locator('#signupName')).toHaveValue('John');
    await expect(page.locator('input[id="signupLastName"]')).toHaveValue('Smith');

    const email = `aqa-${Date.now()}@test.com`;
    await page.locator('#signupEmail').fill(email);
    await expect(page.locator('#signupEmail')).toHaveValue(email);

    const password = 'Test1234';
    await page.locator('#signupPassword').fill(password);
    await expect(page.locator('#signupPassword')).toHaveValue(password);

    await page.locator('#signupRepeatPassword').fill(password);
    await expect(page.locator('#signupRepeatPassword')).toHaveValue(password);

    await expect(page.locator('.modal-footer > button.btn-primary')).toBeEnabled();
    await page.locator('.modal-footer > button.btn-primary').click();

    await expect(page).toHaveURL(/garage/);
});

test('Registration with empty Name', async({page})=>{
    await page.locator('#signupName').click();
    await page.locator('#signupName').blur();

    await expect(page.getByText('Name required', {
    exact: true
    })).toBeVisible();
});

test('Registration with empty Last name', async({page})=>{
    await page.locator('input[id="signupLastName"]').click();
    await page.locator('input[id="signupLastName"]').blur();

    await expect(page.getByText('Last name required', {
    exact: true
    })).toBeVisible();

});

test('Registration with invalid Email', async({page})=>{
    await page.locator('#signupEmail').fill("123");
    await page.locator('#signupEmail').blur();

    await expect(page.getByText('Email is incorrect', {
    exact: true
    })).toBeVisible();

});

test('Registration with invalid Password', async({page})=>{
    await page.locator('#signupPassword').fill("Test1");
    await page.locator('#signupPassword').blur();

    await expect(page.getByText
        ('Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter', {
    exact: true
    })).toBeVisible();

});

test('Registration with mismatched passwords', async({page})=>{
    await page.locator('#signupPassword').fill("Test1234");
    await page.locator('#signupRepeatPassword').fill("Test1235");
    await page.locator('#signupRepeatPassword').blur();

    await expect(page.getByText
        ('Passwords do not match', {
    exact: true
    })).toBeVisible();

});