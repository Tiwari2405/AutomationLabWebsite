# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TS_05CartFunctionality.spec.ts >> Verify product name added in the cart is same
- Location: tests\TS_05CartFunctionality.spec.ts:22:6

# Error details

```
Error: locator.innerText: Target page, context or browser has been closed
Call log:
  - waiting for locator('.align-left').first()

```

# Test source

```ts
  1  | import {Page, Locator} from "@playwright/test";
  2  | 
  3  | export class CartPage{
  4  | 
  5  |     readonly page: Page;
  6  | 
  7  |     readonly prodNamesInCart: Locator;
  8  |     readonly prodCountInCart: Locator;
  9  |     readonly prodPrices: Locator;
  10 |     readonly prodQuantity: Locator;
  11 |     readonly prodTotalPrice: Locator;
  12 |     readonly prodDeleteBtn: Locator;
  13 |     readonly checkOutBtn: Locator;
  14 |     readonly cartTotalPrice: Locator;
  15 | 
  16 | 
  17 |     constructor(page: Page){
  18 | 
  19 |         this.page = page;
  20 | 
  21 |         this.prodCountInCart = page.locator(".align-left");
  22 |         this.prodPrices = page.locator("[data-testid^= 'cart-item-price']");
  23 |         this.prodNamesInCart = page.locator(".align-left");
  24 |         this.prodQuantity = page.locator("[data-testid^= 'cart-qty']");
  25 |         this.prodTotalPrice = page.locator("[data-testid^= 'cart-item-total']");
  26 |         this.prodDeleteBtn = page.locator("[data-testid^= 'cart-remove']");
  27 |         this.checkOutBtn = page.locator("#checkoutBtn");
  28 |         this.cartTotalPrice = page.getByTestId("cart-total");
  29 |     }
  30 | 
  31 |     async productCountOnCartPage(){
  32 |         return await this.prodCountInCart.count();
  33 |     }
  34 | 
  35 |     async getFirstProductName(){
> 36 |         await this.prodNamesInCart.nth(0).innerText();
     |                                           ^ Error: locator.innerText: Target page, context or browser has been closed
  37 |     }
  38 | 
  39 |     async getSecondProductName(){
  40 |         await this.prodNamesInCart.nth(1).innerText();
  41 |     }
  42 | }
```