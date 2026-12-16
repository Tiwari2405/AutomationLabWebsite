import {test, expect} from "../fixtures/pageFixture";

test.beforeEach("Login needed before each test", async({homePage,productCategoryPage,productListingPage})=>{
    await homePage.loginEmail.fill("demo@demo.com");
    await homePage.loginPassword.fill("demo");
    await homePage.onClickLoginBtn();
    await productCategoryPage.onClickMensFashion();
    await productListingPage.onClickFirstProduct();
    await productListingPage.onClickSecondProduct();
});

test("Verify add to cart functionality", async({productListingPage,cartPage})=>{

    await productListingPage.onClickCartLink();
    const actualCount = await cartPage.productCountOnCartPage();
    const expectedCount = 2;

    expect(actualCount).toEqual(expectedCount);
});

test("Verify product name added in the cart is same", async({productListingPage,cartPage})=>{

    const firstProd = await productListingPage.getFirstProductName();
    const secondProd = await productListingPage.getSecondProductName();

    await productListingPage.onClickCartLink();

    const firstProdOnCart = await cartPage.getFirstProductName();
    const secondProdOnCart = await cartPage.getSecondProductName();

    expect(firstProdOnCart).toEqual(firstProd);
    expect(secondProdOnCart).toEqual(secondProd);
});

test("Verify product price and total price to be same",async({productListingPage,cartPage})=>{

    await productListingPage.onClickCartLink();

    const prodprice = await cartPage.getFirstProdPrice();
    const podTotalPrice = await cartPage.getTotalPriceOfFirst();

    expect(prodprice).toEqual(podTotalPrice);
});

test("Verify prices of the product when the qunatity is changed", async({productListingPage,cartPage})=>{

    await productListingPage.onClickCartLink();
    const initalPrice = await cartPage.getTotalPriceOfFirst();

    await cartPage.productQuantityIncreased("2");

    const priceAfterQtyIncreased = initalPrice*2;
    const actualPriceAfterQtyIncreased = await cartPage.checkPriceisDoubled();

    expect(actualPriceAfterQtyIncreased).toEqual(priceAfterQtyIncreased);
});

test("Verify the delete product from the cart", async({productListingPage,cartPage})=>{

    await productListingPage.onClickCartLink();
    await cartPage.onClickDeleteFirstProd();

    expect(await cartPage.isFirstProductExist()).toBeTruthy();
});

test("Verify total amount of the products in cart", async({productListingPage,cartPage})=>{
    
    await productListingPage.onClickCartLink();

    const totalPriceOfProducts = await cartPage.totalPriceOfProducts();
    const totalPriceOnCart = await cartPage.totalPriceOnCart();

    expect(totalPriceOnCart).toEqual(totalPriceOfProducts);
});