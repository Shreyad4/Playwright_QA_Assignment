import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProductPage } from '../../pages/ProductsPage';
import { CheckoutPage } from '../../pages/CheckoutPage';

test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.login('standard_user', 'secret_sauce');
});

test.beforeEach(async ({ page }) => {
    const product = new ProductPage(page);
    await product.addproduct()
    await product.check_cart_count()
    await product.gotocart()
});

test('CheckoutPage', async ({ page }) => {

    const checkout = new CheckoutPage(page);

    await checkout.checkoutbutton()
    await checkout.fillthedetails('Shreya', 'D', '560037')
    await checkout.continuebutton()
    await checkout.finishbutton()

})