# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TS_04ProductListing.spec.ts >> Verify search with valid product name
- Location: tests\TS_04ProductListing.spec.ts:13:1

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for locator('#loginBtn')

```

# Test source

```ts
  1  | import {Page, Locator} from "@playwright/test";
  2  | 
  3  | export class HomePage {
  4  | 
  5  |     readonly page: Page;
  6  | 
  7  |     readonly registerBtn: Locator;
  8  |     readonly loginEmail: Locator;
  9  |     readonly loginPassword: Locator;
  10 |     readonly rememberMeCheckBox: Locator;
  11 |     readonly loginBtn: Locator;
  12 |     readonly loginSuccess: Locator;
  13 |     readonly emailError: Locator;
  14 |     readonly passError: Locator;
  15 |     readonly loginFailureMsg: Locator;
  16 | 
  17 |     constructor(page: Page){
  18 |         this.page = page;
  19 | 
  20 |         this.registerBtn = page.locator("#registerLink");
  21 |         this.loginEmail = page.locator("#email");
  22 |         this.loginPassword = page.locator("#password");
  23 |         this.rememberMeCheckBox = page.locator("#rememberMe");
  24 |         this.loginBtn = page.locator("#loginBtn");
  25 |         this.loginSuccess = page.locator("h3[data-testid='category-title-men']"); 
  26 |         this.emailError = page.locator("#emailerror");
  27 |         this.passError = page.locator("#passerror");
  28 |         this.loginFailureMsg = page.locator("#errorMsg");
  29 |     }
  30 | 
  31 |     async onClickRegisterLink(){
  32 |         return await this.registerBtn.click();
  33 |     }
  34 | 
  35 |     async setEmail(email: string){
  36 |         return await this.loginEmail.fill(email);
  37 |     }
  38 | 
  39 |     async setPassword(pass: string){
  40 |         return await this.loginPassword.fill(pass);
  41 |     }
  42 | 
  43 |     async onClickLoginBtn(){
> 44 |         return await this.loginBtn.click();
     |                                    ^ Error: locator.click: Target page, context or browser has been closed
  45 |     }
  46 | 
  47 |     async getLoginSuccessMsg(){
  48 |         return await this.loginSuccess.textContent();
  49 |     }
  50 | 
  51 |     async getLoginFailureMsg(){
  52 |         return await this.loginFailureMsg.textContent() ||
  53 |         await this.emailError.textContent() ||
  54 |         await this.passError.textContent();
  55 |     }
  56 | }
```