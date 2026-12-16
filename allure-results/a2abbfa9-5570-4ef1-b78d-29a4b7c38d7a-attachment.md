# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TS_04ProductListing.spec.ts >> Verify the product count is display correctly
- Location: tests\TS_04ProductListing.spec.ts:31:1

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

Expected: 20
Received: 0
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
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
        - textbox "Search products" [ref=f2e90]
        - combobox "Sort products" [ref=f2e92]:
          - option "Sort by" [selected]
          - 'option "Price: Low to High"'
          - 'option "Price: High to Low"'
          - 'option "Name: A to Z"'
          - 'option "Name: Z to A"'
        - generic [ref=f2e93]: 20 products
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
          - img "Black Short" [ref=f2e128]
          - generic [ref=f2e129]:
            - link "Black Short" [ref=f2e130] [cursor=pointer]:
              - /url: product.php?id=24
            - heading "$100" [level=5] [ref=f2e132]
            - text: "Size: M | Color: Black Men - Formal"
            - button "Add Black Short to cart" [ref=f2e133] [cursor=pointer]:
              - generic [ref=f2e134]: 
              - text: Add to Cart
        - generic [ref=f2e136]:
          - img "Blue Pant" [ref=f2e138]
          - generic [ref=f2e139]:
            - link "Blue Pant" [ref=f2e140] [cursor=pointer]:
              - /url: product.php?id=25
            - heading "$240" [level=5] [ref=f2e142]
            - text: "Size: L | Color: Blue Men - Formal"
            - button "Add Blue Pant to cart" [ref=f2e143] [cursor=pointer]:
              - generic [ref=f2e144]: 
              - text: Add to Cart
        - generic [ref=f2e146]:
          - img "Green Pant" [ref=f2e148]
          - generic [ref=f2e149]:
            - link "Green Pant" [ref=f2e150] [cursor=pointer]:
              - /url: product.php?id=26
            - heading "$230" [level=5] [ref=f2e152]
            - text: "Size: L | Color: Green Men - Formal"
            - button "Add Green Pant to cart" [ref=f2e153] [cursor=pointer]:
              - generic [ref=f2e154]: 
              - text: Add to Cart
        - generic [ref=f2e156]:
          - img "Black Pant" [ref=f2e158]
          - generic [ref=f2e159]:
            - link "Black Pant" [ref=f2e160] [cursor=pointer]:
              - /url: product.php?id=27
            - heading "$350" [level=5] [ref=f2e162]
            - text: "Size: XL | Color: Black Men - Formal"
            - button "Add Black Pant to cart" [ref=f2e163] [cursor=pointer]:
              - generic [ref=f2e164]: 
              - text: Add to Cart
        - generic [ref=f2e166]:
          - img "White Pant" [ref=f2e168]
          - generic [ref=f2e169]:
            - link "White Pant" [ref=f2e170] [cursor=pointer]:
              - /url: product.php?id=28
            - heading "$180" [level=5] [ref=f2e172]
            - text: "Size: XL | Color: White Men - Formal"
            - button "Add White Pant to cart" [ref=f2e173] [cursor=pointer]:
              - generic [ref=f2e174]: 
              - text: Add to Cart
        - generic [ref=f2e176]:
          - img "Red Pant" [ref=f2e178]
          - generic [ref=f2e179]:
            - link "Red Pant" [ref=f2e180] [cursor=pointer]:
              - /url: product.php?id=29
            - heading "$400" [level=5] [ref=f2e182]
            - text: "Size: XXL | Color: Red Men - Formal"
            - button "Add Red Pant to cart" [ref=f2e183] [cursor=pointer]:
              - generic [ref=f2e184]: 
              - text: Add to Cart
        - generic [ref=f2e186]:
          - img "Black Pant" [ref=f2e188]
          - generic [ref=f2e189]:
            - link "Black Pant" [ref=f2e190] [cursor=pointer]:
              - /url: product.php?id=30
            - heading "$100" [level=5] [ref=f2e192]
            - text: "Size: XXL | Color: Black Men - Formal"
            - button "Add Black Pant to cart" [ref=f2e193] [cursor=pointer]:
              - generic [ref=f2e194]: 
              - text: Add to Cart
        - generic [ref=f2e196]:
          - img "Black Sport Shoes" [ref=f2e198]
          - generic [ref=f2e199]:
            - link "Black Sport Shoes" [ref=f2e200] [cursor=pointer]:
              - /url: product.php?id=31
            - heading "$250" [level=5] [ref=f2e202]
            - text: "Size: S | Color: Black Men - Footwear"
            - button "Add Black Sport Shoes to cart" [ref=f2e203] [cursor=pointer]:
              - generic [ref=f2e204]: 
              - text: Add to Cart
        - generic [ref=f2e206]:
          - img "Black Flotter" [ref=f2e208]
          - generic [ref=f2e209]:
            - link "Black Flotter" [ref=f2e210] [cursor=pointer]:
              - /url: product.php?id=32
            - heading "$350" [level=5] [ref=f2e212]
            - text: "Size: S | Color: Black Men - Footwear"
            - button "Add Black Flotter to cart" [ref=f2e213] [cursor=pointer]:
              - generic [ref=f2e214]: 
              - text: Add to Cart
        - generic [ref=f2e216]:
          - img "Black Flotter" [ref=f2e218]
          - generic [ref=f2e219]:
            - link "Black Flotter" [ref=f2e220] [cursor=pointer]:
              - /url: product.php?id=33
            - heading "$500" [level=5] [ref=f2e222]
            - text: "Size: M | Color: Black Men - Footwear"
            - button "Add Black Flotter to cart" [ref=f2e223] [cursor=pointer]:
              - generic [ref=f2e224]: 
              - text: Add to Cart
        - generic [ref=f2e226]:
          - img "White Sports Shoes" [ref=f2e228]
          - generic [ref=f2e229]:
            - link "White Sports Shoes" [ref=f2e230] [cursor=pointer]:
              - /url: product.php?id=34
            - heading "$450" [level=5] [ref=f2e232]
            - text: "Size: M | Color: White Men - Footwear"
            - button "Add White Sports Shoes to cart" [ref=f2e233] [cursor=pointer]:
              - generic [ref=f2e234]: 
              - text: Add to Cart
        - generic [ref=f2e236]:
          - img "White Sports Shoes" [ref=f2e238]
          - generic [ref=f2e239]:
            - link "White Sports Shoes" [ref=f2e240] [cursor=pointer]:
              - /url: product.php?id=35
            - heading "$475" [level=5] [ref=f2e242]
            - text: "Size: L | Color: White Men - Footwear"
            - button "Add White Sports Shoes to cart" [ref=f2e243] [cursor=pointer]:
              - generic [ref=f2e244]: 
              - text: Add to Cart
        - generic [ref=f2e246]:
          - img "Black Sandal" [ref=f2e248]
          - generic [ref=f2e249]:
            - link "Black Sandal" [ref=f2e250] [cursor=pointer]:
              - /url: product.php?id=36
            - heading "$356" [level=5] [ref=f2e252]
            - text: "Size: L | Color: Black Men - Footwear"
            - button "Add Black Sandal to cart" [ref=f2e253] [cursor=pointer]:
              - generic [ref=f2e254]: 
              - text: Add to Cart
        - generic [ref=f2e256]:
          - img "Green Sandal" [ref=f2e258]
          - generic [ref=f2e259]:
            - link "Green Sandal" [ref=f2e260] [cursor=pointer]:
              - /url: product.php?id=37
            - heading "$220" [level=5] [ref=f2e262]
            - text: "Size: XL | Color: Green Men - Footwear"
            - button "Add Green Sandal to cart" [ref=f2e263] [cursor=pointer]:
              - generic [ref=f2e264]: 
              - text: Add to Cart
        - generic [ref=f2e266]:
          - img "Blue Sport Shoes" [ref=f2e268]
          - generic [ref=f2e269]:
            - link "Blue Sport Shoes" [ref=f2e270] [cursor=pointer]:
              - /url: product.php?id=38
            - heading "$350" [level=5] [ref=f2e272]
            - text: "Size: XL | Color: Blue Men - Footwear"
            - button "Add Blue Sport Shoes to cart" [ref=f2e273] [cursor=pointer]:
              - generic [ref=f2e274]: 
              - text: Add to Cart
        - generic [ref=f2e276]:
          - img "White Sport Shoes" [ref=f2e278]
          - generic [ref=f2e279]:
            - link "White Sport Shoes" [ref=f2e280] [cursor=pointer]:
              - /url: product.php?id=39
            - heading "$485" [level=5] [ref=f2e282]
            - text: "Size: XXL | Color: White Men - Footwear"
            - button "Add White Sport Shoes to cart" [ref=f2e283] [cursor=pointer]:
              - generic [ref=f2e284]: 
              - text: Add to Cart
        - generic [ref=f2e286]:
          - img "White Canvas Shoes" [ref=f2e288]
          - generic [ref=f2e289]:
            - link "White Canvas Shoes" [ref=f2e290] [cursor=pointer]:
              - /url: product.php?id=40
            - heading "$445" [level=5] [ref=f2e292]
            - text: "Size: XXL | Color: White Men - Footwear"
            - button "Add White Canvas Shoes to cart" [ref=f2e293] [cursor=pointer]:
              - generic [ref=f2e294]: 
              - text: Add to Cart
  - paragraph [ref=f2e298]:
    - text: © 2026
    - link "QA Automation Labs" [ref=f2e299] [cursor=pointer]:
      - /url: "#"
    - text: . All Rights Reserved.
  - text: 
  - generic [ref=f2e300]:
    - button "Inspect locators" [ref=f2e301] [cursor=pointer]:
      - generic [ref=f2e302]: 
    - button "Toggle dark mode" [ref=f2e303] [cursor=pointer]:
      - generic [ref=f2e304]: 
    - button "Toggle challenge mode" [ref=f2e305] [cursor=pointer]:
      - generic [ref=f2e306]: 
