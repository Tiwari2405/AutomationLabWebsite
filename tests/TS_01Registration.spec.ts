import {test, expect} from "../fixtures/pageFixture";
import {DataProvider} from "../utils/DataReader";
import path from 'path';

interface resgisterDataFormat{
    testName: string;
    firstName: string;
    lastName: string;
    email: string;
    telephone: string;
    gender: string;
    dateOfBirth: string;
    country: string;
    interests?: string[];
    password: string;
    confirmPassword: string;
    expectedResult: string;
}
const registrationData: resgisterDataFormat[] = DataProvider.readJson
                                        (path.resolve(__dirname, "../test-Data/registration-data.json"));

registrationData.forEach((data, index)=>{

    test(`Verify ${data.testName} [row${index+1}] @datadriven @master @web`, async({homePage, registerPage})=>{
        await homePage.onClickRegisterLink();
        await registerPage.getFirstName(data.firstName);
        await registerPage.getLastName(data.lastName);
        await registerPage.getEmail(data.email);
        await registerPage.getTelephoneNo(data.telephone);
        await registerPage.selectGender(data.gender);
        await registerPage.selectDateOfBirth(data.dateOfBirth);
        await registerPage.selectCountry(data.country);
        await registerPage.selectIntrest(data.interests ?? []);
        await registerPage.getPassword(data.password);
        await registerPage.getConfPass(data.confirmPassword);
        
        //This page is not redirecting to the homepage
        //now we only put expect here in if else condtion

        if(data.expectedResult === "success"){

        }
        else{

        }
    })
});                                      


