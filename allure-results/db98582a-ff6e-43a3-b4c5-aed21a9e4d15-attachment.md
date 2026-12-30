# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Eventhub.spec.js >> Eventhubtest
- Location: tests\Eventhub.spec.js:11:1

# Error details

```
TypeError: POMCall.getlogin.launchurl is not a function
```

# Test source

```ts
  1  | const{test,expect}=require("@playwright/test")
  2  | const{POM}=require("../utills/POM")
  3  | // const{dashboardpage}=require("../utills/dashboardpage")
  4  | // const{Eventbooking}=require("../utills/Eventbooking")
  5  | let username='Sridharsrim22@gmail.com'
  6  | let passwords='Sridhar@123'
  7  | let Eventname='SriTest';
  8  | let Name='Sri';
  9  | let email='Sridharsrim22@gmail.com';
  10 | let Mobilenumber='9597526816'
  11 | test('Eventhubtest',async({browser})=>
  12 | {
  13 |     const context=await browser.newContext();
  14 |     const page=await context.newPage();
  15 |     const POMCall=new POM(page)
> 16 |     await POMCall.getlogin.launchurl();
     |                            ^ TypeError: POMCall.getlogin.launchurl is not a function
  17 |     await POMCall.getlogin.getloginpage(username,passwords);
  18 |     await POMCall.getdash.userverification();
  19 |     await POMCall.getdash.Eventsearch(Eventname);
  20 |     await POMCall.getbook.getbooking(Name,email,Mobilenumber);
  21 | 
  22 |    
  23 | 
  24 |     
  25 | 
  26 | })
```