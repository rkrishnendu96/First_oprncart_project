import { Locator, Page } from '@playwright/test';

export class HomePage {
    // Locators
    private readonly lnkMyAccount: Locator;
    private readonly lnkRegister: Locator;

    constructor(page: Page) {
        // Initialize locators with CSS selectors
        this.lnkMyAccount = page.locator('a[title="My Account"]');
        this.lnkRegister = page.getByRole('link', { name: 'Register', exact: true });
    }

    /**
     * Opens the My Account menu
     */
    async clickMyAccount(): Promise<void> {
        await this.lnkMyAccount.click();
    }

    /**
     * Opens the customer registration page
     */
    async clickRegister(): Promise<void> {
        await this.lnkRegister.click();
    }
}
