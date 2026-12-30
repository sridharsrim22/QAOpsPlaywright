# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Eventhubapi.spec.js >> Sritest
- Location: tests\Eventhubapi.spec.js:16:1

# Error details

```
Error: apiRequestContext.post: Fixture { request } from beforeAll cannot be reused in a test.
  - Recommended fix: use a separate { request } in the test.
  - Alternatively, manually create APIRequestContext in beforeAll and dispose it in afterAll.
See https://playwright.dev/docs/api-testing#sending-api-requests-from-ui-tests for more details.
Call log:
  - → POST https://api.eventhub.rahulshettyacademy.com/api/auth/login
    - user-agent: Playwright/1.66.1 (x64; windows 10.0) node/24.20
    - accept: */*
    - accept-encoding: gzip,deflate,br
    - content-type: application/json
    - content-length: 60

```

# Test source

```ts
  1  | class apilogin{
  2  |     constructor(request,loginpayload)
  3  |     {
  4  |         this.request=request;
  5  |         this.loginpayload=loginpayload;
  6  | 
  7  |     }
  8  | 
  9  |     async getapialogin()
  10 |     {
> 11 |         const apiloginresponse = await this.request.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login", {
     |                                                     ^ Error: apiRequestContext.post: Fixture { request } from beforeAll cannot be reused in a test.
  12 |         headers: {
  13 |             'content-type': "application/json",
  14 |         },
  15 |         data:this.loginpayload,
  16 |     })
  17 | 
  18 |     const jsonresponse = await apiloginresponse.json();
  19 |     const token = await jsonresponse.token;
  20 |     return token;
  21 |     }
  22 | }
  23 | 
  24 | module.exports={apilogin}
```