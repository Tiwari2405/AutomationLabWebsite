import {Page, Locator} from "@playwright/test";

export class CartPage{

    readonly page: Page;

    readonly prodNamesInCart: Locator;
    readonly prodCountInCart: Locator;
    readonly prodPrices: Locator;
    readonly prodQuantity: Locator;
    readonly prodTotalPrice: Locator;
    readonly prodDeleteBtn: Locator;
    readonly checkOutBtn: Locator;
    readonly cartTotalPrice: Locator;


    constructor(page: Page){

        this.page = page;

        this.prodCountInCart = page.locator("[data-testid^='cart-row-']");
        this.prodPrices = page.locator("[data-testid^='cart-item-price']");
        this.prodNamesInCart = page.locator("[data-testid^='cart-item-name-']");
        this.prodQuantity = page.locator("[data-testid^='cart-qty']");
        this.prodTotalPrice = page.locator("[data-testid^='cart-item-total']");
        this.prodDeleteBtn = page.locator("[data-testid^='cart-remove']");
        this.checkOutBtn = page.locator("#checkoutBtn");
        this.cartTotalPrice = page.getByTestId("cart-total");
    }

    async productCountOnCartPage(){
        return await this.prodCountInCart.count();
    }

    async getFirstProductName(){
        return (await this.prodNamesInCart.nth(0).innerText()).trim();
    }

    async getSecondProductName(){
        return (await this.prodNamesInCart.nth(1).innerText()).trim();
    }

    async getFirstProdPrice(){
        const price = await this.prodPrices.nth(0).innerText();
        return Number(price.split("$")[1].trim());
    }

    async getTotalPriceOfFirst(){
        const price = await this.prodTotalPrice.nth(0).innerText();
        return Number(price.split("$")[1].trim());
    }

    async productQuantityIncreased(qty: string){
        await this.prodQuantity.nth(0).clear();
        await this.prodQuantity.nth(0).fill(qty);
        await this.page.keyboard.press("Enter");
    }

    async checkPriceisDoubled():Promise<number>{
        const updatedPrice = (await this.prodTotalPrice.nth(0).innerHTML()).split("$")[1].trim();
        return Number(updatedPrice);
    }

    async onClickDeleteFirstProd(){

        await this.prodDeleteBtn.nth(0).click();
    }

    async isFirstProductExist(){

        const text = await this.prodNamesInCart.nth(0).innerText();
        const text2 = "Black T-Shirt"
        return text !== text2;
    }

    async totalPriceOfProducts(){

        const firstProdPrice = (await this.prodTotalPrice.nth(0).innerText()).split("$")[1].trim();
        const secondProdPrice = (await this.prodTotalPrice.nth(1).innerText()).split("$")[1].trim();

        const totalPrice = Number(firstProdPrice) + Number(secondProdPrice);
        return totalPrice;
    }

    async totalPriceOnCart(){

        const cartTotal = (await this.cartTotalPrice.innerText()).replace("Total:", "").replace("$", "").trim();
        return Number(cartTotal);
    }

    async onClickCheckoutBtn(){

        await this.checkOutBtn.click();
    }
}