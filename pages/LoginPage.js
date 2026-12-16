export class LoginPage {
    constructor(page) {
        this.page = page;

        this.heading = page.getByRole('heading', {
            name: 'Log in'
        });

        this.emailInput = page.getByLabel('Email', { exact: true });
        this.passwordInput = page.getByLabel('Password', { exact: true });
        this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
    }

    async fillEmail(email) {
        await this.emailInput.fill(email);
    }

    async fillPassword(password) {
        await this.passwordInput.fill(password);
    }

    async clickLogin() {
        await this.loginButton.click();
    }

    async login(email, password) {
        await this.fillEmail(email);
        await this.fillPassword(password);
        await this.clickLogin();
    }
}