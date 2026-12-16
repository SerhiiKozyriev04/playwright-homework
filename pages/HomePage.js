export class HomePage {
    constructor(page) {
        this.page = page;
        this.signUpButton = page.getByRole('button', { name: 'Sign up' });
        this.signInButton = page.getByRole('button', { name: 'Sign In' });
    }

    async open() {
        await this.page.goto('/');
    }

    async clickSignUp() {
        await this.signUpButton.click();
    }

    async clickSignIn() {
        await this.signInButton.click();
    }
}