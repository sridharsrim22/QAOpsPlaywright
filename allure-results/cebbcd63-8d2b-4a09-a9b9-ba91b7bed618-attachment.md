# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Eventhubapi.spec.js >> Sritest
- Location: tests\Eventhubapi.spec.js:23:1

# Error details

```
TypeError: Cannot read properties of undefined (reading 'request')
```

# Test source

```ts
  1  | const { test, playwright,request } = require("@playwright/test");
  2  | const { Loginpage } = require("../utills/Loginpage")
  3  | const { apilogin } = require("../apiutils/apilogin")
  4  | const { dashboardpage } = require("../utills/dashboardpage")
  5  | const { Eventbooking } = require("../utills/Eventbooking")
  6  | let username = 'Sridharsrim22@gmail.com'
  7  | let passwords = 'Sridhar@123'
  8  | let Eventname = 'SriTest';
  9  | let loginpayload = { email: "Sridharsrim22@gmail.com", password: "Sridhar@123" }
  10 | let token;
  11 | let Name = 'Sri';
  12 | let email = 'Sridharsrim22@gmail.com';
  13 | let Mobilenumber = '9597526816'
  14 | let apiContext;
  15 | 
  16 | test.beforeAll(async () => {
> 17 |     apiContext = await playwright.request.newContext();
     |                                   ^ TypeError: Cannot read properties of undefined (reading 'request')
  18 | const eventhubapi = new apilogin(apiContext, loginpayload);
  19 |      token=await eventhubapi.getapialogin();
  20 |      console.log(token);
  21 | })
  22 | 
  23 | test("Sritest", async ({ page }) => {
  24 |     await page.addInitScript(Value =>{window.localStorage.setItem("eventhub_token", Value)},token);
  25 |     const Login = new Loginpage(page)
  26 |     await Login.launchurl();
  27 |     //await Login.getloginpage(username, passwords);
  28 |     const dashboard = new dashboardpage(page)
  29 |     await dashboard.userverification();
  30 |     await dashboard.Eventsearch(Eventname);
  31 |     const Eventbook = new Eventbooking(page, Eventname);
  32 |     await Eventbook.getbooking(Name, email, Mobilenumber);
  33 | })
  34 | 
  35 | 
  36 | 
```