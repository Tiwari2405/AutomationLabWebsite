import {Page, Locator} from "@playwright/test";

export class HomePage {

    readonly page: Page;

    readonly registerBtn: Locator;
    readonly loginEmail: Locator;
    readonly loginPassword: Locator;
    readonly rememberMeCheckBox: Locator;
    readonly loginBtn: Locator;
    readonly loginSuccess: Locator;
    readonly emailError: Locator;
    readonly passError: Locator;
    readonly loginFailureMsg: Locator;

    constructor(page: Page){
        this.page = page;

        this.registerBtn = page.locator("#registerLink");
        this.loginEmail = page.locator("#email");
        this.loginPassword = page.locator("#password");
        this.rememberMeCheckBox = page.locator("#rememberMe");
        this.loginBtn = page.locator("#loginBtn");
        this.loginSuccess = page.locator("h3[data-testid='category-title-men']"); 
        this.emailError = page.locator("#emailerror");
        this.passError = page.locator("#passerror");
        this.loginFailureMsg = page.locator("#errorMsg");
    }

    async onClickRegisterLink(){
        return await this.registerBtn.click();
    }

    async setEmail(email: string){
        return await this.loginEmail.fill(email);
    }

    async setPassword(pass: string){
        return await this.loginPassword.fill(pass);
    }

    async onClickLoginBtn(){
        return await this.loginBtn.click();
    }

    async getLoginSuccessMsg(){
        return await this.loginSuccess.textContent();
    }

    async getLoginFailureMsg(){
        return await this.loginFailureMsg.textContent() ||
        await this.emailError.textContent() ||
        await this.passError.textContent();
    }
}