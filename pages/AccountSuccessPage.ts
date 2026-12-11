import { Locator, Page } from '@playwright/test';

export class AccountSuccessPage {
    // Locators
    private readonly confirmationHeading: Locator;
    private readonly btnContinue: Locator;

    constructor(page: Page) {
        // Initialize locators with CSS selectors
        this.confirmationHeading = page.getByRole('heading', {
            name: 'Your Account Has Been Created!',
        });
        this.btnContinue = page.getByRole('link', { name: 'Continue', exact: true });
    }

    /**
     * Verifies that the account-created confirmation is displayed
     * @returns Promise<boolean> - true if the confirmation is displayed
     */
    async isAccountCreatedConfirmationVisible(): Promise<boolean> {
        try {
            await this.confirmationHeading.waitFor({ state: 'visible' });
            return true;
        } catch (error) {
            console.log(`Error checking account-created confirmation: ${error}`);
            return false;
        }
    }

    /**
     * Continues to the new customer's account page
     */
    async clickContinue(): Promise<void> {
        await this.btnContinue.click();
    }
}
