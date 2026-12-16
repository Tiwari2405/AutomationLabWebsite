import {Page, Locator} from "@playwright/test";

export class RegistrationPage {

    readonly page: Page;

    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly emailID: Locator;
    readonly telephone: Locator;
    readonly genderMale: Locator;
    readonly genderFemale: Locator;
    readonly genderOther: Locator;
    readonly dob: Locator;
    readonly country: Locator;
    readonly intrestFashion: Locator;
    readonly intrestElectronics: Locator;
    readonly intrestSports: Locator;
    readonly intrestBooks: Locator;
    readonly profilePhoto: Locator;
    readonly password: Locator;
    readonly confPassword: Locator;
    readonly registerBtn: Locator;

    constructor(page: Page){
        this.page = page;
        
        this.firstName = page.locator("#regfirstname");
        this.lastName = page.locator("#reglastname");
        this.emailID = page.locator("#regemail");
        this.telephone = page.locator('#regphone');
        this.genderMale = page.locator("#genderMale");
        this.genderFemale = page.locator("#genderFemale");
        this.genderOther = page.locator("#genderOther");
        this.dob = page.locator("#regdob");
        this.country = page.locator("#regcountry");
        this.intrestFashion = page.locator("#interestFashion");
        this.intrestElectronics = page.locator("#interestElectronics");
        this.intrestSports = page.locator("#interestSports");
        this.intrestBooks = page.locator("#interestBooks");
        this.profilePhoto = page.locator("#regphoto");
        this.password = page.locator("#regpassword");
        this.confPassword = page.locator("#regconfirmpassword");
        this.registerBtn = page.locator("#registerBtn");
    }

    async getFirstName(fname: string){
        return await this.firstName.fill(fname);
    }

    async getLastName(lname: string){
        return await this.lastName.fill(lname);
    }

    async getEmail(email: string){
        return await this.emailID.fill(email);
    }

    async getTelephoneNo(phone: string){
        return await this.telephone.fill(phone);
    }


    async selectGender(gender: string) {

    switch (gender) {

        case "Male":
            await this.genderMale.check();
            break;

        case "Female":
            await this.genderFemale.check();
            break;

        case "Other":
            await this.genderOther.check();
            break;

        default:
            throw new Error(`Invalid gender: ${gender}`);
     }
   }

   async selectDateOfBirth(dob: string) {

    const [month, day, year] = dob.split("/");

    const formattedDOB = `${year}-${month}-${day}`;

    await this.dob.fill(formattedDOB);
  }

  async selectCountry(countryName: string){
    await this.country.selectOption({label: countryName});
  }

  async selectIntrest(intrests: string[]){
    
    for(const intrest of intrests){

        switch(intrest){

            case "Fashion":
                await this.intrestFashion.check();
                break;

            case "Electronics":
                await this.intrestElectronics.check();
                break;

            case "Sports":
                await this.intrestSports.check();
                break;

            case "Books":
                await this.intrestBooks.check();
                break;
        }
    }
  }

  async getPassword(pass: string){
    await this.password.fill(pass);
  }

  async getConfPass(confPass: string){
    await this.confPassword.fill(confPass);
  }
}