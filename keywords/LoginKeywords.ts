
import LoginPage from '../pages/LoginPage.js';
import ProductsPage from '../pages/ProductsPage.js';

class LoginKeywords {

    async loginAs(username: string, password: string): Promise<void> {
        await LoginPage.open();
        await LoginPage.login(username, password);
    }

    async verifySuccessfulLogin(): Promise<void> {
        await ProductsPage.verifyProductsPage();
    }
}

export default new LoginKeywords();
