# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Eventhub.spec.js >> Eventhubtest
- Location: tests\Eventhub.spec.js:11:1

# Error details

```
TypeError: this.ticketprice.textContent(...).nth is not a function
```

```
Error: locator.textContent: Error: strict mode violation: getByRole('paragraph').filter({ hasText: '$' }) resolved to 6 elements:
    1) <p class="text-lg font-bold text-indigo-700">$300</p> aka getByText('$300')
    2) <p class="text-lg font-bold text-indigo-700">$2,500</p> aka getByText('$2,500')
    3) <p class="text-lg font-bold text-indigo-700">$1,500</p> aka getByText('$1,500')
    4) <p class="text-lg font-bold text-indigo-700">$555</p> aka getByRole('article').filter({ hasText: 'Conference2SriTest2Thu, 24' }).getByRole('paragraph')
    5) <p class="text-lg font-bold text-indigo-700">$555</p> aka getByText('$').nth(4)
    6) <p class="text-lg font-bold text-indigo-700">$52</p> aka getByText('$52')

Call log:
  - waiting for getByRole('paragraph').filter({ hasText: '$' })

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - navigation [ref=e2]:
    - generic [ref=e4]:
      - link "EventHub" [ref=e5] [cursor=pointer]:
        - /url: /
      - generic [ref=e10]:
        - link "Home" [ref=e11] [cursor=pointer]:
          - /url: /
        - link "Events" [ref=e12] [cursor=pointer]:
          - /url: /events
        - link "My Bookings" [ref=e13] [cursor=pointer]:
          - /url: /bookings
        - link "API Docs" [ref=e14] [cursor=pointer]:
          - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
        - button "Admin" [ref=e16] [cursor=pointer]
        - generic [ref=e19]:
          - generic "sridharsrim22@gmail.com" [ref=e20]
          - button "Logout" [ref=e21] [cursor=pointer]
  - main [ref=e22]:
    - generic [ref=e23]:
      - navigation [ref=e24]:
        - link "Events" [ref=e25] [cursor=pointer]:
          - /url: /events
        - generic [ref=e26]: /
        - generic [ref=e27]: SriTest
      - generic [ref=e28]:
        - generic [ref=e34]:
          - generic [ref=e35]: Conference
          - heading "SriTest" [level=1] [ref=e37]
          - generic [ref=e38]:
            - generic [ref=e39]:
              - generic [ref=e40]: 📅
              - generic [ref=e41]:
                - paragraph [ref=e42]: Date
                - paragraph [ref=e43]: Thursday, 24 December
            - generic [ref=e44]:
              - generic [ref=e45]: 🕐
              - generic [ref=e46]:
                - paragraph [ref=e47]: Time
                - paragraph [ref=e48]: 12:06 pm
            - generic [ref=e49]:
              - generic [ref=e50]: 📍
              - generic [ref=e51]:
                - paragraph [ref=e52]: Venue
                - paragraph [ref=e53]: Kelambakkam
            - generic [ref=e54]:
              - generic [ref=e55]: 🌆
              - generic [ref=e56]:
                - paragraph [ref=e57]: City
                - paragraph [ref=e58]: Chennai
            - generic [ref=e59]:
              - generic [ref=e60]: 🎫
              - generic [ref=e61]:
                - paragraph [ref=e62]: Available
                - paragraph [ref=e63]: 924 / 999 seats
            - generic [ref=e64]:
              - generic [ref=e65]: 💰
              - generic [ref=e66]:
                - paragraph [ref=e67]: Price per ticket
                - paragraph [ref=e68]: $555
          - generic [ref=e69]:
            - heading "About this event" [level=2] [ref=e70]
            - paragraph [ref=e71]: Api Testing
        - generic [ref=e73]:
          - generic [ref=e74]:
            - heading "Book Tickets" [level=2] [ref=e75]
            - generic [ref=e76]: $555
          - paragraph [ref=e77]: per ticket
          - generic [ref=e78]:
            - generic [ref=e79]:
              - generic [ref=e80]: Tickets
              - generic [ref=e81]:
                - button "−" [disabled] [ref=e82]
                - generic [ref=e83]: "1"
                - button "+" [ref=e84] [cursor=pointer]
                - generic [ref=e85]: (max 10)
            - generic [ref=e86]:
              - generic [ref=e87]: Full Name*
              - textbox "Full Name*" [required] [ref=e88]:
                - /placeholder: Your full name
            - generic [ref=e89]:
              - generic [ref=e90]: Email*
              - textbox "Email*" [required] [ref=e91]:
                - /placeholder: you@email.com
            - generic [ref=e92]:
              - generic [ref=e93]: Phone Number*
              - textbox "Phone Number*" [required] [ref=e94]:
                - /placeholder: +91 98765 43210
            - generic [ref=e95]:
              - generic [ref=e96]:
                - generic [ref=e97]: $555 × 1 ticket
                - generic [ref=e98]: $555
              - generic [ref=e99]:
                - generic [ref=e100]: Total
                - generic [ref=e101]: $555
            - button "Confirm Booking" [ref=e102] [cursor=pointer]
  - contentinfo [ref=e103]:
    - generic [ref=e104]:
      - generic [ref=e105]:
        - generic [ref=e106]:
          - heading "Rahul Shetty Academy" [level=3] [ref=e107]
          - paragraph [ref=e108]: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
        - generic [ref=e109]:
          - heading "Popular Courses" [level=3] [ref=e110]
          - list [ref=e111]:
            - listitem [ref=e112]:
              - link "Selenium WebDriver with Java" [ref=e113] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=e114]:
              - link "Playwright with JavaScript" [ref=e115] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=e116]:
              - link "RestAssured API Testing" [ref=e117] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=e118]:
              - link "Cypress End-to-End Testing" [ref=e119] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
            - listitem [ref=e120]:
              - link "Appium Mobile Testing" [ref=e121] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com/
        - generic [ref=e122]:
          - heading "QA Job Hiring Platform" [level=3] [ref=e123]
          - paragraph [ref=e124]: Get hired faster — take skill assessments trusted by top QA employers worldwide.
          - link "techsmarthire.com →" [ref=e125] [cursor=pointer]:
            - /url: https://techsmarthire.com/
        - generic [ref=e126]:
          - heading "EventHub Practice App" [level=3] [ref=e127]
          - list [ref=e128]:
            - listitem [ref=e129]:
              - link "Browse Events" [ref=e130] [cursor=pointer]:
                - /url: /events
            - listitem [ref=e131]:
              - link "My Bookings" [ref=e132] [cursor=pointer]:
                - /url: /bookings
            - listitem [ref=e133]:
              - link "Manage Events" [ref=e134] [cursor=pointer]:
                - /url: /admin/events
            - listitem [ref=e135]:
              - link "API Documentation" [ref=e136] [cursor=pointer]:
                - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=e137]:
        - paragraph [ref=e138]: © 2026 Rahul Shetty Academy. All rights reserved.
        - generic [ref=e139]:
          - link "rahulshettyacademy.com →" [ref=e140] [cursor=pointer]:
            - /url: https://rahulshettyacademy.com/
          - link "techsmarthire.com →" [ref=e141] [cursor=pointer]:
            - /url: https://techsmarthire.com/
  - alert [ref=e142]
```

