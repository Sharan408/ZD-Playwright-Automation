import { expect, Page } from "@playwright/test";
import { SignInLocators } from "../Locators/signIn.loc";
import { SignInData } from "../TestData/signIn.data";

export class SignInPage{

    readonly page:Page;
 
    constructor(page:Page){
         this.page=page;
    }

    async enterUsername():Promise<this>{
        await this.page.locator(SignInLocators.USERNAME).fill(SignInData.USERNAME);
        return this;
    }

    async enterPassword():Promise<this>{
        await this.page.locator(SignInLocators.PASSWORD).fill(SignInData.PASSWORD);
        return this;
    }

    async clickOnSubmitButton():Promise<this>{
        await this.page.locator(SignInLocators.SUBMIT_BTN).click();
        return this;
    }

    async signIn(){
        await this.enterUsername();
        await this.enterPassword();
        await this.clickOnSubmitButton();
    }
}
