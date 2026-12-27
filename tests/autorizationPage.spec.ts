import { test } from '@playwright/test';
import { Autorization } from '../pages/autorization.ts';
import { loginData, wrongLoginData } from '../pages/autorizationData.ts';

test.describe('Страница входа', () => {
    let autorization: Autorization;

    // Перед каждым тестом открывает страницу входа
    test.beforeEach(async ({ page }) => {
        autorization = new Autorization(page);
        await autorization.open();
    });

    // Проверяет страницу до ввода: адрес, заголовок, поля и кнопки
    test('адрес, заголовок и элементы страницы верны', async () => {
        await autorization.checkPageMeta();
        await autorization.checkInputs();
        await autorization.checkButtons();
    });

    // Вводит данные и сверяет значения в полях, форму не отправляет
    test('поля принимают значения', async () => {
        await autorization.fillForm(loginData);
        await autorization.checkFormValues(loginData);
    });

    // Проверяет, что скрытый пароль можно показать
    test('кнопка показа пароля работает', async () => {
        await autorization.checkPasswordToggle();
    });

    // Проверяет ссылки под формой входа
    test('ссылки ведут на нужные страницы', async () => {
        await autorization.checkAdditionalLinks();
    });

    // Входит с выдуманными данными и проверяет сообщение об ошибке
    test('вход с неверными данными не проходит', async () => {
        await autorization.login(wrongLoginData);
        await autorization.checkErrorVisible('Invalid email or password.');
        await autorization.checkStillOnLogin();
    });

    // Нажимает Sign in без данных и проверяет подсказки под полями
    test('пустая форма не отправляется', async () => {
        await autorization.click(autorization.elements.signInButton.locator);
        await autorization.checkErrorVisible(
            'Please enter your email address.',
        );
        await autorization.checkErrorVisible('Please enter your password.');
        await autorization.checkStillOnLogin();
    });
});
