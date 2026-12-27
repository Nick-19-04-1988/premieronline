import { expect, test, Locator, Page } from '@playwright/test';
import type { InputField } from './components/inputField.ts';

// Базовый класс: общие действия и проверки для всех страниц
export class BasePage {
    // Сохраняет страницу браузера в this.page
    constructor(readonly page: Page) {}

    // Обёртка для всех методов ниже: показывает действие отдельным шагом
    // в отчёте, пишет результат в консоль и передаёт ошибку дальше,
    // чтобы тест упал
    protected async run(name: string, action: () => Promise<void>) {
        await test.step(name, async () => {
            try {
                await action();
                console.log(`OK: ${name}`);
            } catch (error) {
                console.log(`FAIL: ${name} | url: ${this.page.url()}`);
                throw error;
            }
        });
    }

    // Открывает страницу и ждёт загрузки. По умолчанию ждёт, пока
    // затихнет сеть ('networkidle'), с 'load' ждёт только саму страницу
    async goto(url: string, waitUntil: 'load' | 'networkidle' = 'networkidle') {
        await this.run(`Открыть ${url}`, async () => {
            await this.page.goto(url, { waitUntil });
        });
    }

    // Проверяет, что элемент виден на странице
    async expectVisible(locator: Locator) {
        await this.run(`Должен быть виден ${locator}`, async () => {
            await expect(locator).toBeVisible();
        });
    }

    // Проверяет, что поле пустое. Упадёт, если в нём NaN или другой текст
    async expectEmpty(locator: Locator) {
        await this.run(`Должно быть пустым ${locator}`, async () => {
            await expect(locator).toHaveValue('');
        });
    }

    // Ждёт, пока элемент станет активным, и нажимает на него
    async click(locator: Locator) {
        await this.run(`Клик по ${locator}`, async () => {
            await expect(locator).toBeEnabled();
            await locator.click();
        });
    }

    // Вводит значение и проверяет, что оно осталось в поле.
    // Если сайт сбросил значение, повторяет ввод в течение 5 секунд
    async fill(locator: Locator, value: string) {
        await this.run(`Ввод "${value}" в ${locator}`, async () => {
            await expect(locator).toBeEditable();
            await expect(async () => {
                await locator.fill(value, { timeout: 1000 });
                await expect(locator).toHaveValue(value, { timeout: 1000 });
            }).toPass({ timeout: 5000 });
        });
    }

    // Нажимает на ссылку и проверяет, что открылся нужный адрес
    async checkLink(locator: Locator, expectedUrl: string | RegExp) {
        await this.run(
            `Ссылка ${locator} ведёт на ${expectedUrl}`,
            async () => {
                await this.click(locator);
                await expect(this.page).toHaveURL(expectedUrl);
            },
        );
    }

    // Проверяет поле до ввода: видно, пустое, с верным placeholder
    // и доступно для ввода
    async checkInput({ locator, placeholder }: InputField) {
        await this.run(`Поле "${placeholder}" готово к вводу`, async () => {
            await this.expectVisible(locator);
            await this.expectEmpty(locator);
            await expect(locator).toHaveAttribute('placeholder', placeholder);
            await expect(locator).toBeEditable();
        });
    }

    // Проверяет, что кнопка видна и активна, но не нажимает на неё
    async checkButton(locator: Locator) {
        await this.run(`Кнопка ${locator} видна и активна`, async () => {
            await this.expectVisible(locator);
            await expect(locator).toBeEnabled();
        });
    }
}
