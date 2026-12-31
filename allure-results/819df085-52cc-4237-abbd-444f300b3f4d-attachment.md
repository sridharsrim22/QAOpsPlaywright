# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Eventhub.spec.js >> Eventest -Sridharsrim22@gmail.com
- Location: tests\Eventhub.spec.js:5:5

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('textbox', { name: 'Email' })

```

# Test source

```ts
  1  | const { test, expect } = require("@playwright/test")
  2  | const { POM } = require("../utills/POM")
  3  | const testdata = require("../Testdata/Multipleuser.json")
  4  | for (const data of testdata) {
  5  |     test(`Eventest -${data.username}`, async ({ browser }) => {
  6  |         const context = await browser.newContext();
  7  |         try{
  8  |         const page = await context.newPage();
> 9  |         await page.getByRole('textbox', { name: 'Email' }).click();
     |                                                            ^ Error: locator.click: Target page, context or browser has been closed
  10 |         await page.getByRole('textbox', { name: 'Password' }).click();
  11 |         await page.getByRole('button', { name: 'Sign In' }).click();
  12 |         const POMCall = new POM(page)
  13 |         await POMCall.getlogin.launchurl();
  14 |         await POMCall.getlogin.getloginpage(data.username, data.passwords);
  15 |         await POMCall.getdash.userverification(data.email);
  16 |         await POMCall.getdash.Eventsearch(data.Eventname);
  17 |         await POMCall.getbook.getbooking(data.Name, data.email, data.Mobilenumber);
  18 |         }
  19 |         finally
  20 |         {
  21 |             await context.close();
  22 |         }
  23 | 
  24 |     })
  25 | }
```