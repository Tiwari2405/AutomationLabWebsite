# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TS_01Registration.spec.ts >> Verify with missing first name [row3] @datadriven @master @web
- Location: tests\TS_01Registration.spec.ts:27:5

# Error details

```
Error: page.goto: Target page, context or browser has been closed
Call log:
  - navigating to "https://shop.qaautomationlabs.com/index.php", waiting until "load"

```

# Test source

```ts
  1  | import {test as base} from "@playwright/test";
  2  | import { HomePage } from "../pages/homePage";
  3  | import { RegistrationPage } from "../pages/registrationPage";
  4  | 
  5  | import dotenv from 'dotenv';
  6  | dotenv.config();
  7  | 
  8  | const URL = process.env.WEB_URL!;
  9  | 
  10 | type pageFixture = {
  11 |     homePage: HomePage;
  12 |     registerPage: RegistrationPage;
  13 | };
  14 | 
  15 | export const test = base.extend<pageFixture>({
  16 |     homePage: async({page}, use)=>{
> 17 |         await page.goto(URL);
     |                    ^ Error: page.goto: Target page, context or browser has been closed
  18 |         use(new HomePage(page));
  19 |     },
  20 | 
  21 |     registerPage: async({page}, use)=> {
  22 |         use(new RegistrationPage(page));
  23 |     }
  24 | });
  25 | 
  26 | export {expect} from "@playwright/test";
```