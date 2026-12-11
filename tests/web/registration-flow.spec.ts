/**
 * Test Case: Customer registration flow
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Open the registration page from My Account
 * 2) Verify the registration page
 * 3) Generate unique customer details
 * 4) Submit a valid registration
 * 5) Verify the account-created confirmation
 * 6) Verify account navigation for the new customer
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

test('User registration flow test @master @sanity @regression @web', async ({
    homePage,
    registrationPage,
    accountSuccessPage,
    myAccountPage,
}) => {
    await test.step('1) Navigate to registration through My Account', async () => {
        await homePage.clickMyAccount();
        await homePage.clickRegister();
    });

    await test.step('2) Verify the registration page is displayed', async () => {
        expect(await registrationPage.isRegistrationPageExists()).toBeTruthy();
    });

    const registrationData = await test.step('3) Generate unique customer details', async () => {
        const password = RandomDataUtil.getPassword(12);
        return {
            firstName: RandomDataUtil.getFirstName(),
            lastName: RandomDataUtil.getLastName(),
            email: RandomDataUtil.getUniqueEmail(),
            telephone: RandomDataUtil.getPhoneNumber(),
            password,
            passwordConfirmation: password,
        };
    });

    await test.step('4) Submit a valid customer registration', async () => {
        await registrationPage.completeRegistration(registrationData);
    });

    await test.step('5) Verify the account-created confirmation', async () => {
        expect(await accountSuccessPage.isAccountCreatedConfirmationVisible()).toBeTruthy();
    });

    await test.step('6) Verify the new account is available in account navigation', async () => {
        await accountSuccessPage.clickContinue();
        expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
        expect(await myAccountPage.isAccountNavigationAvailable()).toBeTruthy();
    });

    console.log('✅ Customer registration completed successfully.');
});
