# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TS_04ProductListing.spec.ts >> Verify filter by Formal Type
- Location: tests\TS_04ProductListing.spec.ts:38:6

# Error details

```
Error: locator.click: Unexpected token "" while parsing css selector "label[for='gender-1]". Did you mean to CSS.escape it?
Call log:
  - waiting for label[for='gender-1]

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
    - generic [ref=f2e88]:
      - textbox "Search products" [ref=f2e90]
      - combobox "Sort products" [ref=f2e92]:
        - option "Sort by" [selected]
        - 'option "Price: Low to High"'
        - 'option "Price: High to Low"'
        - 'option "Name: A to Z"'
        - 'option "Name: Z to A"'
```

# Test source

```ts
  1   | import {Page, Locator} from "@playwright/test";
  2   | 
  3   | export class ProductListingPage{
  4   | 
  5   |     readonly page: Page;
  6   | 
  7   |     readonly cartPageLink: Locator;
  8   |     readonly productPrices: Locator;
  9   |     readonly firstProduct: Locator;
  10  |     readonly productCount: Locator;
  11  |     readonly filterByTypeFormal: Locator;
  12  |     readonly filterByTypeFootwear: Locator;
  13  |     readonly productTypeInListing: Locator;
  14  |     readonly filterByPrice: Locator;
  15  |     readonly filterBySize: Locator;
  16  |     readonly filterByColor: Locator;
  17  |     readonly productMetaContainPriceAndSize: Locator;
  18  |     readonly sortByDropdown: Locator;
  19  |     readonly productNames: Locator;
  20  |     readonly searchBox: Locator;
  21  |     readonly noProdMsg: Locator;
  22  |     
  23  | 
  24  |     constructor(page:Page){
  25  | 
  26  |         this.page = page;
  27  | 
  28  |         this.cartPageLink = page.locator("[data-testid='header-cart-link']");
  29  |         this.productPrices = page.locator("[data-testid='product-list'] h5");
  30  |         this.firstProduct = page.locator("[data-testid='add-to-cart-21']");
  31  |         this.productCount = page.locator("#results-count");
  32  |         this.filterByTypeFormal = page.locator("label[for='gender-1]");
  33  |         this.filterByTypeFootwear = page.getByText('Footwear', { exact: true });
  34  |         this.productTypeInListing = page.locator("[data-testid^='product-category']");
  35  |         this.filterByPrice = page.getByLabel('$201 - $300');
  36  |         this.filterBySize = page.getByLabel('Medium');
  37  |         this.filterByColor = page.getByLabel('Black', { exact: true });
  38  |         this.productMetaContainPriceAndSize = page.locator("[data-testid^='product-meta']");
  39  |         this.sortByDropdown = page.locator("#sort-select");
  40  |         this.productNames = page.locator("[data-testid^='product-name']");
  41  |         this.searchBox = page.locator("#search-input");
  42  |         this.noProdMsg = page.getByTestId("no-products-message");
  43  |     }
  44  | 
  45  |     async countProductOnPage(): Promise<Number>{
  46  |         return await this.productPrices.count();
  47  |     }
  48  | 
  49  |     async getProductCountResult(): Promise<Number>{
  50  |         const text = await this.productCount.innerText();
  51  |         const countResult = Number(text.split(" ")[0].trim());
  52  |         return countResult;
  53  |     }
  54  | 
  55  |     async filterByFormalType(){
> 56  |         await this.filterByTypeFormal.click();
      |                                       ^ Error: locator.click: Unexpected token "" while parsing css selector "label[for='gender-1]". Did you mean to CSS.escape it?
  57  |     }
  58  | 
  59  |     async filterByFootwearType(){
  60  |         await this.filterByTypeFootwear.check();
  61  |     }
  62  | 
  63  |     async getValueTypeInListing(): Promise<string[]>{
  64  |        const value:string[] = await this.productTypeInListing.allInnerTexts();
  65  |        const exactValue = value.map(text => text.split("-")[1].trim());
  66  |        return exactValue;
  67  |     }
  68  | 
  69  |     async setfilterByPrice201_300(){
  70  |         await this.filterByPrice.click();
  71  |     }
  72  | 
  73  |     async getFilterPrice(): Promise<boolean>{
  74  |         const prices = await this.productPrices.allInnerTexts();
  75  |         const pricesFilter = prices.map(exactPrice => Number(exactPrice.split("$")[1].trim()));
  76  | 
  77  |         return pricesFilter.every(price => price >= 201 && price <=300);
  78  |     }
  79  | 
  80  |     async setFilterBySizeMedium(){
  81  |         await this.filterBySize.click();
  82  |     }
  83  | 
  84  |     async getFilterSizeResult(): Promise<boolean>{
  85  |         const text = await this.productMetaContainPriceAndSize.allInnerTexts();
  86  |         const sizes = text.map(texts => texts.split("|")[0].split(":")[1].trim());
  87  |         return sizes.every(size => size === "M");
  88  |     }
  89  | 
  90  |     async setFilterByBlackColor(){
  91  |         await this.filterByColor.click();
  92  |     }
  93  | 
  94  |     async getFilterColorResult(): Promise<boolean>{
  95  |         const color = await this.productMetaContainPriceAndSize.allInnerTexts();
  96  |         const colors = color.map(choose => choose.split("|")[1].split(":")[1].trim());
  97  | 
  98  |         return colors.every(color => color === "Black");
  99  |     }
  100 | 
  101 |     async sortByPriceLowtoHigh(){
  102 |         await this.sortByDropdown.selectOption({label: 'Price: Low to High'});
  103 |     }
  104 | 
  105 |     async getPricesOfProducts(): Promise<number[]>{
  106 |         const prices = await this.productPrices.allInnerTexts();
  107 |         const finalPrices = prices.map(price => Number(price.split("$")[1].trim()));
  108 |         return finalPrices;
  109 |     }
  110 | 
  111 |     async getPriceLowToHigh(){
  112 |         const price = await this.getPricesOfProducts();
  113 | 
  114 |         //using ... which is spread operator which can not cause original array value
  115 |         const sortedPrice = [...price].sort((a,b) => a - b);
  116 |         return sortedPrice;
  117 |     }
  118 | 
  119 |     async getPriceHighToLow(){
  120 |          const price = await this.getPricesOfProducts();
  121 | 
  122 |         //using ... which is spread operator which can not cause original array value
  123 |         const sortedPrice = [...price].sort((a,b) => b - a);
  124 |         return sortedPrice;
  125 |     }
  126 | 
  127 |     async getProductNames(){
  128 |         return await this.productNames.allInnerTexts();
  129 |     }
  130 | 
  131 |     async getProductNameA_Z(){
  132 |         const productName = await this.getProductNames();
  133 |         const productNameA_Z = [...productName].sort((a,b) => a.localeCompare(b));
  134 |         return productNameA_Z;
  135 |     }
  136 | 
  137 |     async getProductNameZ_A(){
  138 |         const productName = await this.getProductNames();
  139 |         const productNameZ_A = [...productName].sort((a,b) => b.localeCompare(a));
  140 |         return productNameZ_A;
  141 |     }
  142 | 
  143 |     async setSearchText(searchInput: string){
  144 |         await this.searchBox.fill(searchInput);
  145 |     }
  146 | 
  147 |     async getNoProdFoundMsg(): Promise<string>{
  148 |         return await this.noProdMsg.innerText();
  149 |     }
  150 | 
  151 |     async onCLickAddToCart(){
  152 |         await this.firstProduct.click();
  153 |     }
  154 | }
```