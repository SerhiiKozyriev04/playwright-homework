export class ProfilePage {
    constructor(page) {
        this.page = page;

        this.heading = page.getByRole('heading', {
            name: 'Profile',
            exact: true
        });

        this.editProfileButton = page.getByRole('button', {
            name: 'Edit profile'
        });
    }

    async open() {
        await this.page.goto('/panel/profile');
    }

    getFullName(name, lastName) {
        return this.page.getByText(`${name} ${lastName}`, {
            exact: true
        });
    }
}