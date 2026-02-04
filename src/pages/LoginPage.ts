import { expect, Locator, Page } from "playwright/test";

export class LoginPage {
    readonly username: Locator;
    readonly password: Locator;
    readonly loginBtn: Locator;
    readonly alert: Locator;

    constructor(private readonly page: Page) {
        this.username = this.page.locator('#loginFrm_loginname');
        this.password = this.page.locator('#loginFrm_password');
        this.loginBtn = this.page.getByRole('button', {name: "Login"});
        this.alert = this.page.locator('.alert');
    }

    async openLoginPage(){
        // await this.page.goto('/index.php?rt=account/login')
        await this.page.goto('https://automationteststore.com/index.php?rt=account/login')
    }

    async checkErrorLogin(){
        await expect(this.alert).toContainText('Error: Incorrect login or password provided.');
    }

    async loginAs(username: string, password: string){
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginBtn.click();
    }

}