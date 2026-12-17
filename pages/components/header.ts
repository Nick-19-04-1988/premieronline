import { expect, Locator, Page } from '@playwright/test';

export class Header {
    readonly page: Page;
    readonly logo: Locator;
    readonly elements: {
        events: { locator: Locator; expectedUrl: RegExp };
        ratings: { locator: Locator; expectedUrl: RegExp };
        help: { locator: Locator; expectedUrl: RegExp };
        languageSwitcher: { locator: Locator; expectedUrl: RegExp };
        search: { locator: Locator };
        SignIn: { locator: Locator; expectedUrl: RegExp };
        createAccount: { locator: Locator; expectedUrl: RegExp };
    };

    constructor(page: Page) {
        this.page = page;
        this.logo = page
            .getByRole('banner')
            .locator('a img[src*="logo.svg"]')
            .first();
        this.elements = {
            events: {
                locator: page
                    .getByRole('banner')
                    .getByRole('link', { name: 'Events' }),
                expectedUrl: /events/,
            },
            ratings: {
                locator: page
                    .getByRole('banner')
                    .getByRole('link', { name: 'Ratings' }),
                expectedUrl: /ratings/,
            },
            help: {
                locator: page
                    .getByRole('banner')
                    .getByRole('link', { name: 'Help' }),
                expectedUrl: /\/help|\/faq/,
            },
            languageSwitcher: {
                locator: page
                    .getByRole('banner')
                    .getByRole('link', { name: 'عربى' }),
                expectedUrl: /ar/,
            },
            search: {
                locator: page
                    .getByRole('banner')
                    .locator(
                        'input[type="search"], input[placeholder*="Search" i], button[aria-label*="Search" i]',
                    )
                    .first(),
            },
            SignIn: {
                locator: page
                    .getByRole('banner')
                    .getByRole('link', { name: 'Sign in' })
                    .first(),
                expectedUrl: /login/,
            },
            createAccount: {
                locator: page
                    .getByRole('banner')
                    .getByRole('link', { name: 'Create Account' })
                    .first(),
                expectedUrl: /register/,
            },
        };
    }
    async checkLogo() {
        await expect(this.logo).toBeVisible();
        await expect(this.logo).toHaveAttribute('src', '/images/logo.svg');
    }
    async checkLogoBackHome() {
        await this.page.goto('/calendar');
        await this.logo.click();
        await expect(this.page).toHaveURL('/');
    }
    async checkElementsVisible() {
        for (const item of Object.values(this.elements)) {
            await expect(item.locator).toBeVisible();
        }
    }
    async checkElementsUrls() {
        for (const item of Object.values(this.elements)) {
            if ('expectedUrl' in item) {
                await this.page.goto('/');
                await item.locator.click();
                await expect(this.page).toHaveURL(item.expectedUrl);
            }
        }
    }
}
