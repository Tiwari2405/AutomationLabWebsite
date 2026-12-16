# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TS_04ProductListing.spec.ts >> Verify search with valid product name
- Location: tests\TS_04ProductListing.spec.ts:12:6

# Error details

```
Error: expect(received).toBeTruthy()

Received: undefined
```

# Page snapshot

```yaml
- generic [ref=f2e1]:
  - banner [ref=f2e2]:
    - generic [ref=f2e3]:
      - link [ref=f2e4] [cursor=pointer]:
        - /url: shop.php
        - img "QA Automation Labs" [ref=f2e5]
      - button "Toggle navigation" [ref=f2e6] [cursor=pointer]: ☰
      - generic [ref=f2e7]:
        - generic [ref=f2e8]:
          - link "Cart" [ref=f2e9] [cursor=pointer]:
            - /url: cart.php
            - generic [ref=f2e10]: 
            - generic [ref=f2e11]: "0"
          - button "Logout" [ref=f2e12] [cursor=pointer]:
            - generic [ref=f2e13]: 
        - search [ref=f2e14]:
          - searchbox "Search" [ref=f2e15]
  - generic [ref=f2e17]:
    - navigation [ref=f2e19]:
      - link "Home" [ref=f2e20] [cursor=pointer]:
        - /url: https://shop.qaautomationlabs.com/
      - generic [ref=f2e21]: / Mens Wear
    - link " Go To Back" [ref=f2e23] [cursor=pointer]:
      - /url: shop.php
      - generic [ref=f2e24]: 
      - text: Go To Back
  - generic [ref=f2e26]:
    - generic [ref=f2e27]:
      - heading "Filter by Type" [level=5] [ref=f2e28]
      - generic [ref=f2e29]:
        - generic [ref=f2e30]:
          - checkbox "Formal" [ref=f2e31]
          - generic [ref=f2e32]: Formal
        - generic [ref=f2e33]:
          - checkbox "Footwear" [ref=f2e34]
          - generic [ref=f2e35]: Footwear
      - heading "Filter by price" [level=5] [ref=f2e36]
      - generic [ref=f2e37]:
        - generic [ref=f2e38]:
          - checkbox "$0 - $100" [ref=f2e39]
          - generic [ref=f2e40]: $0 - $100
        - generic [ref=f2e41]:
          - checkbox "$101 - $200" [ref=f2e42]
          - generic [ref=f2e43]: $101 - $200
        - generic [ref=f2e44]:
          - checkbox "$201 - $300" [ref=f2e45]
          - generic [ref=f2e46]: $201 - $300
        - generic [ref=f2e47]:
          - checkbox "$301 - $400" [ref=f2e48]
          - generic [ref=f2e49]: $301 - $400
        - generic [ref=f2e50]:
          - checkbox "$401 - $500" [ref=f2e51]
          - generic [ref=f2e52]: $401 - $500
      - heading "Filter by size" [level=5] [ref=f2e53]
      - generic [ref=f2e54]:
        - generic [ref=f2e55]:
          - checkbox "Small" [ref=f2e56]
          - generic [ref=f2e57]: Small
        - generic [ref=f2e58]:
          - checkbox "Medium" [ref=f2e59]
          - generic [ref=f2e60]: Medium
        - generic [ref=f2e61]:
          - checkbox "Large" [ref=f2e62]
          - generic [ref=f2e63]: Large
        - generic [ref=f2e64]:
          - checkbox "Extra Large" [ref=f2e65]
          - generic [ref=f2e66]: Extra Large
        - generic [ref=f2e67]:
          - checkbox "Double Extra Large" [ref=f2e68]
          - generic [ref=f2e69]: Double Extra Large
      - heading "Filter by color" [level=5] [ref=f2e70]
      - generic [ref=f2e71]:
        - generic [ref=f2e72]:
          - checkbox "Black" [ref=f2e73]
          - generic [ref=f2e74]: Black
        - generic [ref=f2e75]:
          - checkbox "White" [ref=f2e76]
          - generic [ref=f2e77]: White
        - generic [ref=f2e78]:
          - checkbox "Red" [ref=f2e79]
          - generic [ref=f2e80]: Red
        - generic [ref=f2e81]:
          - checkbox "Blue" [ref=f2e82]
          - generic [ref=f2e83]: Blue
        - generic [ref=f2e84]:
          - checkbox "Green" [ref=f2e85]
          - generic [ref=f2e86]: Green
    - generic [ref=f2e87]:
      - generic [ref=f2e88]:
        - textbox "Search products" [active] [ref=f2e90]: Blue Pant
        - combobox "Sort products" [ref=f2e92]:
          - option "Sort by" [selected]
          - 'option "Price: Low to High"'
          - 'option "Price: High to Low"'
          - 'option "Name: A to Z"'
          - 'option "Name: Z to A"'
        - generic [ref=f2e93]: 1 product
      - generic [ref=f2e96]:
        - generic [ref=f2e97]:
          - img "Blue Pant"
        - generic [ref=f2e98]:
          - link "Blue Pant" [ref=f2e99] [cursor=pointer]:
            - /url: product.php?id=25
          - heading "$240" [level=5] [ref=f2e101]
          - text: "Size: L | Color: Blue Men - Formal"
          - button "Add Blue Pant to cart" [ref=f2e102] [cursor=pointer]:
            - generic [ref=f2e103]: 
            - text: Add to Cart
  - paragraph [ref=f2e107]:
    - text: © 2026
    - link "QA Automation Labs" [ref=f2e108] [cursor=pointer]:
      - /url: "#"
    - text: . All Rights Reserved.
  - text: 
  - generic [ref=f2e109]:
    - button "Inspect locators" [ref=f2e110] [cursor=pointer]:
      - generic [ref=f2e111]: 
    - button "Toggle dark mode" [ref=f2e112] [cursor=pointer]:
      - generic [ref=f2e113]: 
    - button "Toggle challenge mode" [ref=f2e114] [cursor=pointer]:
      - generic [ref=f2e115]: 
```

