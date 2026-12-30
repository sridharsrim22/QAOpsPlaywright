# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Eventhub.spec.js >> Eventhubtest
- Location: tests\Eventhub.spec.js:5:1

# Error details

```
TypeError: Cannot read properties of undefined (reading 'getByPlaceholder')
```

# Test source

```ts
  1  | class Loginpage {
  2  |     constructor(page) {
  3  |         this.page = page;
> 4  |         this.username = page.getByPlaceholder('you@email.com');
     |                              ^ TypeError: Cannot read properties of undefined (reading 'getByPlaceholder')
  5  |         this.passwords = page.getByPlaceholder('••••••')
  6  |         this.loginbutton = page.getByRole('button', { name: 'Sign In', exact: true })
  7  | 
  8  |     }
  9  | 
  10 |     async getloginpage() {
  11 |         await this.page.goto('https://eventhub.rahulshettyacademy.com/login');
  12 |         await this.username.fill(username);
  13 |         await this.passwords.fill(passwords);
  14 |         await this.loginbutton.click();
  15 | 
  16 |     }
  17 | }
  18 | 
  19 | module.exports={Loginpage}
```