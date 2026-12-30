# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Eventhub.spec.js >> Eventhubtest
- Location: tests\Eventhub.spec.js:11:1

# Error details

```
TypeError: this.Logins is not a function
```

# Test source

```ts
  1  | const { Loginpage } = require("../utills/Loginpage")
  2  | const { dashboardpage } = require("../utills/dashboardpage")
  3  | const { Eventbooking } = require("../utills/Eventbooking")
  4  | class POM {
  5  |     constructor(page) {
  6  |         this.page=page;
  7  |         this.Logins = new Loginpage(page)
  8  |         this.dashboard = new dashboardpage(page)
  9  |         this.Eventbook = new Eventbooking(page)
  10 |     }
  11 | 
  12 |     get getlogin()
  13 |     {
> 14 |         return this.Logins();
     |                     ^ TypeError: this.Logins is not a function
  15 |     }
  16 | 
  17 |     get getdash()
  18 |     {
  19 |         return this.dashboard();
  20 |     }
  21 | 
  22 |     get getbook()
  23 |     {
  24 |         return this.Eventbook();
  25 |     }
  26 | }
  27 | 
  28 | module.exports={POM}
```