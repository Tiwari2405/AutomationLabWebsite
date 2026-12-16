import {Page, Locator} from "@playwright/test";

export class ProductListingPage{

    readonly page: Page;

    readonly cartPageLink: Locator;
    readonly productPrices: Locator;
    readonly addToCartBtn: Locator;
    readonly productCount: Locator;
    readonly filterByTypeFormal: Locator;
    readonly filterByTypeFootwear: Locator;
    readonly productTypeInListing: Locator;
    readonly filterByPrice: Locator;
    readonly filterBySize: Locator;
    readonly filterByColor: Locator;
    readonly productMetaContainPriceAndSize: Locator;
    readonly sortByDropdown: Locator;
    readonly productNames: Locator;
    readonly searchBox: Locator;
    readonly noProdMsg: Locator;
    readonly filterByPrice0_100: Locator;
    

    constructor(page:Page){

        this.page = page;

        this.cartPageLink = page.locator("[data-testid='header-cart-link']");
        this.productPrices = page.locator("[data-testid='product-list'] h5");
        this.addToCartBtn = page.locator("[data-testid^='add-to-cart']");
        this.productCount = page.locator("#results-count");
        this.filterByTypeFormal = page.locator("label[for='gender-1']");
        this.filterByTypeFootwear = page.getByText('Footwear', { exact: true });
        this.productTypeInListing = page.locator("[data-testid^='product-category']");
        this.filterByPrice = page.getByText('$201 - $300');
        this.filterBySize = page.getByText('Medium');
        this.filterByColor = page.getByText('Black', { exact: true });
        this.productMetaContainPriceAndSize = page.locator("[data-testid^='product-meta']");
        this.sortByDropdown = page.locator("#sort-select");
        this.productNames = page.locator("[data-testid^='product-name-']");
        this.searchBox = page.locator("#search-input");
        this.noProdMsg = page.getByTestId("no-products-message");
        this.filterByPrice0_100 = page.getByText("$0 - $100");
    }

    async countProductOnPage(): Promise<Number>{
        return await this.productPrices.count();
    }

    async getProductCountResult(): Promise<Number>{
        const text = await this.productCount.innerText();
        const countResult = Number(text.split(" ")[0].trim());
        return countResult;
    }

    async filterByFormalType(){
        await this.filterByTypeFormal.click();
    }

    async filterByFootwearType(){
        await this.filterByTypeFootwear.check();
    }

    async getValueTypeInListing(): Promise<string[]>{
       const value:string[] = await this.productTypeInListing.allInnerTexts();
       const exactValue = value.map(text => text.split("-")[1].trim());
       return exactValue;
    }

    async verifyExactValueInArray(expected:string): Promise<boolean>{
        const value = await this.getValueTypeInListing();

        return value.length>0 && value.every(text => text.toLowerCase()===(expected.toLowerCase()));
    }

    async setfilterByPrice201_300(){
        await this.filterByPrice.click();
    }

    async getFilterPrice(): Promise<boolean>{
        const prices = await this.productPrices.allInnerTexts();
        const pricesFilter = prices.map(exactPrice => Number(exactPrice.split("$")[1].trim()));

        return pricesFilter.every(price => price >= 201 && price <=300);
    }

    async setFilterBySizeMedium(){
        await this.filterBySize.click();
    }

    async getFilterSizeResult(): Promise<boolean>{
        const text = await this.productMetaContainPriceAndSize.allInnerTexts();
        const sizes = text.map(texts => texts.split("|")[0].split(":")[1].trim());
        return sizes.every(size => size === "M");
    }

    async setFilterByBlackColor(){
        await this.filterByColor.click();
    }

    async getFilterColorResult(): Promise<boolean>{
        const color = await this.productMetaContainPriceAndSize.allInnerTexts();
        const colors = color.map(choose => choose.split("|")[1].split(":")[1].trim());

        return colors.every(color => color === "Black");
    }

    async sortByPriceLowtoHigh(){
        await this.sortByDropdown.selectOption({label: 'Price: Low to High'});
    }

    async sortByPriceHighToLow(){
        await this.sortByDropdown.selectOption({label: 'Price: High to Low'});
    }

    async sortByA_Z(){
        await this.sortByDropdown.selectOption({label: 'Name: A to Z'});
    }

    async sortByZ_A(){
        await this.sortByDropdown.selectOption({label: 'Name: Z to A'});
    }

    async getPricesOfProducts(): Promise<number[]>{
        const prices = await this.productPrices.allInnerTexts();
        const finalPrices = prices.map(price => Number(price.split("$")[1].trim()));
        return finalPrices;
    }

    async getPriceLowToHigh(){
        const price = await this.getPricesOfProducts();

        //using ... which is spread operator which can not cause original array value
        const sortedPrice = [...price].sort((a,b) => a - b);
        return sortedPrice;
    }

    async getPriceHighToLow(){
         const price = await this.getPricesOfProducts();

        //using ... which is spread operator which can not cause original array value
        const sortedPrice = [...price].sort((a,b) => b - a);
        return sortedPrice;
    }

    async getProductNames(){
        return await this.productNames.allInnerTexts();
    }

    async verifySearchProductName(expected:string){
        const searchProducts = await this.getProductNames();

        return searchProducts.length >0 && searchProducts.every(name => name.toLowerCase().includes(expected.toLowerCase()));
    }

    async getProductNameA_Z(){
        const productName = await this.getProductNames();
        const productNameA_Z = [...productName].sort((a,b) => a.localeCompare(b));
        return productNameA_Z;
    }

    async getProductNameZ_A(){
        const productName = await this.getProductNames();
        const productNameZ_A = [...productName].sort((a,b) => b.localeCompare(a));
        return productNameZ_A;
    }

    async setSearchText(searchInput: string){
        await this.searchBox.fill(searchInput);
    }

    async getNoProdFoundMsg(): Promise<string>{
        return await this.noProdMsg.innerText();
    }

    async onClickFirstProduct(){
        await this.addToCartBtn.first().click();
    }

    async onClickSecondProduct(){
        await this.addToCartBtn.nth(1).click();
    }

    async onClickCartLink(){
        await this.cartPageLink.click();
    }

    async getFirstProductName(){
        return await this.productNames.nth(0).innerText();
    }

    async getSecondProductName(){
        return await this.productNames.nth(1).innerText();
    }

    async getAllCombinationFilter(){
        await this.filterByTypeFormal.click();
        await this.filterByPrice.click();
        await this.filterByPrice0_100.click();
        await this.filterBySize.click();
        await this.filterByColor.click();
    }
}