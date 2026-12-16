import {Page, Locator} from "@playwright/test";

export class ProductCategoryPage{

    readonly page: Page;
    
    readonly category: Locator;
    readonly mensFashion: Locator;
    readonly womenFashion: Locator;
    readonly kidsFashion: Locator;
    readonly elctronicItems: Locator;
    readonly logoutBtn: Locator;
    readonly categoryOffer: Locator;

    constructor (page:Page){

        this.page = page;
        
        this.category = page.locator(".offer-text h3");
        this.mensFashion = page.locator("a[data-testid='shop-now-mens-wear']");
        this.womenFashion = page.locator("a[data-testid='shop-now-womens-wear']");
        this.kidsFashion = page.locator("a[data-testid='shop-now-kids-wear']");
        this.elctronicItems = page.locator("a[data-testid='shop-now-electronics']");
        this.logoutBtn = page.locator("#logoutBtn");
        this.categoryOffer = page.locator(".offer-text h6");
    }

    async getProductCategoryCount(): Promise<number>{
        return await this.category.count();
    }
    
    async onClickMensFashion(): Promise<void>{
        await this.mensFashion.click();
    }

    async onClickLogOutBtn(): Promise<void>{
        await this.logoutBtn.click();
    }

    async getFirstProductCategoryTitle(): Promise<string>{
        const firstCategoryTitle = (await this.category.nth(0).innerText()).trim();
        return firstCategoryTitle;
    }

    async getElectronicCategoryOffer(): Promise<number>{
        const offerText = await this.categoryOffer.nth(3).innerText();
        const offerPercent = Number(offerText.split(" ")[1].replace("%", ""));
        return offerPercent;
    }
}