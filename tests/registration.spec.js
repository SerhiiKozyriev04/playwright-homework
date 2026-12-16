import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { RegistrationPage } from '../pages/RegistrationPage.js';

let homePage;
let registrationPage;

test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    registrationPage = new RegistrationPage(page);

    await homePage.open();
    await homePage.clickSignUp();

    await expect(registrationPage.heading).toBeVisible();
});

test('Successful registration with valid data', async ({ page }) => {
    await registrationPage.fillName('John');
    await registrationPage.fillLastName('Smith');

    await expect(registrationPage.nameInput).toHaveValue('John');
    await expect(registrationPage.lastNameInput).toHaveValue('Smith');

    const email = `aqa-${Date.now()}@test.com`;
    await registrationPage.fillEmail(email);
    await expect(registrationPage.emailInput).toHaveValue(email);

    const password = 'Test1234';
    await registrationPage.fillPassword(password);
    await expect(registrationPage.passwordInput).toHaveValue(password);

    await registrationPage.fillRepeatPassword(password);
    await expect(registrationPage.repeatPasswordInput).toHaveValue(password);

    await expect(registrationPage.registerButton).toBeEnabled();
    await registrationPage.clickRegister();

    await expect(page).toHaveURL(/garage/);
});

test('Registration with empty Name', async () => {
    await registrationPage.leaveNameEmpty();

    await expect(
        registrationPage.getErrorMessage('Name required')
    ).toBeVisible();
});

test('Registration with empty Last name', async () => {
    await registrationPage.leaveLastNameEmpty();

    await expect(
        registrationPage.getErrorMessage('Last name required')
    ).toBeVisible();
});

test('Registration with invalid Email', async () => {
    await registrationPage.fillEmail('123');
    await registrationPage.blurEmail();

    await expect(
        registrationPage.getErrorMessage('Email is incorrect')
    ).toBeVisible();
});

test('Registration with invalid Password', async () => {
    await registrationPage.fillPassword('Test1');
    await registrationPage.blurPassword();

    await expect(
        registrationPage.getErrorMessage(
            'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
        )
    ).toBeVisible();
});

test('Registration with mismatched passwords', async () => {
    await registrationPage.fillPassword('Test1234');
    await registrationPage.fillRepeatPassword('Test1235');
    await registrationPage.blurRepeatPassword();

    await expect(
        registrationPage.getErrorMessage('Passwords do not match')
    ).toBeVisible();
});