import { test, expect } from '../fixtures/userGaragePage.js';

test('Authorized user can open Garage page', async ({ userGaragePage }) => {
    await expect(userGaragePage.page).toHaveURL(/\/panel\/garage/);
    await expect(userGaragePage.heading).toBeVisible();
    await expect(userGaragePage.addCarButton).toBeVisible();
});