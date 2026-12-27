import { Locator, Page } from '@playwright/test';

// Поле ввода
export class InputField {
    readonly locator: Locator;
    readonly placeholder: string;

    // Находит поле по атрибуту name и запоминает ожидаемый placeholder
    constructor(page: Page, name: string, placeholder: string) {
        this.locator = page.locator(`input[name="${name}"]`);
        this.placeholder = placeholder;
    }
}
