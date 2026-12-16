import {Page, Locator} from "@playwright/test";
import { stat } from "node:fs";

export class CheckOutPage{

    readonly page: Page;

    readonly billingHeading: Locator;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly emailId: Locator;
    readonly phoneNo: Locator;
    readonly address: Locator;
    readonly states: Locator;
    readonly city: Locator;
    readonly pincode: Locator;
    readonly totalPrice: Locator;
    readonly continueBtn: Locator;
    readonly placeOrderBtn: Locator;
    readonly orderplaceMsg: Locator;

    constructor(page: Page){

        this.page = page;

        this.billingHeading = page.getByText('Billing Address');
        this.firstName = page.locator("#firstname");
        this.lastName = page.locator("#lastname");
        this.emailId = page.locator("#email");
        this.phoneNo = page.locator("#phone");
        this.address = page.locator("#address");
        this.states = page.locator("#states");
        this.city = page.locator("#city");
        this.pincode = page.locator("#pincode");
        this.totalPrice = page.locator("#totalPrice");
        this.continueBtn = page.locator("#continue");
        this.placeOrderBtn = page.getByTestId("place-order-btn");
        this.orderplaceMsg = page.getByTestId("order-success-message");
    }

    async isBilllingHeadinIsPresent(){
        return await this.firstName.isVisible();
    }

    async getBillingDetails(fname: string, lname:string, email: string, phone:string, add:string, state: string, city: string, pincode: string){
        await this.firstName.fill(fname);
        await this.lastName.fill(lname);
        await this.emailId.fill(email);
        await this.phoneNo.fill(phone);
        await this.address.fill(add);
        await this.states.fill(state);
        await this.city.fill(city);
        await this.pincode.fill(pincode);
    }

    async getTotalPriceOnCheckout(){
        const price = (await this.totalPrice.innerText()).replace("$", "").trim();
        return Number(price);
    }

    async onClickContinueBtn(){
        await this.continueBtn.click();
    }

    async onClickPlaceOrderBn(){
        await this.placeOrderBtn.click();
    }

    async getSuccesMsg(){
        return await this.orderplaceMsg.isVisible();
    }
}