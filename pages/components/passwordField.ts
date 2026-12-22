import { Locator, Page } from '@playwright/test';
import { InputField } from './inputField.ts';

export class PasswordField extends InputField {
    readonly toggleButton: Locator;

    constructor(page: Page, name: string, placeholder: string) {
        super(page, name, placeholder);
        this.toggleButton = this.locator.locator('../..').locator('button');
    }
}
