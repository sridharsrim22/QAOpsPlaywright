# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Eventhubapi.spec.js >> Sritest
- Location: tests\Eventhubapi.spec.js:16:1

# Error details

```
Test timeout of 10000ms exceeded.
```

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('span#user-email-display')
Expected: "sridharsrim22@gmail.com"
Error: element(s) not found

Call log:
  - Expect "toHaveText" locator('span#user-email-display') with timeout 25000ms
  - waiting for locator('span#user-email-display')
  - Test timeout of 10000ms exceeded.

```

```yaml
- text: RSA Rahul Shetty Academy Next event · In person Limited seats
- img "Rahul Shetty"
- heading "QA Summit Hyderabad" [level=3]
- paragraph: with Rahul Shetty
- paragraph: Instructor to 1M+ QA learners · Founder, Rahul Shetty Academy
- paragraph: Let's get 2027 right. See how QA is evolving in the AI era and set your career goals in a focused 4-hour event with Rahul Shetty.
- text: Sat, 30 Jan 2027 · 10:00 AM – 2:00 PM IEI ESCI Convention Centre, Gachibowli AI Testing Test Automation Career Guidance
- paragraph: Agenda
- paragraph: 8 sessions · live Q&A with Rahul Shetty
- list:
  - listitem: "10:00 Opening keynote: The State of Software Testing in 2027"
  - listitem: "10:15 The Evolution of AI in Testing: Prompting → Context → Skills → AI Agents"
  - listitem: "10:45 Beyond Script Generation: AI Across the Entire Testing Lifecycle"
  - listitem: "11:15 Don't Just Prompt AI: Teach It Your Thought Process"
  - listitem: 11:40 Networking & refreshment break
  - listitem: "12:00 The Future of QA Roles: How Mid & Senior Testers Must Evolve"
  - listitem: 12:30 AI May Change Tools, But These QA Skills Will Always Win Jobs
  - listitem: "12:55 From Tester to Creator: Building a Startup Mindset in QA"
  - listitem: "13:20 Your 2027 Career Upgrade: Manual → Automation → AI-Enabled QA"
  - listitem: 13:45 Closing session + live Q&A
- link "Book your seat — Hyderabad, 30 Jan":
  - /url: https://rahulshettyacademy.com/hyd-qa-summit
  - text: Book your seat — Hyderabad, 30 Jan
  - img
- paragraph: Only a limited number of seats available — book early
- list:
  - listitem: ⚡ Live REST APIs — test real endpoints, not mocks
  - listitem: 🔒 Isolated sandbox — your data, your tests, no conflicts
  - listitem: 🎫 Auth, CRUD, bookings — flows you'll face on the job
  - listitem: 🤖 Built for Selenium, Playwright, RestAssured & more
- paragraph: 50,000+
- paragraph: QA engineers trained worldwide
- 'heading "The #1 QA Practice Hub for Automation Engineers" [level=2]'
- paragraph: EventHub is a production-grade practice app designed so you can sharpen your testing skills on real-world scenarios — before your next interview or project.
- link "API Documentation (Swagger)":
  - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
  - img
  - text: API Documentation (Swagger)
- img
- heading "Sign in to EventHub" [level=1]
- paragraph: Enter your credentials to continue
- text: Email
- textbox "Email":
  - /placeholder: you@email.com
- text: Password
- textbox "Password":
  - /placeholder: ••••••
- button "Sign In"
- paragraph:
  - text: Don't have an account?
  - link "Register":
    - /url: /register
- paragraph:
  - text: A practice environment by
  - link "RahulShettyAcademy.com":
    - /url: https://rahulshettyacademy.com
  - text: — used by QA engineers worldwide to master automation testing.
- alert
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
  13 |     async userverification() {
> 14 |         await expect(this.loginaccountname).toHaveText("sridharsrim22@gmail.com");
     |                                             ^ Error: expect(locator).toHaveText(expected) failed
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
  36 |         expect(Eventfound).toBeTruthy();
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