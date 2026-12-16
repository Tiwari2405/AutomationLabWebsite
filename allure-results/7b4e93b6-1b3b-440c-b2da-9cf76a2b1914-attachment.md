# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TS_02Login.spec.ts >> Data Driven Login For Valid email with invalid pass! [row 3] @datadriven @master @web
- Location: tests\TS_02Login.spec.ts:20:5

# Error details

```
Error: page.goto: net::ERR_NAME_NOT_RESOLVED at https://shop.qaautomationlabs.com/index.php
Call log:
  - navigating to "https://shop.qaautomationlabs.com/index.php", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e6]:
    - heading "This site can’t be reached" [level=1] [ref=e7]
    - paragraph [ref=e8]:
      - strong [ref=e9]: shop.qaautomationlabs.com
      - text: ’s DNS address could not be found. Diagnosing the problem.
    - generic [ref=e10]:
      - paragraph
      - list [ref=e11]:
        - listitem [ref=e12]:
          - link "Try running Windows Network Diagnostics" [ref=e13] [cursor=pointer]:
            - /url: javascript:diagnoseErrors()
          - text: .
    - generic [ref=e14]: DNS_PROBE_STARTED
  - button "Reload" [ref=e17] [cursor=pointer]
```

# Test source

```ts
  1  | import {test as base} from "@playwright/test";
  2  | import { HomePage } from "../pages/homePage";
  3  | import { RegistrationPage } from "../pages/registrationPage";
  4  | import { ProductCategoryPage } from "../pages/productCategoryPage";
  5  | import { ProductListingPage } from "../pages/productListingPage";
  6  | import { CartPage } from "../pages/cartPage";
  7  | import { CheckOutPage } from "../pages/checkOutPage";
  8  | 
  9  | import dotenv from 'dotenv';
  10 | dotenv.config();
  11 | 
  12 | const URL = process.env.WEB_URL!;
  13 | 
  14 | type pageFixture = {
  15 |     homePage: HomePage;
  16 |     registerPage: RegistrationPage;
  17 |     productCategoryPage: ProductCategoryPage;
  18 |     productListingPage: ProductListingPage;
  19 |     cartPage: CartPage;
  20 |     checkOutPage: CheckOutPage;
  21 | };
  22 | 
  23 | export const test = base.extend<pageFixture>({
  24 |     homePage: async({page}, use)=>{
> 25 |         await page.goto(URL);
     |                    ^ Error: page.goto: net::ERR_NAME_NOT_RESOLVED at https://shop.qaautomationlabs.com/index.php
  26 |         use(new HomePage(page));
  27 |     },
  28 | 
  29 |     registerPage: async({page}, use)=> {
  30 |         use(new RegistrationPage(page));
  31 |     },
  32 | 
  33 |     productCategoryPage: async({page}, use)=> {
  34 |         use(new ProductCategoryPage(page));
  35 |     },
  36 | 
  37 |     productListingPage: async({page}, use)=>{
  38 |         use(new ProductListingPage(page));
  39 |     },
  40 | 
  41 |     cartPage: async({page}, use)=>{
  42 |         use(new CartPage(page));
  43 |     },
  44 | 
  45 |     checkOutPage: async({page}, use)=>{
  46 |         use(new CheckOutPage(page));
  47 |     }
  48 | });
  49 | 
  50 | export {expect} from "@playwright/test";
```