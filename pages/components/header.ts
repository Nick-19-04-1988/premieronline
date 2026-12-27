import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../basePage.ts';

// Шапка сайта
export class Header extends BasePage {
    readonly logo: Locator;
    readonly elements: {
        events: { locator: Locator; expectedUrl: RegExp };
        ratings: { locator: Locator; expectedUrl: RegExp };
        help: { locator: Locator };
        languageSwitcher: { locator: Locator };
        search: { locator: Locator };
        SignIn: { locator: Locator; expectedUrl: RegExp };
        createAccount: { locator: Locator; expectedUrl: RegExp };
    };

    // Находит логотип и элементы шапки. expectedUrl указан только у ссылок,
    // которые открывают другую страницу
    constructor(page: Page) {
        super(page);
        this.logo = page
            .getByRole('banner')
            .locator('a img[src*="logo.svg"]')
            .first();
        this.elements = {
            events: {
                locator: page
                    .getByRole('banner')
                    .getByRole('link', { name: 'Events' }),
                expectedUrl: /\/calendar/,
            },
            ratings: {
                locator: page
                    .getByRole('banner')
                    .getByRole('link', { name: 'Ratings' }),
                expectedUrl: /\/event-ratings/,
            },
            help: {
                locator: page
                    .getByRole('banner')
                    .getByText('Help', { exact: true }),
            },
            languageSwitcher: {
                locator: page
                    .getByRole('banner')
                    .getByText('عربى', { exact: true }),
            },
            search: {
                locator: page
                    .getByRole('banner')
                    .locator(
                        'input[type="search"], input[placeholder*="Search" i], button[aria-label*="Search" i]',
                    )
                    .filter({ visible: true }),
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

    // Открывает главную. Ждёт 'load', потому что с 'networkidle'
    // она может зависнуть
    async open() {
        await this.goto('/', 'load');
    }

    // Проверяет, что логотип виден и у него верная картинка
    async checkLogo() {
        await this.expectVisible(this.logo);
        await expect(this.logo).toHaveAttribute('src', '/images/logo.svg');
    }

    // Открывает календарь, нажимает на логотип и проверяет возврат на главную
    async checkLogoBackHome() {
        await this.goto('/calendar', 'load');
        await this.click(this.logo);
        await expect(this.page).toHaveURL('/');
    }

    // Проверяет, что все элементы шапки видны
    async checkElementsVisible() {
        for (const item of Object.values(this.elements)) {
            await this.expectVisible(item.locator);
        }
    }

    // Проверяет, куда ведут ссылки шапки. Элементы без expectedUrl пропускает
    async checkElementsUrls() {
        for (const item of Object.values(this.elements)) {
            if ('expectedUrl' in item) {
                await this.open();
                await this.checkLink(item.locator, item.expectedUrl);
            }
        }
    }
}
