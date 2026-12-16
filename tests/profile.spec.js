import { test, expect } from '../fixtures/userGaragePage.js';
import { ProfilePage } from '../pages/ProfilePage.js';

test('Should display mocked user profile data', async ({ page }) => {
    const profilePage = new ProfilePage(page);

    const mockedName = 'Peter';
    const mockedLastName = 'Parker';

    await page.route('**/api/users/profile', async (route) => {
        const response = await route.fetch();
        const body = await response.json();

        body.data.name = mockedName;
        body.data.lastName = mockedLastName;

        await route.fulfill({
            response,
            json: body
        });
    });

    await profilePage.open();

    await expect(profilePage.heading).toBeVisible();

    await expect(
        profilePage.getFullName(mockedName, mockedLastName)
    ).toBeVisible();

    await expect(
        profilePage.getFullName('John', 'Smith')
    ).not.toBeVisible();
});