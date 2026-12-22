import { expect, Locator, Page } from '@playwright/test';
import { PasswordField } from './components/passwordField.ts';
import { InputField } from './components/inputField.ts';

export interface RegistrationData {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword?: string;
}

export class Registration {
    readonly url = '/action/register';
    readonly title = 'Register';

    readonly firstName: InputField;
    readonly lastName: InputField;
    readonly email: InputField;
    readonly password: PasswordField;
    readonly confirmPassword: PasswordField;
    readonly submitButton: Locator;

    constructor(readonly page: Page) {
        this.firstName = new InputField(page, 'firstName', 'First Name');
        this.lastName = new InputField(page, 'lastName', 'Last Name');
        this.email = new InputField(
            page,
            'email',
            'Email: we send your confirmations and receipts here.',
        );
        this.password = new PasswordField(
            page,
            'password',
            'Password (8 characters alphanumeric)',
        );
        this.confirmPassword = new PasswordField(
            page,
            'repeatPassword',
            'Repeat Password',
        );
        this.submitButton = page.locator('button[type="submit"]', {
            hasText: 'Continue',
        });
    }

    private get inputs(): InputField[] {
        return [
            this.firstName,
            this.lastName,
            this.email,
            this.password,
            this.confirmPassword,
        ];
    }

    private get passwordFields(): PasswordField[] {
        return [this.password, this.confirmPassword];
    }

    async open() {
        await this.page.goto(this.url, { waitUntil: 'networkidle' });
    }

    async expectPageMeta() {
        await expect(this.page).toHaveURL(this.url);
        await expect(this.page).toHaveTitle(this.title);
    }

    async expectElementsVisible() {
        for (const { locator } of this.inputs) {
            await expect(locator).toBeVisible();
        }
        for (const { toggleButton } of this.passwordFields) {
            await expect(toggleButton).toBeVisible();
        }
        await expect(this.submitButton).toBeVisible();
    }

    async expectPlaceholders() {
        for (const { locator, placeholder } of this.inputs) {
            await expect(locator).toHaveAttribute('placeholder', placeholder);
        }
    }

    async fillForm(data: RegistrationData) {
        await this.firstName.locator.fill(data.firstName);
        await this.lastName.locator.fill(data.lastName);
        await this.email.locator.fill(data.email);
        await this.password.locator.fill(data.password);
        await this.confirmPassword.locator.fill(
            data.confirmPassword ?? data.password,
        );
    }

    async expectFormValues(data: RegistrationData) {
        await expect(this.firstName.locator).toHaveValue(data.firstName);
        await expect(this.lastName.locator).toHaveValue(data.lastName);
        await expect(this.email.locator).toHaveValue(data.email);
        await expect(this.password.locator).toHaveValue(data.password);
        await expect(this.confirmPassword.locator).toHaveValue(
            data.confirmPassword ?? data.password,
        );
    }

    async expectPasswordTogglesWork() {
        for (const { locator, toggleButton } of this.passwordFields) {
            await expect(locator).toHaveAttribute('type', 'password');
            await toggleButton.click();
            await expect(locator).toHaveAttribute('type', 'text');
            await toggleButton.click();
            await expect(locator).toHaveAttribute('type', 'password');
        }
    }

    async submit() {
        await this.submitButton.click();
    }

    async register(data: RegistrationData) {
        await this.fillForm(data);
        await this.submit();
    }

    async expectRegistrationSucceeded() {
        await expect(
            this.page.getByText('Activation email has been sent.'),
        ).toBeVisible();
    }

    async expectStillOnRegistration() {
        await expect(this.page).toHaveURL(this.url);
    }
}
