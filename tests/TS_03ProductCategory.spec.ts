import {test, expect} from "../fixtures/pageFixture";

test.beforeEach(async({homePage})=>{
    await homePage.loginEmail.fill("demo@demo.com");
    await homePage.loginPassword.fill("demo");
    await homePage.onClickLoginBtn();
});

test("Verify category count", async({productCategoryPage})=>{

    //After login this homepPage will open afer that we put assertinon
    expect(await productCategoryPage.getProductCategoryCount()).toBe(4);
});

test("Verify logout is working properly:", async({productCategoryPage, homePage})=>{

    await productCategoryPage.onClickLogOutBtn();
    expect(homePage.loginBtn).toBeVisible();
});

test("Verify first category should be Men Fashion", async({productCategoryPage})=>{
    
    const actualText:string = await productCategoryPage.getFirstProductCategoryTitle();
    const expectedText:string = "Men Fashion";

    expect(actualText).toEqual(expectedText);
});

test("Verify electronic item discount is showing", async({productCategoryPage})=>{

    const actualOfferPercent:number = await productCategoryPage.getElectronicCategoryOffer();
    const expectedOfferPercent:number = 45;

    expect(actualOfferPercent).toEqual(expectedOfferPercent);
});

