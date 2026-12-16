import {test, expect} from "../fixtures/pageFixture";
import dotenv from 'dotenv';
dotenv.config();

test.beforeEach("Login needed before each test", async({homePage, productCategoryPage})=>{
    await homePage.loginEmail.fill("demo@demo.com");
    await homePage.loginPassword.fill("demo");
    await homePage.onClickLoginBtn();
    await productCategoryPage.onClickMensFashion();
});

test("Verify search with valid product name", async({productListingPage})=>{

    //filling value to search
    await productListingPage.setSearchText(process.env.VALID_PROD_SEARCH!);

    //Expected text should be present in search 
    const expectedValue = process.env.VALID_PROD_SEARCH!;

    //Calling method in which we are expecting above expected text includes in search array
    const expected = await productListingPage.verifySearchProductName(expectedValue);

    expect(expected).toBeTruthy();
});

test("Verify search with Invalid product name", async({productListingPage})=>{
    
    await productListingPage.setSearchText(process.env.INVALID_PROD_SEARCH!);

    expect(await productListingPage.getNoProdFoundMsg()).toContain("No products found");
});

test("Verify the product count is display correctly", async({productListingPage})=>{

    const actualCount = await productListingPage.countProductOnPage();
    const expectedCount = await productListingPage.getProductCountResult();

    expect(actualCount).toEqual(expectedCount);
});

test("Verify filter by Formal Type", async({productListingPage})=>{

    await productListingPage.filterByFormalType();
    
    const expectedText = "Formal";
    
    const expected = await productListingPage.verifyExactValueInArray(expectedText);

    expect(expected).toBeTruthy();
});

test("Verify filter by Foooter Type", async({productListingPage})=>{

    await productListingPage.filterByFootwearType();
    const actual = await productListingPage.getValueTypeInListing();
    const expected = "Footwear";

    expect(actual.some(text => text.toLowerCase().includes(expected.toLowerCase())));
});

test("Verify filter by specific price range", async({productListingPage})=>{

    await productListingPage.setfilterByPrice201_300();
    expect(await productListingPage.getFilterPrice()).toBeTruthy();
});

test("Verify Filter By size of the Product", async({productListingPage})=>{

    await productListingPage.setFilterBySizeMedium();
    expect(await productListingPage.getFilterSizeResult()).toBeTruthy();
});

test("Verify filter by color", async({productListingPage})=>{

    await productListingPage.setFilterByBlackColor();
    expect(await productListingPage.getFilterColorResult()).toBeTruthy();
});

test("Verify filter sort by A - Z product names", async({productListingPage})=>{

    await productListingPage.sortByA_Z();
    const actual = await productListingPage.getProductNameA_Z();
    const expected = await productListingPage.getProductNames();

    expect(actual).toEqual(expected);
});

test("Verify filter sort low to High price", async({productListingPage})=>{

    await productListingPage.sortByPriceLowtoHigh();
    const actual = await productListingPage.getPriceLowToHigh();
    const expected = await productListingPage.getPricesOfProducts();

    expect(actual).toEqual(expected);
});