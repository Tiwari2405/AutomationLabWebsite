import {test as base} from "@playwright/test";
import { HomePage } from "../pages/homePage";
import { RegistrationPage } from "../pages/registrationPage";
import { ProductCategoryPage } from "../pages/productCategoryPage";
import { ProductListingPage } from "../pages/productListingPage";
import { CartPage } from "../pages/cartPage";
import { CheckOutPage } from "../pages/checkOutPage";

import dotenv from 'dotenv';
dotenv.config();

const URL = process.env.WEB_URL!;

type pageFixture = {
    homePage: HomePage;
    registerPage: RegistrationPage;
    productCategoryPage: ProductCategoryPage;
    productListingPage: ProductListingPage;
    cartPage: CartPage;
    checkOutPage: CheckOutPage;
};

export const test = base.extend<pageFixture>({
    homePage: async({page}, use)=>{
        await page.goto(URL);
        use(new HomePage(page));
    },

    registerPage: async({page}, use)=> {
        use(new RegistrationPage(page));
    },

    productCategoryPage: async({page}, use)=> {
        use(new ProductCategoryPage(page));
    },

    productListingPage: async({page}, use)=>{
        use(new ProductListingPage(page));
    },

    cartPage: async({page}, use)=>{
        use(new CartPage(page));
    },

    checkOutPage: async({page}, use)=>{
        use(new CheckOutPage(page));
    }
});

export {expect} from "@playwright/test";