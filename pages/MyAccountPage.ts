import { Locator, Page } from '@playwright/test';

export class MyAccountPage {
    // Locators
    private readonly heading: Locator;
    private readonly lnkEditAccount: Locator;

    constructor(page: Page) {
        // Initialize locators with CSS selectors
        this.heading = page.getByRole('heading', { name: 'My Account', exact: true });
        this.lnkEditAccount = page.getByRole('link', { name: 'Edit Account', exact: true });
    }

    /**
     * Verifies that the customer's account page is displayed
     * @returns Promise<boolean> - true if the account page is displayed
     */
    async isMyAccountPageExists(): Promise<boolean> {
        try {
            await this.heading.waitFor({ state: 'visible' });
            return true;
        } catch (error) {
            console.log(`Error checking customer account page: ${error}`);
            return false;
        }
    }

    /**
     * Verifies that the expected account navigation is available
     * @returns Promise<boolean> - true if the account navigation is available
     */
    async isAccountNavigationAvailable(): Promise<boolean> {
        try {
            await this.lnkEditAccount.waitFor({ state: 'visible' });
            return true;
        } catch (error) {
            console.log(`Error checking account navigation: ${error}`);
            return false;
        }
    }
}
