import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './basePage.ts';
import { PasswordField } from './components/passwordField.ts';
import { InputField } from './components/inputField.ts';

// Данные для входа
export interface LoginData {
    email: string;
    password: string;
}

// Страница входа
export class Autorization extends BasePage {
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

    // Находит на странице поля, кнопку и ссылки. Create Account и Register
    // as a Guest ищет внутри main, чтобы не взять ссылку из шапки
    constructor(page: Page) {
        super(page);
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

    // Открывает страницу входа
    async open() {
        await this.goto(this.url);
    }

    // Проверяет адрес и заголовок страницы
    async checkPageMeta() {
        await expect(this.page).toHaveURL(this.url);
        await expect(this.page).toHaveTitle(this.title);
    }

    // Проверяет поля email и пароля до ввода
    async checkInputs() {
        await this.checkInput(this.elements.email);
        await this.checkInput(this.elements.password);
    }

    // Проверяет кнопку показа пароля и кнопку Sign in
    async checkButtons() {
        await this.checkButton(this.elements.password.toggleButton);
        await this.checkButton(this.elements.signInButton.locator);
    }

    // Вводит email и пароль, но не отправляет форму
    async fillForm(data: LoginData) {
        await this.fill(this.elements.email.locator, data.email);
        await this.fill(this.elements.password.locator, data.password);
    }

    // Проверяет, что в полях стоят введённые значения
    async checkFormValues(data: LoginData) {
        await expect(this.elements.email.locator).toHaveValue(data.email);
        await expect(this.elements.password.locator).toHaveValue(data.password);
    }

    // Нажимает на кнопку показа и проверяет, что скрытый пароль стал виден
    async checkPasswordToggle() {
        const { locator, toggleButton } = this.elements.password;
        await expect(locator).toHaveAttribute('type', 'password');
        await this.click(toggleButton);
        await expect(locator).toHaveAttribute('type', 'text');
    }

    // Проверяет, куда ведут ссылки под формой.
    // Перед каждой ссылкой заново открывает страницу входа
    async checkAdditionalLinks() {
        const links = [
            this.elements.forgotPasswordLink,
            this.elements.createAccountLink,
            this.elements.registerAsGuestLink,
        ];

        for (const link of links) {
            await this.open();
            await this.checkLink(link.locator, link.expectedUrl);
        }
    }

    // Заполняет форму и нажимает Sign in
    async login(data: LoginData) {
        await this.fillForm(data);
        await this.click(this.elements.signInButton.locator);
    }

    // Проверяет, что на странице появился указанный текст ошибки
    async checkErrorVisible(text: string) {
        await this.expectVisible(this.page.getByText(text));
    }

    // Проверяет, что вход не выполнен и мы остались на этой странице
    async checkStillOnLogin() {
        await expect(this.page).toHaveURL(this.url);
    }
}
