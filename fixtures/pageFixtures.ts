import { test as base } from '@playwright/test';
import dotenv from 'dotenv';
import { AccountSuccessPage } from '../pages/AccountSuccessPage';
import { HomePage } from '../pages/HomePage';
import { MyAccountPage } from '../pages/MyAccountPage';
import { RegistrationPage } from '../pages/RegistrationPage';

dotenv.config();

const APP_URL = process.env.WEB_APP_URL;

if (!APP_URL) {
    throw new Error('WEB_APP_URL must be set in the environment or .env file.');
}

type PageFixtures = {
    homePage: HomePage;
    registrationPage: RegistrationPage;
    accountSuccessPage: AccountSuccessPage;
    myAccountPage: MyAccountPage;
};

export const test = base.extend<PageFixtures>({
    homePage: async ({ page }, use) => {
        await page.goto(APP_URL);
        await use(new HomePage(page));
    },
    registrationPage: async ({ page }, use) => {
        await use(new RegistrationPage(page));
    },
    accountSuccessPage: async ({ page }, use) => {
        await use(new AccountSuccessPage(page));
    },
    myAccountPage: async ({ page }, use) => {
        await use(new MyAccountPage(page));
    },
});

test.afterEach(async ({ page, context }) => {
    if (!page.isClosed()) {
        await page.close();
    }
    await context.close();
});

export { expect } from '@playwright/test';