# Test source

```ts
  1  | import {test, expect} from "../fixtures/pageFixture";
  2  | import dotenv from 'dotenv';
  3  | dotenv.config();
  4  | 
  5  | test.beforeEach("Login needed before each test", async({homePage, productCategoryPage})=>{
  6  |     await homePage.loginEmail.fill("demo@demo.com");
  7  |     await homePage.loginPassword.fill("demo");
  8  |     await homePage.onClickLoginBtn();
  9  |     await productCategoryPage.onClickMensFashion();
  10 | });
  11 | 
  12 | test.only("Verify search with valid product name", async({productListingPage})=>{
  13 | 
  14 |     await productListingPage.setSearchText(process.env.VALID_PROD_SEARCH!);
  15 | 
  16 |     const expected = process.env.VALID_PROD_SEARCH!;
  17 | 
  18 |     //using javascrip some method here to filter the names from the array that included expected Prod Name
  19 |     //expect(actual.some(text => text.toLowerCase().includes(expected.toLowerCase())));
  20 | 
> 21 |     expect(await productListingPage.getProductNameOnSearch(expected)).toBeTruthy();
     |                                                                       ^ Error: expect(received).toBeTruthy()
  22 | });
  23 | 
  24 | test("Verify search with Invalid product name", async({productListingPage})=>{
  25 |     
  26 |     await productListingPage.setSearchText(process.env.INVALID_PROD_SEARCH!);
  27 | 
  28 |     expect(await productListingPage.getNoProdFoundMsg()).toContain("No products found");
  29 | });
  30 | 
  31 | test("Verify the product count is display correctly", async({productListingPage})=>{
  32 | 
  33 |     const actualCount = await productListingPage.countProductOnPage();
  34 |     const expectedCount = await productListingPage.getProductCountResult();
  35 | 
  36 |     expect(actualCount).toEqual(expectedCount);
  37 | });
```