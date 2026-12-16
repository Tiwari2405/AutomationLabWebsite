# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TS_05CartFunctionality.spec.ts >> Verify total amount of the products in cart
- Location: tests\TS_05CartFunctionality.spec.ts:66:6

# Error details

```
Error: locator.click: Target page, context or browser has been closed
```

# Test source

```ts
  1  | import {Page, Locator} from "@playwright/test";
  2  | 
  3  | export class ProductCategoryPage{
  4  | 
  5  |     readonly page: Page;
  6  |     
  7  |     readonly categoryCount: Locator;
  8  |     readonly mensFashion: Locator;
  9  |     readonly womenFashion: Locator;
  10 |     readonly kidsFashion: Locator;
  11 |     readonly elctronicItems: Locator;
  12 |     readonly logoutBtn: Locator;
  13 | 
  14 |     constructor (page:Page){
  15 | 
  16 |         this.page = page;
  17 |         
  18 |         this.categoryCount = page.locator(".offer-text");
  19 |         this.mensFashion = page.locator("a[data-testid='shop-now-mens-wear']");
  20 |         this.womenFashion = page.locator("a[data-testid='shop-now-womens-wear']");
  21 |         this.kidsFashion = page.locator("a[data-testid='shop-now-kids-wear']");
  22 |         this.elctronicItems = page.locator("a[data-testid='shop-now-electronics']");
  23 |         this.logoutBtn = page.locator("#logoutBtn");
  24 |     }
  25 | 
  26 |     async getProductCategoryCount(){
  27 |         return await this.categoryCount.count();
  28 |     }
  29 |     
  30 |     async onClickMensFashion(){
> 31 |         await this.mensFashion.click();
     |                                ^ Error: locator.click: Target page, context or browser has been closed
  32 |     }
  33 | 
  34 |     async onClickLogOutBtn(){
  35 |         await this.logoutBtn.click();
  36 |     }
  37 | }
```