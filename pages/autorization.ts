import { expect, Locator, Page } from '@playwright/test';

export class Autorization {
    readonly page: Page;
    readonly url = '/action/dologin';
    readonly title = 'Login';

    readonly elements: {
        email: { locator: Locator; placeholder: string; testValue: string };
        password: {
            locator: Locator;
            placeholder: string;
            testValue: string;
            toggleButton: Locator;
        };
        signInButton: { locator: Locator };
        forgotPasswordLink: { locator: Locator; expectedUrl: string };
        createAccountLink: { locator: Locator; expectedUrl: RegExp };
        registerAsGuestLink: { locator: Locator; expectedUrl: RegExp };
    };

    constructor(page: Page) {
        this.page = page;

        const passwordInput = page.locator('input[name="password"]');

        this.elements = {
            email: {
                locator: page.locator('input[name="email"]'),
                placeholder: 'Email address',
                testValue: 'examble@gmail.com',
            },
            password: {
                locator: passwordInput,
                placeholder: 'Password',
                testValue: 'Pass12345',
                toggleButton: passwordInput.locator('../..').locator('button'),
            },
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

    async checkInputsPlaceholdersAndFill() {
        for (const item of Object.values(this.elements)) {
            if ('placeholder' in item) {
                await expect(item.locator).toHaveAttribute(
                    'placeholder',
                    item.placeholder,
                );
                await item.locator.fill(item.testValue);
                await expect(item.locator).toHaveValue(item.testValue);
            }
        }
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
