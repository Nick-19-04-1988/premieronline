import { expect, Locator, Page } from '@playwright/test';

export class Registration {
    readonly page: Page;
    readonly url = '/action/register';
    readonly title = 'Register';

    readonly elements: {
        firstName: { locator: Locator; placeholder: string; testValue: string };
        lastName: { locator: Locator; placeholder: string; testValue: string };
        email: { locator: Locator; placeholder: string; testValue: string };
        password: {
            locator: Locator;
            placeholder: string;
            testValue: string;
            toggleButton: Locator;
        };
        confirmPassword: {
            locator: Locator;
            placeholder: string;
            testValue: string;
            toggleButton: Locator;
        };
        submitButton: { locator: Locator };
    };

    constructor(page: Page) {
        this.page = page;

        const passwordInput = page.locator('input[name="password"]');
        const confirmPasswordInput = page.locator(
            'input[name="repeatPassword"]',
        );

        this.elements = {
            firstName: {
                locator: page.locator('input[name="firstName"]'),
                placeholder: 'First Name',
                testValue: 'place',
            },
            lastName: {
                locator: page.locator('input[name="lastName"]'),
                placeholder: 'Last Name',
                testValue: 'holder',
            },
            email: {
                locator: page.locator('input[name="email"]'),
                placeholder:
                    'Email: we send your confirmations and receipts here.',
                testValue: 'examble@gmail.com',
            },
            password: {
                locator: passwordInput,
                placeholder: 'Password (8 characters alphanumeric)',
                testValue: 'superParol123',
                toggleButton: passwordInput.locator('../..').locator('button'),
            },
            confirmPassword: {
                locator: confirmPasswordInput,
                placeholder: 'Repeat Password',
                testValue: 'superParol123',
                toggleButton: confirmPasswordInput
                    .locator('../..')
                    .locator('button'),
            },
            submitButton: {
                locator: page.locator('button[type="submit"]', {
                    hasText: 'Continue',
                }),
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

    async checkPasswordToggles() {
        const passwordFields = [
            this.elements.password,
            this.elements.confirmPassword,
        ];

        for (const field of passwordFields) {
            await expect(field.locator).toHaveAttribute('type', 'password');
            await field.toggleButton.click();
            await expect(field.locator).toHaveAttribute('type', 'text');
        }
    }

    async submitRegistration(data: {
        email: string;
        firstName: string;
        lastName: string;
        password: string;
    }) {
        await this.elements.email.locator.fill(data.email);
        await this.elements.firstName.locator.fill(data.firstName);
        await this.elements.lastName.locator.fill(data.lastName);
        await this.elements.password.locator.fill(data.password);
        await this.elements.confirmPassword.locator.fill(data.password);

        await this.elements.submitButton.locator.click();
        await expect(this.page).not.toHaveURL(this.url);
    }
}
