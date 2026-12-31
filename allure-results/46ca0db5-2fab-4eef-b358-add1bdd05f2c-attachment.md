# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Eventhub.spec.js >> Eventest -Sridharsrim23@gmail.com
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
> 8  |         const page = await context.newPage();await page.getByRole('textbox', { name: 'Email' }).click();
     |                                                                                                 ^ Error: locator.click: Target page, context or browser has been closed
  9  |         await page.getByRole('textbox', { name: 'Password' }).click();
  10 |         await page.getByRole('button', { name: 'Sign In' }).click();
  11 |         const POMCall = new POM(page)
  12 |         await POMCall.getlogin.launchurl();//Login pages
  13 |         await POMCall.getlogin.getloginpage(data.username, data.passwords);
  14 |         await POMCall.getdash.userverification(data.email);
  15 |         await POMCall.getdash.Eventsearch(data.Eventname);
  16 |         await POMCall.getbook.getbooking(data.Name, data.email, data.Mobilenumber);
  17 |         }
  18 |         finally
  19 |         {
  20 |             await context.close();
  21 |         }
  22 | 
  23 |     })
  24 | }
```