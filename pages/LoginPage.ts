
import { $, browser } from '@wdio/globals';

class LoginPage {

    private get usernameInput() {
        return $('#user-name');
    }

    private get passwordInput() {
        return $('#password');
    }

    private get loginButton() {
        return $('#login-button');
    }

    async open(): Promise<void> {
        await browser.url('https://www.saucedemo.com');
    }

    async login(username: string, password: string): Promise<void> {
        await this.usernameInput.setValue(username);
        await this.passwordInput.setValue(password);
        await this.loginButton.click();
    }
}

export default new LoginPage();
