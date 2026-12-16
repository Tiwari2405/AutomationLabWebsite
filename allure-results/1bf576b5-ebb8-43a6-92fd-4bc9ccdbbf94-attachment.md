# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TS_01Registration.spec.ts >> Verify with password mismatch [row4] @datadriven @master @web
- Location: tests\TS_01Registration.spec.ts:27:5

# Error details

```
TypeError: The "callback" argument must be of type function. Received type string ('5000')
```

# Page snapshot

```yaml
- generic [ref=f1e1]:
  - banner [ref=f1e2]:
    - generic [ref=f1e3]:
      - link [ref=f1e4] [cursor=pointer]:
        - /url: shop.php
        - img "QA Automation Labs" [ref=f1e5]
      - button "Toggle navigation" [ref=f1e6] [cursor=pointer]: ☰
      - generic [ref=f1e7]:
        - text:  
        - search [ref=f1e8]:
          - searchbox "Search" [ref=f1e9]
  - navigation [ref=f1e13]:
    - link "Home" [ref=f1e14] [cursor=pointer]:
      - /url: index.php
    - generic [ref=f1e15]: / Register
  - generic [ref=f1e19]:
    - generic [ref=f1e20]:
      - heading "Create your account" [level=2] [ref=f1e21]
      - list [ref=f1e22]:
        - listitem [ref=f1e23]:
          - generic [ref=f1e24]: 
          - generic [ref=f1e25]: Practice real form validation — required fields, email & phone rules, live password strength
        - listitem [ref=f1e26]:
          - generic [ref=f1e27]: 
          - generic [ref=f1e28]: "Automate every input type: text, select, radio, checkbox, date & file upload"
        - listitem [ref=f1e29]:
          - generic [ref=f1e30]: 
          - generic [ref=f1e31]: Log in afterwards and run cart → checkout → order end-to-end
      - paragraph [ref=f1e32]:
        - text: Already registered?
        - link "Sign in →" [ref=f1e33] [cursor=pointer]:
          - /url: index.php
    - generic [ref=f1e35]:
      - paragraph [ref=f1e36]:
        - text: If you already have an account with us, please login at the
        - link "login page" [ref=f1e37] [cursor=pointer]:
          - /url: index.php
        - text: .
      - heading "Your Personal Details" [level=5] [ref=f1e38]
      - generic [ref=f1e39]:
        - generic [ref=f1e40]:
          - generic [ref=f1e41]: First Name*
          - textbox "First Name*" [ref=f1e42]:
            - /placeholder: First Name
            - text: Amit
          - generic [ref=f1e43]: 4 characters
        - generic [ref=f1e44]:
          - generic [ref=f1e45]: Last Name*
          - textbox "Last Name*" [ref=f1e46]:
            - /placeholder: Last Name
            - text: Kumar
      - generic [ref=f1e47]:
        - generic [ref=f1e48]:
          - generic [ref=f1e49]: E-Mail*
          - textbox "E-Mail*" [ref=f1e50]:
            - /placeholder: E-Mail
            - text: amit101@gmail.com
        - generic [ref=f1e51]:
          - generic [ref=f1e52]: Telephone*
          - spinbutton "Telephone*" [ref=f1e53]: "9876543213"
      - generic [ref=f1e54]:
        - generic [ref=f1e55]: Gender*
        - generic [ref=f1e56]:
          - generic [ref=f1e57]:
            - radio "Male" [checked] [ref=f1e58]
            - generic [ref=f1e59]: Male
          - generic [ref=f1e60]:
            - radio "Female" [ref=f1e61]
            - generic [ref=f1e62]: Female
          - generic [ref=f1e63]:
            - radio "Other" [ref=f1e64]
            - generic [ref=f1e65]: Other
      - generic [ref=f1e66]:
        - generic [ref=f1e67]:
          - generic [ref=f1e68]: Date of Birth*
          - textbox "Date of Birth" [ref=f1e69]: 1997-05-24
        - generic [ref=f1e70]:
          - generic [ref=f1e71]: Country*
          - combobox "Country" [ref=f1e72]:
            - option "Select Country"
            - option "India" [selected]
            - option "United States"
            - option "United Kingdom"
            - option "Canada"
            - option "Australia"
            - option "Germany"
      - generic [ref=f1e73]:
        - generic [ref=f1e74]: Interests
        - generic [ref=f1e75]:
          - generic [ref=f1e76]:
            - checkbox "Fashion" [ref=f1e77]
            - generic [ref=f1e78]: Fashion
          - generic [ref=f1e79]:
            - checkbox "Electronics" [checked] [ref=f1e80]
            - generic [ref=f1e81]: Electronics
          - generic [ref=f1e82]:
            - checkbox "Sports" [ref=f1e83]
            - generic [ref=f1e84]: Sports
          - generic [ref=f1e85]:
            - checkbox "Books" [ref=f1e86]
            - generic [ref=f1e87]: Books
      - generic [ref=f1e88]:
        - generic [ref=f1e89]: Profile Photo
        - generic [ref=f1e90]:
          - button "Profile Photo" [ref=f1e91]
          - generic [ref=f1e92]: Choose file Browse
      - heading "Your Password" [level=5] [ref=f1e93]
      - generic [ref=f1e94]:
        - generic [ref=f1e95]:
          - generic [ref=f1e96]: Password*
          - generic [ref=f1e97]:
            - textbox "Password*" [ref=f1e98]:
              - /placeholder: Password
              - text: Test@12345
            - button "Show password" [ref=f1e100] [cursor=pointer]:
              - generic [ref=f1e101]: 
          - progressbar [ref=f1e103]
          - generic [ref=f1e104]: "Password strength: Strong"
        - generic [ref=f1e105]:
          - generic [ref=f1e106]: Password Confirm*
          - generic [ref=f1e107]:
            - textbox "Password Confirm*" [active] [ref=f1e108]:
              - /placeholder: Password Confirm
              - text: Test@123
            - button "Show password" [ref=f1e110] [cursor=pointer]:
              - generic [ref=f1e111]: 
      - generic [ref=f1e112]:
        - status
        - button "Register" [ref=f1e113] [cursor=pointer]
  - paragraph [ref=f1e117]:
    - text: © 2026
    - link "QA Automation Labs" [ref=f1e118] [cursor=pointer]:
      - /url: "#"
    - text: . All Rights Reserved.
  - link "Back to top" [ref=f1e119] [cursor=pointer]:
    - /url: "#"
    - generic [ref=f1e120]: 
  - generic [ref=f1e121]:
    - button "Inspect locators" [ref=f1e122] [cursor=pointer]:
      - generic [ref=f1e123]: 
    - button "Toggle dark mode" [ref=f1e124] [cursor=pointer]:
      - generic [ref=f1e125]: 
    - button "Toggle challenge mode" [ref=f1e126] [cursor=pointer]:
      - generic [ref=f1e127]: 
```

