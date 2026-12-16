import {test, expect} from "../fixtures/pageFixture";

test.beforeEach("Login needed before each test", async({homePage,productCategoryPage,productListingPage})=>{
    await homePage.loginEmail.fill("demo@demo.com");
    await homePage.loginPassword.fill("demo");
    await homePage.onClickLoginBtn();
    await productCategoryPage.onClickMensFashion();
    await productListingPage.onClickFirstProduct();
    await productListingPage.onClickCartLink();
});

test("Verify Checkout btn", async({cartPage,checkOutPage})=>{

    await cartPage.onClickCheckoutBtn();
    const actualText = await checkOutPage.isBilllingHeadinIsPresent();

    expect(actualText).toBeTruthy();
});

test("Verify total price to be eqaual on checkOutPage", async({cartPage, checkOutPage})=>{

    const totalPriceOnCart = await cartPage.totalPriceOnCart();
    await cartPage.onClickCheckoutBtn();

    const totalPriceOnCheckout = await checkOutPage.getTotalPriceOnCheckout();

    expect(totalPriceOnCheckout).toBe(totalPriceOnCart);
});

test("Verify checkout flow", async({cartPage,checkOutPage})=>{

    await cartPage.onClickCheckoutBtn();
    await checkOutPage.getBillingDetails(
        "Ankit", "Tiwari", "tiwarianku2001@gmail.com", "9680868542", "Delhi", "Delhi", "Delhi", "110085"
    );

    await checkOutPage.onClickContinueBtn();
    await checkOutPage.onClickPlaceOrderBn();

    expect(checkOutPage.getSuccesMsg).toBeTruthy();
});