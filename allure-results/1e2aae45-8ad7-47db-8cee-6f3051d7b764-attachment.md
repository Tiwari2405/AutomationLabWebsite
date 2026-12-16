# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TS_05CartFunctionality.spec.ts >> Verify the delete product from the cart
- Location: tests\TS_05CartFunctionality.spec.ts:58:6

# Error details

```
Error: expect(received).toBeFalsy()

Received: " White T-Shirt"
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
            - generic [ref=f3e11]: "1"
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
          - 'heading "Total: $500" [level=5] [ref=f3e37]'
        - link "Proceed To Checkout" [ref=f3e39] [cursor=pointer]:
          - /url: checkout.php
    - generic [ref=f3e40]:
      - heading "Cart Summary" [level=5] [ref=f3e41]
      - table [ref=f3e42]:
        - rowgroup [ref=f3e43]:
          - row [ref=f3e44]:
            - columnheader "Products" [ref=f3e45]
            - columnheader "Price" [ref=f3e46]
            - columnheader "Quantity" [ref=f3e47]
            - columnheader "Total" [ref=f3e48]
            - columnheader "Remove" [ref=f3e49]
        - rowgroup [ref=f3e50]:
          - row [ref=f3e51]:
            - cell [ref=f3e52]:
              - img "White T-Shirt" [ref=f3e53]
              - text: White T-Shirt
            - cell "$500" [ref=f3e54]
            - cell [ref=f3e55]:
              - spinbutton "Quantity for White T-Shirt" [ref=f3e56]: "1"
            - cell "$500" [ref=f3e57]
            - cell [ref=f3e58]:
              - button "Remove White T-Shirt from cart" [ref=f3e59] [cursor=pointer]:
                - generic [ref=f3e60]: 
  - paragraph [ref=f3e64]:
    - text: © 2026
    - link "QA Automation Labs" [ref=f3e65] [cursor=pointer]:
      - /url: "#"
    - text: . All Rights Reserved.
  - text: 
  - generic [ref=f3e66]:
    - button "Inspect locators" [ref=f3e67] [cursor=pointer]:
      - generic [ref=f3e68]: 
    - button "Toggle dark mode" [ref=f3e69] [cursor=pointer]:
      - generic [ref=f3e70]: 
    - button "Toggle challenge mode" [ref=f3e71] [cursor=pointer]:
      - generic [ref=f3e72]: 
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
  18 |     expect(actualCount).toEqual(expectedCount);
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
  34 | 
  35 | test("Verify product price and total price to be same",async({productListingPage,cartPage})=>{
  36 | 
  37 |     await productListingPage.onClickCartLink();
  38 | 
  39 |     const prodprice = await cartPage.getFirstProdPrice();
  40 |     const podTotalPrice = await cartPage.getTotalPriceOfFirst();
  41 | 
  42 |     expect(prodprice).toEqual(podTotalPrice);
  43 | });
  44 | 
  45 | test("Verify prices of the product when the qunatity is changed", async({productListingPage,cartPage})=>{
  46 | 
  47 |     await productListingPage.onClickCartLink();
  48 |     const initalPrice = await cartPage.getTotalPriceOfFirst();
  49 | 
  50 |     await cartPage.productQuantityIncreased("2");
  51 | 
  52 |     const priceAfterQtyIncreased = initalPrice*2;
  53 |     const actualPriceAfterQtyIncreased = await cartPage.checkPriceisDoubled();
  54 | 
  55 |     expect(actualPriceAfterQtyIncreased).toEqual(priceAfterQtyIncreased);
  56 | });
  57 | 
  58 | test.only("Verify the delete product from the cart", async({productListingPage,cartPage})=>{
  59 | 
  60 |     await productListingPage.onClickCartLink();
  61 |     await cartPage.onClickDeleteFirstProd();
  62 | 
> 63 |     expect(await cartPage.isFirstProductExist()).toBeFalsy();
     |                                                  ^ Error: expect(received).toBeFalsy()
  64 | });
```