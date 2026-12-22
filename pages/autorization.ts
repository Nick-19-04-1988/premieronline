import { expect, Locator, Page } from '@playwright/test';
import { PasswordField } from './components/passwordField.ts';
import { InputField } from './components/inputField.ts';

export interface LoginData {
    email: string;
    password: string;
}
export class Autorization {
    readonly page: Page;
    readonly url = '/action/dologin';
    readonly title = 'Login';

    readonly elements: {
        email: InputField;
        password: PasswordField;
        signInButton: { locator: Locator };
        forgotPasswordLink: { locator: Locator; expectedUrl: string };
        createAccountLink: { locator: Locator; expectedUrl: RegExp };
        registerAsGuestLink: { locator: Locator; expectedUrl: RegExp };
    };

    constructor(page: Page) {
        this.page = page;
        this.elements = {
            email: new InputField(page, 'email', 'Email address'),
            password: new PasswordField(page, 'password', 'Password'),
            signInButton: {
                locator: page.locator('button[type="submit"]', {
                    hasText: 'Sign in',
                }),
            },
            forgotPasswordLink: {
                locator: page.getByRole('link', {
                    name: 'Forgot your password?',
                }),
                expectedUrl: '/action/forgot-password',
            },
            createAccountLink: {
                locator: page
                    .getByRole('main')
                    .getByRole('link', { name: 'Create Account' }),
                expectedUrl: /register/,
            },
            registerAsGuestLink: {
                locator: page
                    .getByRole('main')
                    .getByRole('link', { name: 'Register as a Guest' }),
                expectedUrl: /guest|register/,
            },
        };
    }

    async open() {
        await this.page.goto(this.url, { waitUntil: 'networkidle' });
    }

    async checkPageMeta() {
        await expect(this.page).toHaveURL(this.url);
        await expect(this.page).toHaveTitle(this.title);
    }

    async checkElementsVisible() {
        for (const item of Object.values(this.elements)) {
            await expect(item.locator).toBeVisible();
        }
    }

    async checkPlaceholders() {
        const { email, password } = this.elements;
        for (const { locator, placeholder } of [email, password]) {
            await expect(locator).toHaveAttribute('placeholder', placeholder);
        }
    }

    async fillForm(data: LoginData) {
        await this.elements.email.locator.fill(data.email);
        await this.elements.password.locator.fill(data.password);
    }

    async checkFormValues(data: LoginData) {
        await expect(this.elements.email.locator).toHaveValue(data.email);
        await expect(this.elements.password.locator).toHaveValue(data.password);
    }
    async checkPasswordToggle() {
        const { locator, toggleButton } = this.elements.password;
        await expect(locator).toHaveAttribute('type', 'password');
        await toggleButton.click();
        await expect(locator).toHaveAttribute('type', 'text');
    }

    async checkAdditionalLinks() {
        const links = [
            this.elements.forgotPasswordLink,
            this.elements.createAccountLink,
            this.elements.registerAsGuestLink,
        ];

        for (const link of links) {
            await this.open();
            await link.locator.click();
            await expect(this.page).toHaveURL(link.expectedUrl);
        }
    }

    async login(email: string, password: string) {
        await this.elements.email.locator.fill(email);
        await this.elements.password.locator.fill(password);
        await this.elements.signInButton.locator.click();
    }
}
