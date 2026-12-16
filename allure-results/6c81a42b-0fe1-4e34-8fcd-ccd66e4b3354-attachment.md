# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TS_06CheckoutFunctionality.spec.ts >> Verify total price to be eqaual on checkOutPage
- Location: tests\TS_06CheckoutFunctionality.spec.ts:21:6

# Error details

```
TypeError: Cannot read properties of undefined (reading 'trim')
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
          - 'heading "Total: $150" [level=5] [ref=f3e37]'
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
              - img "Black T-Shirt" [ref=f3e53]
              - text: Black T-Shirt
            - cell "$150" [ref=f3e54]
            - cell [ref=f3e55]:
              - spinbutton "Quantity for Black T-Shirt" [ref=f3e56]: "1"
            - cell "$150" [ref=f3e57]
            - cell [ref=f3e58]:
              - button "Remove Black T-Shirt from cart" [ref=f3e59] [cursor=pointer]:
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
  21 |         this.prodCountInCart = page.locator("[data-testid^='cart-row-']");
  22 |         this.prodPrices = page.locator("[data-testid^='cart-item-price']");
  23 |         this.prodNamesInCart = page.locator("[data-testid^='cart-item-name-']");
  24 |         this.prodQuantity = page.locator("[data-testid^='cart-qty']");
  25 |         this.prodTotalPrice = page.locator("[data-testid^='cart-item-total']");
  26 |         this.prodDeleteBtn = page.locator("[data-testid^='cart-remove']");
  27 |         this.checkOutBtn = page.locator("#checkoutBtn");
  28 |         this.cartTotalPrice = page.getByTestId("cart-total");
  29 |     }
  30 | 
  31 |     async productCountOnCartPage(){
  32 |         return await this.prodCountInCart.count();
  33 |     }
  34 | 
  35 |     async getFirstProductName(){
  36 |         return (await this.prodNamesInCart.nth(0).innerText()).trim();
  37 |     }
  38 | 
  39 |     async getSecondProductName(){
  40 |         return (await this.prodNamesInCart.nth(1).innerText()).trim();
  41 |     }
  42 | 
  43 |     async getFirstProdPrice(){
  44 |         const price = await this.prodPrices.nth(0).innerText();
  45 |         return Number(price.split("$")[1].trim());
  46 |     }
  47 | 
  48 |     async getTotalPriceOfFirst(){
  49 |         const price = await this.prodTotalPrice.nth(0).innerText();
  50 |         return Number(price.split("$")[1].trim());
  51 |     }
  52 | 
  53 |     async productQuantityIncreased(qty: string){
  54 |         await this.prodQuantity.nth(0).clear();
  55 |         await this.prodQuantity.nth(0).fill(qty);
  56 |         await this.page.keyboard.press("Enter");
  57 |     }
  58 | 
  59 |     async checkPriceisDoubled():Promise<number>{
  60 |         const updatedPrice = (await this.prodTotalPrice.nth(0).innerHTML()).split("$")[1].trim();
  61 |         return Number(updatedPrice);
  62 |     }
  63 | 
  64 |     async onClickDeleteFirstProd(){
  65 | 
  66 |         await this.prodDeleteBtn.nth(0).click();
  67 |     }
  68 | 
  69 |     async isFirstProductExist(){
  70 | 
  71 |         const text = await this.prodNamesInCart.nth(0).innerText();
  72 |         const text2 = "Black T-Shirt"
  73 |         return text !== text2;
  74 |     }
  75 | 
  76 |     async totalPriceOfProducts(){
  77 | 
  78 |         const firstProdPrice = (await this.prodTotalPrice.nth(0).innerText()).split("$")[1].trim();
  79 |         const secondProdPrice = (await this.prodTotalPrice.nth(1).innerText()).split("$")[1].trim();
  80 | 
  81 |         const totalPrice = Number(firstProdPrice) + Number(secondProdPrice);
  82 |         return totalPrice;
  83 |     }
  84 | 
  85 |     async totalPriceOnCart(){
  86 | 
> 87 |         const cartTotal = (await this.cartTotalPrice.innerText()).split("$")[1].trim();
     |                                                                                ^ TypeError: Cannot read properties of undefined (reading 'trim')
  88 |         console.log(cartTotal);
  89 |         return Number(cartTotal);
  90 |     }
  91 | 
  92 |     async onClickCheckoutBtn(){
  93 | 
  94 |         await this.checkOutBtn.click();
  95 |     }
  96 | }
```