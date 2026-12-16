# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TS_06CheckoutFunctionality.spec.ts >> Verify total price to be eqaual on checkOutPage
- Location: tests\TS_06CheckoutFunctionality.spec.ts:21:6

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 0
Received: 150
```

# Page snapshot

```yaml
- generic [active] [ref=f4e1]:
  - banner [ref=f4e2]:
    - generic [ref=f4e3]:
      - link [ref=f4e4] [cursor=pointer]:
        - /url: shop.php
        - img "QA Automation Labs" [ref=f4e5]
      - button "Toggle navigation" [ref=f4e6] [cursor=pointer]: ☰
      - generic [ref=f4e7]:
        - generic [ref=f4e8]:
          - link "Cart" [ref=f4e9] [cursor=pointer]:
            - /url: cart.php
            - generic [ref=f4e10]: 
            - generic [ref=f4e11]: "1"
          - button "Logout" [ref=f4e12] [cursor=pointer]:
            - generic [ref=f4e13]: 
        - search [ref=f4e14]:
          - searchbox "Search" [ref=f4e15]
  - generic [ref=f4e17]:
    - navigation [ref=f4e19]:
      - link "Home" [ref=f4e20] [cursor=pointer]:
        - /url: "#"
      - generic [ref=f4e21]: / Checkout
    - link " Go To Back" [ref=f4e23] [cursor=pointer]:
      - /url: cart.php
      - generic [ref=f4e24]: 
      - text: Go To Back
  - generic [ref=f4e27]:
    - generic [ref=f4e28]:
      - heading "Billing Address" [level=5] [ref=f4e29]
      - generic [ref=f4e30]:
        - text: "* fields are mandatory"
        - generic [ref=f4e31]:
          - generic [ref=f4e32]:
            - generic [ref=f4e33]: First Name*
            - textbox "First Name*" [ref=f4e34]:
              - /placeholder: Enter First Name
            - alert
          - generic [ref=f4e35]:
            - generic [ref=f4e36]: Middle Name
            - textbox "Middle Name" [ref=f4e37]:
              - /placeholder: Enter Middle Name
          - generic [ref=f4e38]:
            - generic [ref=f4e39]: Last Name*
            - textbox "Last Name*" [ref=f4e40]:
              - /placeholder: Enter Last Name
            - alert
          - generic [ref=f4e41]:
            - generic [ref=f4e42]: E-mail*
            - textbox "E-mail*" [ref=f4e43]:
              - /placeholder: example@email.com
            - alert
          - generic [ref=f4e44]:
            - generic [ref=f4e45]: Mobile No.*
            - spinbutton "Mobile No.*" [ref=f4e46]
            - alert
          - generic [ref=f4e47]:
            - generic [ref=f4e48]: Address*
            - textbox "Address*" [ref=f4e49]:
              - /placeholder: Enter Address
            - alert
          - generic [ref=f4e50]:
            - generic [ref=f4e51]: State*
            - textbox "State*" [ref=f4e52]:
              - /placeholder: Enter State
            - alert
          - generic [ref=f4e53]:
            - generic [ref=f4e54]: City*
            - textbox "City*" [ref=f4e55]:
              - /placeholder: Enter City
            - alert
          - generic [ref=f4e56]:
            - generic [ref=f4e57]: Pin Code*
            - spinbutton "Pin Code*" [ref=f4e58]
            - alert
    - generic [ref=f4e59]:
      - heading "Order Total" [level=5] [ref=f4e60]
      - generic [ref=f4e62]:
        - generic [ref=f4e63]:
          - heading "Payment" [level=4] [ref=f4e65]
          - generic [ref=f4e66]:
            - heading "Total" [level=5] [ref=f4e67]
            - heading "$150" [level=5] [ref=f4e68]
        - button "Continue" [ref=f4e70] [cursor=pointer]
      - generic [ref=f4e72]:
        - generic [ref=f4e73]:
          - heading "Cart" [level=4] [ref=f4e74]
          - heading "" [level=4] [ref=f4e75]
        - table [ref=f4e77]:
          - row [ref=f4e78]:
            - cell "Black T-Shirt" [ref=f4e79]
            - cell "$150" [ref=f4e80]
            - cell "1" [ref=f4e81]
            - cell "$150" [ref=f4e82]
  - paragraph [ref=f4e86]:
    - text: © 2026
    - link "QA Automation Labs" [ref=f4e87] [cursor=pointer]:
      - /url: "#"
    - text: . All Rights Reserved.
  - text: 
  - generic [ref=f4e88]:
    - button "Inspect locators" [ref=f4e89] [cursor=pointer]:
      - generic [ref=f4e90]: 
    - button "Toggle dark mode" [ref=f4e91] [cursor=pointer]:
      - generic [ref=f4e92]: 
    - button "Toggle challenge mode" [ref=f4e93] [cursor=pointer]:
      - generic [ref=f4e94]: 
```

# Test source

```ts
  1  | import {test, expect} from "../fixtures/pageFixture";
  2  | import { CartPage } from "../pages/cartPage";
  3  | 
  4  | test.beforeEach("Login needed before each test", async({homePage,productCategoryPage,productListingPage})=>{
  5  |     await homePage.loginEmail.fill("demo@demo.com");
  6  |     await homePage.loginPassword.fill("demo");
  7  |     await homePage.onClickLoginBtn();
  8  |     await productCategoryPage.onClickMensFashion();
  9  |     await productListingPage.onClickFirstProduct();
  10 |     await productListingPage.onClickCartLink();
  11 | });
  12 | 
  13 | test("Verify Checkout btn", async({cartPage,checkOutPage})=>{
  14 | 
  15 |     await cartPage.onClickCheckoutBtn();
  16 |     const actualText = await checkOutPage.isBilllingHeadinIsPresent();
  17 | 
  18 |     expect(actualText).toBeTruthy();
  19 | });
  20 | 
  21 | test.only("Verify total price to be eqaual on checkOutPage", async({cartPage, checkOutPage})=>{
  22 | 
  23 |     const totalPriceOnCart = await cartPage.totalPriceOnCart();
  24 |     await cartPage.onClickCheckoutBtn();
  25 | 
  26 |     const totalPriceOnCheckout = await checkOutPage.getTotalPriceOnCheckout();
  27 | 
> 28 |     expect(totalPriceOnCheckout).toBe(totalPriceOnCart);
     |                                  ^ Error: expect(received).toBe(expected) // Object.is equality
  29 | });
```