```

# Test source

```ts
  1  | import {test, expect} from "../fixtures/pageFixture";
  2  | import dotenv from 'dotenv';
  3  | import { ProductListingPage } from "../pages/productListingPage";
  4  | dotenv.config();
  5  | 
  6  | test.beforeEach("Login needed before each test", async({homePage, productCategoryPage})=>{
  7  |     await homePage.loginEmail.fill("demo@demo.com");
  8  |     await homePage.loginPassword.fill("demo");
  9  |     await homePage.onClickLoginBtn();
  10 |     await productCategoryPage.onClickMensFashion();
  11 | });
  12 | 
  13 | test("Verify search with valid product name", async({productListingPage})=>{
  14 | 
  15 |     await productListingPage.setSearchText(process.env.VALID_PROD_SEARCH!);
  16 | 
  17 |     const actual = await productListingPage.getProductNames();
  18 |     const expected = process.env.VALID_PROD_SEARCH!;
  19 | 
  20 |     //using javascrip some method here to filter the names from the array that included expected Prod Name
  21 |     expect(actual.some(text => text.toLowerCase().includes(expected.toLowerCase())));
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
> 36 |     expect(actualCount).toEqual(expectedCount);
     |                         ^ Error: expect(received).toEqual(expected) // deep equality
  37 | });
  38 | 
  39 | test("Verify filter by Formal Type", async({productListingPage})=>{
  40 | 
  41 |     await productListingPage.filterByFormalType();
  42 |     const actual = await productListingPage.getValueTypeInListing();
  43 |     const expected = "Formal";
  44 |     
  45 |     expect(actual.some(text => text.toLowerCase().includes(expected.toLowerCase())));
  46 | });
  47 | 
  48 | test("Verify filter by Foooter Type", async({productListingPage})=>{
  49 | 
  50 |     await productListingPage.filterByFootwearType();
  51 |     const actual = await productListingPage.getValueTypeInListing();
  52 |     const expected = "Footwear";
  53 | 
  54 |     expect(actual.some(text => text.toLowerCase().includes(expected.toLowerCase())));
  55 | });
  56 | 
  57 | test("Verify filter by specific price range", async({productListingPage})=>{
  58 | 
  59 |     await productListingPage.setfilterByPrice201_300();
  60 |     expect(await productListingPage.getFilterPrice()).toBeTruthy();
  61 | });
  62 | 
  63 | test("Verify Filter By size of the Product", async({productListingPage})=>{
  64 | 
  65 |     await productListingPage.setFilterBySizeMedium();
  66 |     expect(await productListingPage.getFilterSizeResult()).toBeTruthy();
  67 | });
  68 | 
  69 | test("Verify filter by color", async({productListingPage})=>{
  70 | 
  71 |     await productListingPage.setFilterByBlackColor();
  72 |     expect(await productListingPage.getFilterColorResult()).toBeTruthy();
  73 | });
  74 | 
  75 | test("Verify filter sort by A - Z product names", async({productListingPage})=>{
  76 | 
  77 |     await productListingPage.sortByA_Z();
  78 |     const actual = await productListingPage.getProductNameA_Z();
  79 |     const expected = await productListingPage.getProductNames();
  80 | 
  81 |     expect(actual).toEqual(expected);
  82 | });
  83 | 
  84 | test("Verify filter sort low to High price", async({productListingPage})=>{
  85 | 
  86 |     await productListingPage.sortByPriceLowtoHigh();
  87 |     const actual = await productListingPage.getPriceLowToHigh();
  88 |     const expected = await productListingPage.getPricesOfProducts();
  89 | 
  90 |     expect(actual).toEqual(expected);
  91 | });
```