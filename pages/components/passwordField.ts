import { Locator, Page } from '@playwright/test';
import { InputField } from './inputField.ts';

// Поле пароля: обычное поле ввода и кнопка показа пароля
export class PasswordField extends InputField {
    readonly toggleButton: Locator;

    // Создаёт поле как в InputField и находит рядом с ним кнопку показа
    constructor(page: Page, name: string, placeholder: string) {
        super(page, name, placeholder);
        this.toggleButton = this.locator.locator('../..').locator('button');
    }
}
