import { test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProductPage } from '../../pages/ProductsPage';

   test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.login('standard_user', 'secret_sauce');
});

test('ProductPage', async ({ page }) => {

    const product = new ProductPage(page);

    await product.sortlowtohigh()
    await product.verifyFirstProductHasLowestPrice()
    await product.addproduct()
    await product.check_cart_count()
    await product.gotocart()

})