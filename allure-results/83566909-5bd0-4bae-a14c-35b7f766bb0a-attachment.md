# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TS_05CartFunctionality.spec.ts >> Verify add to cart functionality
- Location: tests\TS_05CartFunctionality.spec.ts:12:1

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

Expected: 2
Received: 0
```

# Page snapshot

```yaml
- generic [active] [ref=f3e1]:
  - banner [ref=f3e2]:
    - generic [ref=f3e3]:
      - link [ref=f3e4] [cursor=pointer]:
        - /url: shop.php
        - img "QA Automation Labs" [ref=f3e5]
      - button "Toggle navigation" [ref=f3e6] [cursor=pointer]: ☰
      - generic [ref=f3e7]:
        - generic [ref=f3e8]:
          - link "Cart" [ref=f3e9] [cursor=pointer]:
            - /url: cart.php
            - generic [ref=f3e10]: 
            - generic [ref=f3e11]: "0"
          - button "Logout" [ref=f3e12] [cursor=pointer]:
            - generic [ref=f3e13]: 
        - search [ref=f3e14]:
          - searchbox "Search" [ref=f3e15]
  - generic [ref=f3e17]:
    - navigation [ref=f3e19]:
      - link "Home" [ref=f3e20] [cursor=pointer]:
        - /url: https://shop.qaautomationlabs.com/
      - generic [ref=f3e21]: / Cart
    - link " Go To Back" [ref=f3e23] [cursor=pointer]:
      - /url: shop.php
      - generic [ref=f3e24]: 
      - text: Go To Back
  - generic [ref=f3e26]:
    - generic [ref=f3e28]:
      - generic [ref=f3e30]:
        - heading "Cart" [level=4] [ref=f3e31]
        - heading "" [level=4] [ref=f3e32]
      - generic [ref=f3e34]:
        - generic [ref=f3e35]:
          - heading "Total" [level=5] [ref=f3e36]
          - heading [level=5]
        - link "Proceed To Checkout" [ref=f3e37] [cursor=pointer]:
          - /url: checkout.php
    - generic [ref=f3e38]:
      - heading "Cart Summary" [level=5] [ref=f3e39]
      - table
```

# Test source

```ts
  1  | import {test, expect} from "../fixtures/pageFixture";
  2  | 
  3  | test.beforeEach("Login needed before each test", async({homePage,productCategoryPage,productListingPage})=>{
  4  |     await homePage.loginEmail.fill("demo@demo.com");
  5  |     await homePage.loginPassword.fill("demo");
  6  |     await homePage.onClickLoginBtn();
  7  |     await productCategoryPage.onClickMensFashion();
  8  |     await productListingPage.onClickFirstProduct();
  9  |     await productListingPage.onClickSecondProduct();
  10 | });
  11 | 
  12 | test("Verify add to cart functionality", async({productListingPage,cartPage})=>{
  13 | 
  14 |     await productListingPage.onClickCartLink();
  15 |     const actualCount = await cartPage.productCountOnCartPage();
  16 |     const expectedCount = 2;
  17 | 
> 18 |     expect(actualCount).toEqual(expectedCount);
     |                         ^ Error: expect(received).toEqual(expected) // deep equality
  19 | });
  20 | 
  21 | test("Verify product name added in the cart is same", async({productListingPage,cartPage})=>{
  22 | 
  23 |     const firstProd = await productListingPage.getFirstProductName();
  24 |     const secondProd = await productListingPage.getSecondProductName();
  25 | 
  26 |     await productListingPage.onClickCartLink();
  27 | 
  28 |     const firstProdOnCart = await cartPage.getFirstProductName();
  29 |     const secondProdOnCart = await cartPage.getSecondProductName();
  30 | 
  31 |     expect(firstProdOnCart).toEqual(firstProd);
  32 |     expect(secondProdOnCart).toEqual(secondProd);
  33 | });
```