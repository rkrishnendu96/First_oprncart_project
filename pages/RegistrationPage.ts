import { Locator, Page } from '@playwright/test';

export type RegistrationData = {
    firstName: string;
    lastName: string;
    email: string;
    telephone: string;
    password: string;
    passwordConfirmation: string;
};

export class RegistrationPage {
    // Locators
    private readonly heading: Locator;
    private readonly txtFirstName: Locator;
    private readonly txtLastName: Locator;
    private readonly txtEmail: Locator;
    private readonly txtTelephone: Locator;
    private readonly txtPassword: Locator;
    private readonly txtPasswordConfirmation: Locator;
    private readonly chkPrivacyPolicy: Locator;
    private readonly btnContinue: Locator;

    constructor(page: Page) {
        // Initialize locators with CSS selectors
        this.heading = page.getByRole('heading', { name: 'Register Account' });
        this.txtFirstName = page.getByLabel('First Name');
        this.txtLastName = page.getByLabel('Last Name');
        this.txtEmail = page.getByLabel(/e-mail/i);
        this.txtTelephone = page.getByLabel('Telephone');
        this.txtPassword = page.getByLabel('Password', { exact: true });
        this.txtPasswordConfirmation = page.getByLabel('Password Confirm');
        this.chkPrivacyPolicy = page.locator('input[name="agree"]');
        this.btnContinue = page.getByRole('button', { name: 'Continue', exact: true });
    }

    /**
     * Verifies that the registration page is displayed
     * @returns Promise<boolean> - true if the registration page is displayed
     */
    async isRegistrationPageExists(): Promise<boolean> {
        try {
            await this.heading.waitFor({ state: 'visible' });
            return true;
        } catch (error) {
            console.log(`Error checking registration page: ${error}`);
            return false;
        }
    }

    /**
     * Fills and submits the customer registration form
     * @param registrationData - Customer registration details
     */
    async completeRegistration(registrationData: RegistrationData): Promise<void> {
        try {
            await this.txtFirstName.fill(registrationData.firstName);
            await this.txtLastName.fill(registrationData.lastName);
            await this.txtEmail.fill(registrationData.email);
            await this.txtTelephone.fill(registrationData.telephone);
            await this.txtPassword.fill(registrationData.password);
            await this.txtPasswordConfirmation.fill(registrationData.passwordConfirmation);
            await this.chkPrivacyPolicy.check();
            await this.btnContinue.click();
        } catch (error) {
            console.log(`Error completing customer registration: ${error}`);
            throw error;
        }
    }
}
