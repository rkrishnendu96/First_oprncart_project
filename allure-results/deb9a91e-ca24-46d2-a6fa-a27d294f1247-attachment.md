# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\registration-flow.spec.ts >> User registration flow test @master @sanity @regression @web
- Location: tests\web\registration-flow.spec.ts:18:1

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost/opencart/upload/
Call log:
  - navigating to "http://localhost/opencart/upload/", waiting until "load"

```

# Test source

```ts
  1  | import { test as base } from '@playwright/test';
  2  | import dotenv from 'dotenv';
  3  | import { AccountSuccessPage } from '../pages/AccountSuccessPage';
  4  | import { HomePage } from '../pages/HomePage';
  5  | import { MyAccountPage } from '../pages/MyAccountPage';
  6  | import { RegistrationPage } from '../pages/RegistrationPage';
  7  | 
  8  | dotenv.config();
  9  | 
  10 | const APP_URL = process.env.WEB_APP_URL;
  11 | 
  12 | if (!APP_URL) {
  13 |     throw new Error('WEB_APP_URL must be set in the environment or .env file.');
  14 | }
  15 | 
  16 | type PageFixtures = {
  17 |     homePage: HomePage;
  18 |     registrationPage: RegistrationPage;
  19 |     accountSuccessPage: AccountSuccessPage;
  20 |     myAccountPage: MyAccountPage;
  21 | };
  22 | 
  23 | export const test = base.extend<PageFixtures>({
  24 |     homePage: async ({ page }, use) => {
> 25 |         await page.goto(APP_URL);
     |                    ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost/opencart/upload/
  26 |         await use(new HomePage(page));
  27 |     },
  28 |     registrationPage: async ({ page }, use) => {
  29 |         await use(new RegistrationPage(page));
  30 |     },
  31 |     accountSuccessPage: async ({ page }, use) => {
  32 |         await use(new AccountSuccessPage(page));
  33 |     },
  34 |     myAccountPage: async ({ page }, use) => {
  35 |         await use(new MyAccountPage(page));
  36 |     },
  37 | });
  38 | 
  39 | test.afterEach(async ({ page, context }) => {
  40 |     if (!page.isClosed()) {
  41 |         await page.close();
  42 |     }
  43 |     await context.close();
  44 | });
  45 | 
  46 | export { expect } from '@playwright/test';
  47 | 
```