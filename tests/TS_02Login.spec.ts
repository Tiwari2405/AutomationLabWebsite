import {test, expect} from "../fixtures/pageFixture";
import { DataProvider } from "../utils/DataReader";
import path from 'path';

//we have used this interface to define the structure of the object coming from the json
//It will help us to identify the missmatches if any
interface loginDataRow{
    testName: string;
    email: string;
    password: string;
    status: string;
}

//capturing the login data from the json file
const loginData: loginDataRow[] = DataProvider.readJson(path.resolve(__dirname,"../test-Data/login-data.json"));

//using forEach method to pic each data by index for the data driven testing
loginData.forEach((data, index)  => {

    test(`Data Driven ${data.testName} [row ${index+1}] @datadriven @master @web`, async({homePage}) =>{
        
        //storing email and password from the json
        const email = data.email.trim();
        const pass = data.password.trim();
        
        if(email){
            await homePage.setEmail(email);
        }

        if(pass){
            await homePage.setPassword(pass);
        }

        await homePage.onClickLoginBtn();

        if(data.status === "valid"){
            expect(homePage.getLoginSuccessMsg).toBeTruthy();
        }

        else{
            expect(homePage.loginFailureMsg).toBeTruthy();
        }
    });
});