export class RegistrationPage {
    constructor(page) {
        this.page = page;

        this.heading = page.getByRole('heading', {
            name: 'Registration'
        });

        this.nameInput = page.locator('#signupName');
        this.lastNameInput = page.locator('input[id="signupLastName"]');
        this.emailInput = page.locator('#signupEmail');
        this.passwordInput = page.locator('#signupPassword');
        this.repeatPasswordInput = page.locator('#signupRepeatPassword');
        this.registerButton = page.locator('.modal-footer > button.btn-primary');
    }

    async fillName(name) {
        await this.nameInput.fill(name);
    }

    async fillLastName(lastName) {
        await this.lastNameInput.fill(lastName);
    }

    async fillEmail(email) {
        await this.emailInput.fill(email);
    }

    async fillPassword(password) {
        await this.passwordInput.fill(password);
    }

    async fillRepeatPassword(password) {
        await this.repeatPasswordInput.fill(password);
    }

    async leaveNameEmpty() {
        await this.nameInput.click();
        await this.nameInput.blur();
    }

    async leaveLastNameEmpty() {
        await this.lastNameInput.click();
        await this.lastNameInput.blur();
    }

    async blurEmail() {
        await this.emailInput.blur();
    }

    async blurPassword() {
        await this.passwordInput.blur();
    }

    async blurRepeatPassword() {
        await this.repeatPasswordInput.blur();
    }

    async clickRegister() {
        await this.registerButton.click();
    }

    getErrorMessage(message) {
        return this.page.getByText(message, {
            exact: true
        });
    }
}