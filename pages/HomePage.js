export class HomePage {
    constructor(page) {
        this.page = page;
        this.signUpButton = page.getByRole('button', { name: 'Sign up' });
    }

    async open() {
        await this.page.goto('/');
    }

    async clickSignUp() {
        await this.signUpButton.click();
    }
}