# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Eventhub.spec.js >> Eventest -Sridharsrim23@gmail.com
- Location: tests\Eventhub.spec.js:5:5

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Test source

```ts
  1  | const { expect } = require("@playwright/test");
  2  | 
  3  | class dashboardpage {
  4  | 
  5  |     constructor(page) {
  6  |         this.page = page;
  7  |         this.loginaccountname = page.locator('span#user-email-display');
  8  |         this.logoutbutton = page.getByRole('button', { name: 'Logout', exact: true });
  9  |         this.events = page.locator('div.p-4.flex')
  10 | 
  11 |     }
  12 | 
  13 |     async userverification(email) {
  14 |         await expect(this.loginaccountname).toHaveText(email,{ignoreCase:true});
  15 |         await expect(this.logoutbutton).toBeVisible()
  16 |         await this.page.waitForLoadState('load');
  17 | 
  18 |     }
  19 | 
  20 |     async Eventsearch(Eventname) {
  21 |         const eventload = await this.events.locator('h3').first();
  22 |         await expect(eventload).toBeVisible();
  23 |         const eventcount = await this.events.count();
  24 |         let Eventfound = false;
  25 |         for (let i = 0; i < eventcount; i++) {
  26 |             const eventnames = await this.events.nth(i).locator('h3').first().textContent();
  27 |             let event = this.events.nth(i);
  28 |             if (eventnames.trim() === Eventname) {
  29 |                 await event.locator(".flex.items-center").getByRole('link', { name: 'Book Now' }).click();
  30 |                 Eventfound = true;
  31 |                 console.log("Event Found:", Eventname);
  32 |                 break;
  33 |             }
  34 | 
  35 |         }
> 36 |         expect(Eventfound).toBeTruthy();
     |                            ^ Error: expect(received).toBeTruthy()
  37 | 
  38 | 
  39 |     }
  40 |     async logout() {
  41 |         await this.logoutbutton.click();
  42 |     }
  43 | 
  44 | }
  45 | 
  46 | module.exports = { dashboardpage }
```