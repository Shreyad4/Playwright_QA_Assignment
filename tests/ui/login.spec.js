import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('LoginPage', async ({ page }) => {

    const Login = new LoginPage(page)
    await Login.gotoLoginPage()
    await Login.login('standard_user', 'secret_sauce')
})

