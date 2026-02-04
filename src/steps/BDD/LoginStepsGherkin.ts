import { Given, Then, When } from '@cucumber/cucumber'
import { LoginPage } from '../../pages/LoginPage';
import { CustomWorld } from '../../support/world';


    Given('I open login page', async function () {
        await this.get(LoginPage).openLoginPage();
    });

    When('I Login as {string} with {string}', async function (this: CustomWorld, username, password) {
        await this.get(LoginPage).loginAs(username, password);
    });

    Then('I Check Search Error Page', async function () {
        await this.get(LoginPage).checkErrorLogin();
    });
