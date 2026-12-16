# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TS_04ProductListing.spec.ts >> Verify filter by specific price range
- Location: tests\TS_04ProductListing.spec.ts:57:1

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
  4  | import {ProductCategoryPage} from "../pages/productCategoryPage";
  5  | import { ProductListingPage } from "../pages/productListingPage";
  6  | 
  7  | import dotenv from 'dotenv';
  8  | dotenv.config();
  9  | 
  10 | const URL = process.env.WEB_URL!;
  11 | 
  12 | type pageFixture = {
  13 |     homePage: HomePage;
  14 |     registerPage: RegistrationPage;
  15 |     productCategoryPage: ProductCategoryPage;
  16 |     productListingPage: ProductListingPage;
  17 | };
  18 | 
  19 | export const test = base.extend<pageFixture>({
  20 |     homePage: async({page}, use)=>{
> 21 |         await page.goto(URL);
     |                    ^ Error: page.goto: Target page, context or browser has been closed
  22 |         use(new HomePage(page));
  23 |     },
  24 | 
  25 |     registerPage: async({page}, use)=> {
  26 |         use(new RegistrationPage(page));
  27 |     },
  28 | 
  29 |     productCategoryPage: async({page}, use)=> {
  30 |         use(new ProductCategoryPage(page));
  31 |     },
  32 | 
  33 |     productListingPage: async({page}, use)=>{
  34 |         use(new ProductListingPage(page));
  35 |     }
  36 | });
  37 | 
  38 | export {expect} from "@playwright/test";
```