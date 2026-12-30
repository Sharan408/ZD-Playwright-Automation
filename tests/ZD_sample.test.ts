import { test, expect } from '@playwright/test';
import '../Src/hooks'
import { SignInPage } from '../Src/Pages/signIn.page';
import { GeneralFunctionPage } from '../Src/Pages/generalFunctions.page';
import {Pages} from '../Src/TestData/General.data';

test.describe('First TC in BC ON Prem',()=>{

    test('Create a record in purchase order', async ({page})=>{
      
        const signInPage          = new SignInPage(page);
        const generalFunctionPage = new GeneralFunctionPage(page);

        await signInPage.signIn();
        await generalFunctionPage.navigateToPage(Pages.PURCHASE_ORDERS_PAGE);


    })

})