# Test source

```ts
  1  | import { register } from "module";
  2  | import {test, expect} from "../fixtures/pageFixture";
  3  | import { HomePage } from "../pages/homePage";
  4  | import {DataProvider} from "../utils/DataReader";
  5  | import {RandomDataUtil} from "../utils/dataGenerator";
  6  | import path from 'path';
  7  | 
  8  | interface resgisterDataFormat{
  9  |     testName: string;
  10 |     firstName: string;
  11 |     lastName: string;
  12 |     email: string;
  13 |     telephone: string;
  14 |     gender: string;
  15 |     dateOfBirth: string;
  16 |     country: string;
  17 |     interests?: string[];
  18 |     password: string;
  19 |     confirmPassword: string;
  20 |     expectedResult: string;
  21 | }
  22 | const registrationData: resgisterDataFormat[] = DataProvider.readJson
  23 |                                         (path.resolve(__dirname, "../test-Data/registration-data.json"));
  24 | 
  25 | registrationData.forEach((data, index)=>{
  26 | 
  27 |     test(`Verify ${data.testName} [row${index+1}] @datadriven @master @web`, async({homePage, registerPage})=>{
  28 |         await homePage.onClickRegisterLink();
  29 |         await registerPage.getFirstName(data.firstName);
  30 |         await registerPage.getLastName(data.lastName);
  31 |         await registerPage.getEmail(data.email);
  32 |         await registerPage.getTelephoneNo(data.telephone);
  33 |         await registerPage.selectGender(data.gender);
  34 |         await registerPage.selectDateOfBirth(data.dateOfBirth);
  35 |         await registerPage.selectCountry(data.country);
  36 |         await registerPage.selectIntrest(data.interests ?? []);
  37 |         await registerPage.getPassword(data.password);
  38 |         await registerPage.getConfPass(data.confirmPassword);
> 39 |         setTimeout("5000");
     |         ^ TypeError: The "callback" argument must be of type function. Received type string ('5000')
  40 |     })
  41 | });                                      
  42 | 
  43 | 
  44 | 
```