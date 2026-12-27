import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './basePage.ts';
import { PasswordField } from './components/passwordField.ts';
import { InputField } from './components/inputField.ts';

// Данные для регистрации. confirmPassword можно не указывать
export interface RegistrationData {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword?: string;
}

// Страница регистрации
export class Registration extends BasePage {
    readonly url = '/action/register';
    readonly title = 'Register';

    readonly firstName: InputField;
    readonly lastName: InputField;
    readonly email: InputField;
    readonly password: PasswordField;
    readonly confirmPassword: PasswordField;
    readonly submitButton: Locator;

    // Находит на странице поля формы и кнопку Continue
    constructor(page: Page) {
        super(page);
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

    // Возвращает все поля формы одним списком
    private get inputs(): InputField[] {
        return [
            this.firstName,
            this.lastName,
            this.email,
            this.password,
            this.confirmPassword,
        ];
    }

    // Возвращает оба поля пароля
    private get passwordFields(): PasswordField[] {
        return [this.password, this.confirmPassword];
    }

    // Открывает страницу регистрации
    async open() {
        await this.goto(this.url);
    }

    // Проверяет адрес и заголовок страницы
    async expectPageMeta() {
        await expect(this.page).toHaveURL(this.url);
        await expect(this.page).toHaveTitle(this.title);
    }

    // Проверяет все поля формы до ввода
    async expectInputs() {
        for (const field of this.inputs) {
            await this.checkInput(field);
        }
    }

    // Проверяет обе кнопки показа пароля и кнопку Continue
    async expectButtons() {
        for (const { toggleButton } of this.passwordFields) {
            await this.checkButton(toggleButton);
        }
        await this.checkButton(this.submitButton);
    }

    // Заполняет все поля, но не отправляет форму.
    // Если confirmPassword не передан, повторяет основной пароль
    async fillForm(data: RegistrationData) {
        await this.fill(this.firstName.locator, data.firstName);
        await this.fill(this.lastName.locator, data.lastName);
        await this.fill(this.email.locator, data.email);
        await this.fill(this.password.locator, data.password);
        await this.fill(
            this.confirmPassword.locator,
            data.confirmPassword ?? data.password,
        );
    }

    // Проверяет, что в полях стоят введённые значения
    async expectFormValues(data: RegistrationData) {
        await expect(this.firstName.locator).toHaveValue(data.firstName);
        await expect(this.lastName.locator).toHaveValue(data.lastName);
        await expect(this.email.locator).toHaveValue(data.email);
        await expect(this.password.locator).toHaveValue(data.password);
        await expect(this.confirmPassword.locator).toHaveValue(
            data.confirmPassword ?? data.password,
        );
    }

    // Для каждого поля пароля нажимает кнопку показа дважды:
    // пароль сначала становится виден, потом снова скрывается
    async expectPasswordTogglesWork() {
        for (const { locator, toggleButton } of this.passwordFields) {
            await expect(locator).toHaveAttribute('type', 'password');
            await this.click(toggleButton);
            await expect(locator).toHaveAttribute('type', 'text');
            await this.click(toggleButton);
            await expect(locator).toHaveAttribute('type', 'password');
        }
    }

    // Нажимает кнопку Continue
    async submit() {
        await this.click(this.submitButton);
    }

    // Заполняет форму и отправляет её
    async register(data: RegistrationData) {
        await this.fillForm(data);
        await this.submit();
    }

    // Проверяет сообщение о том, что письмо для активации отправлено
    async expectRegistrationSucceeded() {
        await this.expectVisible(
            this.page.getByText('Activation email has been sent.'),
        );
    }

    // Проверяет, что мы остались на странице регистрации
    async expectStillOnRegistration() {
        await expect(this.page).toHaveURL(this.url);
    }
}
