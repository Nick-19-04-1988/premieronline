import { test } from '@playwright/test';
import { Header } from '../pages/components/header.ts';
import { HomePages } from '../pages/homePage.ts';

test.describe('Главная страница', () => {
    // Открывает главную, проверяет адрес и заголовок
    test('адрес и заголовок верны', async ({ page }) => {
        const homePage = new HomePages(page);

        await homePage.open();
        await homePage.checkPageMeta();
    });
});

test.describe('Шапка сайта', () => {
    let header: Header;

    // Перед каждым тестом открывает главную страницу
    test.beforeEach(async ({ page }) => {
        header = new Header(page);
        await header.open();
    });

    // Проверяет, что видны все элементы шапки
    test('элементы шапки видны', async () => {
        await header.checkElementsVisible();
    });

    // Проверяет видимость и картинку логотипа
    test('логотип виден', async () => {
        await header.checkLogo();
    });

    // Переходит в календарь и возвращается на главную через логотип
    test('логотип ведёт на главную', async () => {
        await header.checkLogoBackHome();
    });

    // Проверяет ссылки Events, Ratings, Sign in и Create Account
    test('ссылки шапки ведут на нужные страницы', async () => {
        await header.checkElementsUrls();
    });
});
