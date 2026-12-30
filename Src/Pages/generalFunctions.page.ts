import { expect, Page, FrameLocator  } from "@playwright/test";
import { GeneralLocators, Form } from "../Locators/generalLocators.loc";

export class GeneralFunctionPage{
    readonly page: Page;

    constructor(page:Page){
        this.page = page;
    }

    // DESCRIPTION : Click Search Button in Product Menu Bar
    async clickSearchInProductMenuBar(){
        await this.page.locator(GeneralLocators.SEARCH_BTN_IN_PRODUCT_MENU_BAR).click();
    }

    // DESCRIPTION: Identifies and accesses the Designer Client iframe.
    getDesignerClientFrame(): FrameLocator {

        return this.page.frameLocator(
            GeneralLocators.DESIGNER_CLIENT_FRAME
        );
    }

    // DESCRIPTION: Enters the specified text into the Search Dialog.
    async enterTextInSearchDialog(text: string): Promise<this> {

        const loc = Form.PAGE_SEARCH_FORM +
                    GeneralLocators.SEARCH_FIELD;

        await this.getDesignerClientFrame()
            .locator(loc)
            .fill(text);

        return this;
    }

    // DESCRIPTION: Selects the specified page from the Search Dialog.
    async selectPageFromSearchDialog(text: string): Promise<this> {

        const loc = Form.PAGE_SEARCH_FORM +
                    GeneralLocators.PAGE_NAME.replace('%s', text);

        await this.getDesignerClientFrame()
            .locator(loc)
            .click();

        return this;
    }

    // DESCRIPTION: Navigates to the specified page using Product Menu Bar Search.
    async navigateToPage(pageName: string): Promise<this> {

        await this.clickSearchInProductMenuBar();
        await this.enterTextInSearchDialog(pageName);
        await this.selectPageFromSearchDialog(pageName);

        return this;
    }
}