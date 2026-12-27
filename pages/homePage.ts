import { expect } from '@playwright/test';
import { BasePage } from './basePage.ts';

// Главная страница
export class HomePages extends BasePage {
    readonly url = '/';
    readonly title =
        'Premier Online - leading provider of online event registration for sports events';

    // Открывает главную. Ждёт 'load', потому что с 'networkidle'
    // она может зависнуть
    async open() {
        await this.goto(this.url, 'load');
    }

    // Проверяет адрес и заголовок страницы
    async checkPageMeta() {
        await expect(this.page).toHaveURL(this.url);
        await expect(this.page).toHaveTitle(this.title);
    }
}
