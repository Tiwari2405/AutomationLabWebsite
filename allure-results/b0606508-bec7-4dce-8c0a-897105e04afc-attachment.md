# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TS_01Registration.spec.ts >> Verify with password mismatch [row4] @datadriven @master @web
- Location: tests\TS_01Registration.spec.ts:27:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('regpassword')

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
          - textbox "Date of Birth" [ref=f1e69]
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
            - checkbox "Electronics" [checked] [active] [ref=f1e80]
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
            - button "Show password" [ref=f1e100] [cursor=pointer]:
              - generic [ref=f1e101]: 
          - generic [ref=f1e102]:
            - progressbar
        - generic [ref=f1e103]:
          - generic [ref=f1e104]: Password Confirm*
          - generic [ref=f1e105]:
            - textbox "Password Confirm*" [ref=f1e106]:
              - /placeholder: Password Confirm
            - button "Show password" [ref=f1e108] [cursor=pointer]:
              - generic [ref=f1e109]: 
      - generic [ref=f1e110]:
        - status
        - button "Register" [ref=f1e111] [cursor=pointer]
  - paragraph [ref=f1e115]:
    - text: © 2026
    - link "QA Automation Labs" [ref=f1e116] [cursor=pointer]:
      - /url: "#"
    - text: . All Rights Reserved.
  - link "Back to top" [ref=f1e117] [cursor=pointer]:
    - /url: "#"
    - generic [ref=f1e118]: 
  - generic [ref=f1e119]:
    - button "Inspect locators" [ref=f1e120] [cursor=pointer]:
      - generic [ref=f1e121]: 
    - button "Toggle dark mode" [ref=f1e122] [cursor=pointer]:
      - generic [ref=f1e123]: 
    - button "Toggle challenge mode" [ref=f1e124] [cursor=pointer]:
      - generic [ref=f1e125]: 
```

# Test source

```ts
  24  | 
  25  |     constructor(page: Page){
  26  |         this.page = page;
  27  |         
  28  |         this.firstName = page.locator("#regfirstname");
  29  |         this.lastName = page.locator("#reglastname");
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
  52  |         return await this.lastName.fill(lname);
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
> 124 |     await this.password.fill(pass);
      |                         ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  125 |   }
  126 | 
  127 |   async getConfPass(confPass: string){
  128 |     await this.confPassword.fill(confPass);
  129 |   }
  130 | }
```