# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TS_04ProductListing.spec.ts >> Verify search with valid product name
- Location: tests\TS_04ProductListing.spec.ts:12:6

# Error details

```
Error: locator.fill: Target page, context or browser has been closed
```

# Test source

```ts
  64  | 
  65  |     async getValueTypeInListing(): Promise<string[]>{
  66  |        const value:string[] = await this.productTypeInListing.allInnerTexts();
  67  |        const exactValue = value.map(text => text.split("-")[1].trim());
  68  |        return exactValue;
  69  |     }
  70  | 
  71  |     async setfilterByPrice201_300(){
  72  |         await this.filterByPrice.click();
  73  |     }
  74  | 
  75  |     async getFilterPrice(): Promise<boolean>{
  76  |         const prices = await this.productPrices.allInnerTexts();
  77  |         const pricesFilter = prices.map(exactPrice => Number(exactPrice.split("$")[1].trim()));
  78  | 
  79  |         return pricesFilter.every(price => price >= 201 && price <=300);
  80  |     }
  81  | 
  82  |     async setFilterBySizeMedium(){
  83  |         await this.filterBySize.click();
  84  |     }
  85  | 
  86  |     async getFilterSizeResult(): Promise<boolean>{
  87  |         const text = await this.productMetaContainPriceAndSize.allInnerTexts();
  88  |         const sizes = text.map(texts => texts.split("|")[0].split(":")[1].trim());
  89  |         return sizes.every(size => size === "M");
  90  |     }
  91  | 
  92  |     async setFilterByBlackColor(){
  93  |         await this.filterByColor.click();
  94  |     }
  95  | 
  96  |     async getFilterColorResult(): Promise<boolean>{
  97  |         const color = await this.productMetaContainPriceAndSize.allInnerTexts();
  98  |         const colors = color.map(choose => choose.split("|")[1].split(":")[1].trim());
  99  | 
  100 |         return colors.every(color => color === "Black");
  101 |     }
  102 | 
  103 |     async sortByPriceLowtoHigh(){
  104 |         await this.sortByDropdown.selectOption({label: 'Price: Low to High'});
  105 |     }
  106 | 
  107 |     async sortByPriceHighToLow(){
  108 |         await this.sortByDropdown.selectOption({label: 'Price: High to Low'});
  109 |     }
  110 | 
  111 |     async sortByA_Z(){
  112 |         await this.sortByDropdown.selectOption({label: 'Name: A to Z'});
  113 |     }
  114 | 
  115 |     async sortByZ_A(){
  116 |         await this.sortByDropdown.selectOption({label: 'Name: Z to A'});
  117 |     }
  118 | 
  119 |     async getPricesOfProducts(): Promise<number[]>{
  120 |         const prices = await this.productPrices.allInnerTexts();
  121 |         const finalPrices = prices.map(price => Number(price.split("$")[1].trim()));
  122 |         return finalPrices;
  123 |     }
  124 | 
  125 |     async getPriceLowToHigh(){
  126 |         const price = await this.getPricesOfProducts();
  127 | 
  128 |         //using ... which is spread operator which can not cause original array value
  129 |         const sortedPrice = [...price].sort((a,b) => a - b);
  130 |         return sortedPrice;
  131 |     }
  132 | 
  133 |     async getPriceHighToLow(){
  134 |          const price = await this.getPricesOfProducts();
  135 | 
  136 |         //using ... which is spread operator which can not cause original array value
  137 |         const sortedPrice = [...price].sort((a,b) => b - a);
  138 |         return sortedPrice;
  139 |     }
  140 | 
  141 |     async getProductNames(){
  142 |         return await this.productNames.allInnerTexts();
  143 |     }
  144 | 
  145 |     async verifySearchProductName(expected:string){
  146 |         const searchProducts = await this.getProductNames();
  147 | 
  148 |         return searchProducts.length >0 && searchProducts.every(name => name.toLowerCase().includes(expected.toLowerCase()));
  149 |     }
  150 | 
  151 |     async getProductNameA_Z(){
  152 |         const productName = await this.getProductNames();
  153 |         const productNameA_Z = [...productName].sort((a,b) => a.localeCompare(b));
  154 |         return productNameA_Z;
  155 |     }
  156 | 
  157 |     async getProductNameZ_A(){
  158 |         const productName = await this.getProductNames();
  159 |         const productNameZ_A = [...productName].sort((a,b) => b.localeCompare(a));
  160 |         return productNameZ_A;
  161 |     }
  162 | 
  163 |     async setSearchText(searchInput: string){
> 164 |         await this.searchBox.fill(searchInput);
      |                              ^ Error: locator.fill: Target page, context or browser has been closed
  165 |     }
  166 | 
  167 |     async getNoProdFoundMsg(): Promise<string>{
  168 |         return await this.noProdMsg.innerText();
  169 |     }
  170 | 
  171 |     async onClickFirstProduct(){
  172 |         await this.addToCartBtn.first().click();
  173 |     }
  174 | 
  175 |     async onClickSecondProduct(){
  176 |         await this.addToCartBtn.nth(1).click();
  177 |     }
  178 | 
  179 |     async onClickCartLink(){
  180 |         await this.cartPageLink.click();
  181 |     }
  182 | 
  183 |     async getFirstProductName(){
  184 |         return await this.productNames.nth(0).innerText();
  185 |     }
  186 | 
  187 |     async getSecondProductName(){
  188 |         return await this.productNames.nth(1).innerText();
  189 |     }
  190 | 
  191 |     async getAllCombinationFilter(){
  192 |         await this.filterByTypeFormal.click();
  193 |         await this.filterByPrice.click();
  194 |         await this.filterByPrice0_100.click();
  195 |         await this.filterBySize.click();
  196 |         await this.filterByColor.click();
  197 |     }
  198 | }
```