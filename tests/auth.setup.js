import { test as setup, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { GaragePage } from '../pages/GaragePage.js';

const authFile = 'playwright/.auth/user.json';

setup('Authenticate user', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const garagePage = new GaragePage(page);

    await homePage.open();
    await homePage.clickSignIn();

    await expect(loginPage.heading).toBeVisible();

    await loginPage.login(
        process.env.USER_EMAIL,
        process.env.USER_PASSWORD
    );

    await expect(page).toHaveURL(/\/panel\/garage/);
    await expect(garagePage.heading).toBeVisible();

    await page.context().storageState({ path: authFile });
});