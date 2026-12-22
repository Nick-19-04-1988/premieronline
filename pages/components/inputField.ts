import { Locator, Page } from '@playwright/test';

export class InputField {
    readonly locator: Locator;
    readonly placeholder: string;
    constructor(page: Page, name: string, placeholder: string) {
        this.locator = page.locator(`input[name="${name}"]`);
        this.placeholder = placeholder;
    }
}