# Test source

```ts
  1  | const{expect}=require("@playwright/test")
  2  | class Eventbooking {
  3  |     constructor(page) {
  4  |         this.page = page;
  5  |         this.ticketprice = page.getByRole('paragraph').filter({ hasText: '$' });
  6  |         this.bookingname = page.getByPlaceholder('Your full name')
  7  |         this.email = page.getByPlaceholder('you@email.com')
  8  |         this.phonenumber = page.getByPlaceholder('+91 98765 43210')
  9  |         this.bookingconfirmationbutton = page.getByRole('button', { name: 'Confirm Booking', exact: true })
  10 |         this.ticketadd = page.getByRole('button', { name: '+', exact: true });
  11 |     }
  12 | 
  13 |     async getbooking(Eventname,Name,email,Mobilenumber) {
> 14 |         console.log(await this.ticketprice.textContent().nth(4));
     |                                            ^ Error: locator.textContent: Error: strict mode violation: getByRole('paragraph').filter({ hasText: '$' }) resolved to 6 elements:
  15 |         await expect(this.page.getByRole('heading', { name: Eventname, exact: true })).toBeVisible();
  16 |         await expect(this.page.getByRole('heading', { name: 'Book Tickets', exact: true })).toBeVisible();
  17 |         let totalheadcount;
  18 |         for (let i = 1; i < 5; i++) {
  19 |             await this.ticketadd.click();
  20 |             totalheadcount = i+1;
  21 |             
  22 |         }
  23 |         console.log("Total Head count:" + totalheadcount);
  24 |         await this.bookingname.fill(Name);
  25 |         await this.email.fill(email);
  26 |         await this.phonenumber.fill(Mobilenumber);
  27 |         await this.bookingconfirmationbutton.click();
  28 | 
  29 | 
  30 |     }
  31 | }
  32 | 
  33 | module.exports={Eventbooking}
  34 | 
  35 | 
  36 | 
  37 | 
  38 | 
```