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
  2  |     constructor(request)
  3  |     {
  4  |         this.request=request;
  5  | 
  6  |     }
  7  | 
  8  |     async getapialogin(loginpayload)
  9  |     {
> 10 |         const apiloginresponse = await this.request.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login", {
     |                                                     ^ Error: apiRequestContext.post: Fixture { request } from beforeAll cannot be reused in a test.
  11 |         headers: {
  12 |             'content-type': "application/json",
  13 |         },
  14 |         data:loginpayload,
  15 |     })
  16 | 
  17 |     const jsonresponse = await apiloginresponse.json();
  18 |     const token = await jsonresponse.token;
  19 |     return token;
  20 |     }
  21 | }
  22 | 
  23 | module.exports={apilogin}
```