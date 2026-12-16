# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TS_01Registration.spec.ts >> Verify with mandatory fields [row1] @datadriven @master @web
- Location: tests\TS_01Registration.spec.ts:27:5

# Error details

```
Error: locator.fill: Target page, context or browser has been closed
Call log:
  - waiting for locator('reglastname')

```

# Test source

```ts
  1   | import {Page, Locator} from "@playwright/test";
  2   | 
  3   | export class RegistrationPage {
  4   | 
  5   |     readonly page: Page;
  6   | 
  7   |     readonly firstName: Locator;
  8   |     readonly lastName: Locator;
  9   |     readonly emailID: Locator;
  10  |     readonly telephone: Locator;
  11  |     readonly genderMale: Locator;
  12  |     readonly genderFemale: Locator;
  13  |     readonly genderOther: Locator;
  14  |     readonly dob: Locator;
  15  |     readonly country: Locator;
  16  |     readonly intrestFashion: Locator;
  17  |     readonly intrestElectronics: Locator;
  18  |     readonly intrestSports: Locator;
  19  |     readonly intrestBooks: Locator;
  20  |     readonly profilePhoto: Locator;
  21  |     readonly password: Locator;
  22  |     readonly confPassword: Locator;
  23  |     readonly registerBtn: Locator;
  24  | 
  25  |     constructor(page: Page){
  26  |         this.page = page;
  27  |         
  28  |         this.firstName = page.locator("#regfirstname");
  29  |         this.lastName = page.locator("reglastname");
  30  |         this.emailID = page.locator("#regemail");
  31  |         this.telephone = page.locator('#regphone');
  32  |         this.genderMale = page.locator("#genderMale");
  33  |         this.genderFemale = page.locator("#genderFemale");
  34  |         this.genderOther = page.locator("#genderOther");
  35  |         this.dob = page.locator("#regdob");
  36  |         this.country = page.locator("#regcountry");
  37  |         this.intrestFashion = page.locator("#interestFashion");
  38  |         this.intrestElectronics = page.locator("#interestElectronics");
  39  |         this.intrestSports = page.locator("#interestSports");
  40  |         this.intrestBooks = page.locator("#interestBooks");
  41  |         this.profilePhoto = page.locator("#regphoto");
  42  |         this.password = page.locator("regpassword");
  43  |         this.confPassword = page.locator("regconfirmpassword");
  44  |         this.registerBtn = page.locator("registerBtn");
  45  |     }
  46  | 
  47  |     async getFirstName(fname: string){
  48  |         return await this.firstName.fill(fname);
  49  |     }
  50  | 
  51  |     async getLastName(lname: string){
> 52  |         return await this.lastName.fill(lname);
      |                                    ^ Error: locator.fill: Target page, context or browser has been closed
  53  |     }
  54  | 
  55  |     async getEmail(email: string){
  56  |         return await this.emailID.fill(email);
  57  |     }
  58  | 
  59  |     async getTelephoneNo(phone: string){
  60  |         return await this.telephone.fill(phone);
  61  |     }
  62  | 
  63  | 
  64  |     async selectGender(gender: string) {
  65  | 
  66  |     switch (gender) {
  67  | 
  68  |         case "Male":
  69  |             await this.genderMale.check();
  70  |             break;
  71  | 
  72  |         case "Female":
  73  |             await this.genderFemale.check();
  74  |             break;
  75  | 
  76  |         case "Other":
  77  |             await this.genderOther.check();
  78  |             break;
  79  | 
  80  |         default:
  81  |             throw new Error(`Invalid gender: ${gender}`);
  82  |      }
  83  |    }
  84  | 
  85  |    async selectDateOfBirth(dob: string) {
  86  | 
  87  |     const [month, day, year] = dob.split("/");
  88  | 
  89  |     const formattedDOB = `${year}-${month}-${day}`;
  90  | 
  91  |     await this.dob.fill(formattedDOB);
  92  |   }
  93  | 
  94  |   async selectCountry(countryName: string){
  95  |     await this.country.selectOption({label: countryName});
  96  |   }
  97  | 
  98  |   async selectIntrest(intrests: string[]){
  99  |     
  100 |     for(const intrest of intrests){
  101 | 
  102 |         switch(intrest){
  103 | 
  104 |             case "Fashion":
  105 |                 await this.intrestFashion.check();
  106 |                 break;
  107 | 
  108 |             case "Electronics":
  109 |                 await this.intrestElectronics.check();
  110 |                 break;
  111 | 
  112 |             case "Sports":
  113 |                 await this.intrestSports.check();
  114 |                 break;
  115 | 
  116 |             case "Books":
  117 |                 await this.intrestBooks.check();
  118 |                 break;
  119 |         }
  120 |     }
  121 |   }
  122 | 
  123 |   async getPassword(pass: string){
  124 |     await this.password.fill(pass);
  125 |   }
  126 | 
  127 |   async getConfPass(confPass: string){
  128 |     await this.confPassword.fill(confPass);
  129 |   }
  130 | }
```