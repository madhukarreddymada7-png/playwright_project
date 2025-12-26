import {test, expect} from '@playwright/test';
import LoginPage from'../../pages/LoginPage.js';
import users from '../../fixtures/users.json';

test.describe('Login Tests', () => {

    test('Valid Login Test', async ({page}) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(users.valid.username, users.valid.password);
        await expect(page).toHaveURL(/inventory.html/);
    });

    test('Invalid Login Test', async ({page}) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(users.invalid.username, users.invalid.password);
        await expect(loginPage.getErrorMessage()).toContainText('Epic sadface: Username and password do not match');
    });

});