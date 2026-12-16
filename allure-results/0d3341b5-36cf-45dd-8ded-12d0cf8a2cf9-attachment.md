# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TS_04ProductListing.spec.ts >> Verify filter by Formal Type
- Location: tests\TS_04ProductListing.spec.ts:41:6

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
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
          - checkbox "Formal" [checked] [active] [ref=f2e31]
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
        - textbox "Search products" [ref=f2e90]
        - combobox "Sort products" [ref=f2e92]:
          - option "Sort by" [selected]
          - 'option "Price: Low to High"'
          - 'option "Price: High to Low"'
          - 'option "Name: A to Z"'
          - 'option "Name: Z to A"'
        - generic [ref=f2e93]: 10 products
      - generic [ref=f2e94]:
        - generic [ref=f2e96]:
          - img "Black T-Shirt" [ref=f2e98]
          - generic [ref=f2e99]:
            - link "Black T-Shirt" [ref=f2e100] [cursor=pointer]:
              - /url: product.php?id=21
            - heading "$150" [level=5] [ref=f2e102]
            - text: "Size: S | Color: Black Men - Formal"
            - button "Add Black T-Shirt to cart" [ref=f2e103] [cursor=pointer]:
              - generic [ref=f2e104]: 
              - text: Add to Cart
        - generic [ref=f2e106]:
          - img "White T-Shirt" [ref=f2e108]
          - generic [ref=f2e109]:
            - link "White T-Shirt" [ref=f2e110] [cursor=pointer]:
              - /url: product.php?id=22
            - heading "$500" [level=5] [ref=f2e112]
            - text: "Size: S | Color: White Men - Formal"
            - button "Add White T-Shirt to cart" [ref=f2e113] [cursor=pointer]:
              - generic [ref=f2e114]: 
              - text: Add to Cart
        - generic [ref=f2e116]:
          - img "Green Shirt" [ref=f2e118]
          - generic [ref=f2e119]:
            - link "Green Shirt" [ref=f2e120] [cursor=pointer]:
              - /url: product.php?id=23
            - heading "$200" [level=5] [ref=f2e122]
            - text: "Size: M | Color: Green Men - Formal"
            - button "Add Green Shirt to cart" [ref=f2e123] [cursor=pointer]:
              - generic [ref=f2e124]: 
              - text: Add to Cart
        - generic [ref=f2e126]:
          - generic [ref=f2e127]:
            - img "Black Short"
          - generic [ref=f2e128]:
            - link "Black Short" [ref=f2e129] [cursor=pointer]:
              - /url: product.php?id=24
            - heading "$100" [level=5] [ref=f2e131]
            - text: "Size: M | Color: Black Men - Formal"
            - button "Add Black Short to cart" [ref=f2e132] [cursor=pointer]:
              - generic [ref=f2e133]: 
              - text: Add to Cart
        - generic [ref=f2e135]:
          - generic [ref=f2e136]:
            - img "Blue Pant"
          - generic [ref=f2e137]:
            - link "Blue Pant" [ref=f2e138] [cursor=pointer]:
              - /url: product.php?id=25
            - heading "$240" [level=5] [ref=f2e140]
            - text: "Size: L | Color: Blue Men - Formal"
            - button "Add Blue Pant to cart" [ref=f2e141] [cursor=pointer]:
              - generic [ref=f2e142]: 
              - text: Add to Cart
        - generic [ref=f2e144]:
          - img "Green Pant" [ref=f2e146]
          - generic [ref=f2e147]:
            - link "Green Pant" [ref=f2e148] [cursor=pointer]:
              - /url: product.php?id=26
            - heading "$230" [level=5] [ref=f2e150]
            - text: "Size: L | Color: Green Men - Formal"
            - button "Add Green Pant to cart" [ref=f2e151] [cursor=pointer]:
              - generic [ref=f2e152]: 
              - text: Add to Cart
        - generic [ref=f2e154]:
          - generic [ref=f2e155]:
            - img "Black Pant"
          - generic [ref=f2e156]:
            - link "Black Pant" [ref=f2e157] [cursor=pointer]:
              - /url: product.php?id=27
            - heading "$350" [level=5] [ref=f2e159]
            - text: "Size: XL | Color: Black Men - Formal"
            - button "Add Black Pant to cart" [ref=f2e160] [cursor=pointer]:
              - generic [ref=f2e161]: 
              - text: Add to Cart
        - generic [ref=f2e163]:
          - generic [ref=f2e164]:
            - img "White Pant"
          - generic [ref=f2e165]:
            - link "White Pant" [ref=f2e166] [cursor=pointer]:
              - /url: product.php?id=28
            - heading "$180" [level=5] [ref=f2e168]
            - text: "Size: XL | Color: White Men - Formal"
            - button "Add White Pant to cart" [ref=f2e169] [cursor=pointer]:
              - generic [ref=f2e170]: 
              - text: Add to Cart
        - generic [ref=f2e172]:
          - generic [ref=f2e173]:
            - img "Red Pant"
          - generic [ref=f2e174]:
            - link "Red Pant" [ref=f2e175] [cursor=pointer]:
              - /url: product.php?id=29
            - heading "$400" [level=5] [ref=f2e177]
            - text: "Size: XXL | Color: Red Men - Formal"
            - button "Add Red Pant to cart" [ref=f2e178] [cursor=pointer]:
              - generic [ref=f2e179]: 
              - text: Add to Cart
        - generic [ref=f2e181]:
          - generic [ref=f2e182]:
            - img "Black Pant"
          - generic [ref=f2e183]:
            - link "Black Pant" [ref=f2e184] [cursor=pointer]:
              - /url: product.php?id=30
            - heading "$100" [level=5] [ref=f2e186]
            - text: "Size: XXL | Color: Black Men - Formal"
            - button "Add Black Pant to cart" [ref=f2e187] [cursor=pointer]:
              - generic [ref=f2e188]: 
              - text: Add to Cart
  - paragraph [ref=f2e192]:
    - text: © 2026
    - link "QA Automation Labs" [ref=f2e193] [cursor=pointer]:
      - /url: "#"
    - text: . All Rights Reserved.
  - text: 
  - generic [ref=f2e194]:
    - button "Inspect locators" [ref=f2e195] [cursor=pointer]:
      - generic [ref=f2e196]: 
    - button "Toggle dark mode" [ref=f2e197] [cursor=pointer]:
      - generic [ref=f2e198]: 
    - button "Toggle challenge mode" [ref=f2e199] [cursor=pointer]:
      - generic [ref=f2e200]: 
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
  12 | test("Verify search with valid product name", async({productListingPage})=>{
  13 | 
  14 |     //filling value to search
  15 |     await productListingPage.setSearchText(process.env.VALID_PROD_SEARCH!);
  16 | 
  17 |     //Expected text should be present in search 
  18 |     const expectedValue = process.env.VALID_PROD_SEARCH!;
  19 | 
  20 |     //Calling method in which we are expecting above expected text includes in search array
  21 |     const expected = await productListingPage.verifySearchProductName(expectedValue);
  22 | 
  23 |     expect(expected).toBeTruthy();
  24 | });
  25 | 
  26 | test("Verify search with Invalid product name", async({productListingPage})=>{
  27 |     
  28 |     await productListingPage.setSearchText(process.env.INVALID_PROD_SEARCH!);
  29 | 
  30 |     expect(await productListingPage.getNoProdFoundMsg()).toContain("No products found");
  31 | });
  32 | 
  33 | test("Verify the product count is display correctly", async({productListingPage})=>{
  34 | 
  35 |     const actualCount = await productListingPage.countProductOnPage();
  36 |     const expectedCount = await productListingPage.getProductCountResult();
  37 | 
  38 |     expect(actualCount).toEqual(expectedCount);
  39 | });
  40 | 
  41 | test.only("Verify filter by Formal Type", async({productListingPage})=>{
  42 | 
  43 |     await productListingPage.filterByFormalType();
  44 |     //const actual = await productListingPage.getValueTypeInListing();
  45 |     const expectedText = "Formal";
  46 |     
  47 |     const expected = await productListingPage.verifyExactValueInArray(expectedText);
  48 |     //expect(actual.some(text => text.toLowerCase().includes(expected.toLowerCase())));
  49 | 
> 50 |     expect(expected).toBeTruthy();
     |                      ^ Error: expect(received).toBeTruthy()
  51 | });
  52 | 
  53 | test("Verify filter by Foooter Type", async({productListingPage})=>{
  54 | 
  55 |     await productListingPage.filterByFootwearType();
  56 |     const actual = await productListingPage.getValueTypeInListing();
  57 |     const expected = "Footwear";
  58 | 
  59 |     expect(actual.some(text => text.toLowerCase().includes(expected.toLowerCase())));
  60 | });
  61 | 
  62 | test("Verify filter by specific price range", async({productListingPage})=>{
  63 | 
  64 |     await productListingPage.setfilterByPrice201_300();
  65 |     expect(await productListingPage.getFilterPrice()).toBeTruthy();
  66 | });
  67 | 
  68 | test("Verify Filter By size of the Product", async({productListingPage})=>{
  69 | 
  70 |     await productListingPage.setFilterBySizeMedium();
  71 |     expect(await productListingPage.getFilterSizeResult()).toBeTruthy();
  72 | });
  73 | 
  74 | test("Verify filter by color", async({productListingPage})=>{
  75 | 
  76 |     await productListingPage.setFilterByBlackColor();
  77 |     expect(await productListingPage.getFilterColorResult()).toBeTruthy();
  78 | });
  79 | 
  80 | test("Verify filter sort by A - Z product names", async({productListingPage})=>{
  81 | 
  82 |     await productListingPage.sortByA_Z();
  83 |     const actual = await productListingPage.getProductNameA_Z();
  84 |     const expected = await productListingPage.getProductNames();
  85 | 
  86 |     expect(actual).toEqual(expected);
  87 | });
  88 | 
  89 | test("Verify filter sort low to High price", async({productListingPage})=>{
  90 | 
  91 |     await productListingPage.sortByPriceLowtoHigh();
  92 |     const actual = await productListingPage.getPriceLowToHigh();
  93 |     const expected = await productListingPage.getPricesOfProducts();
  94 | 
  95 |     expect(actual).toEqual(expected);
  96 | });
```