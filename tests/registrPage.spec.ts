import { test } from '@playwright/test';
import { Registration } from '../pages/registration.ts';
import {
    createUser,
    mismatchedConfirmPassword,
} from '../pages/registrationData.ts';

test.describe('Страница регистрации', () => {
    let registration: Registration;

    // Перед каждым тестом открывает страницу регистрации
    test.beforeEach(async ({ page }) => {
        registration = new Registration(page);
        await registration.open();
    });

    // Проверяет страницу до ввода: адрес, заголовок, поля и кнопки
    test('адрес, заголовок и элементы страницы верны', async () => {
        await registration.expectPageMeta();
        await registration.expectInputs();
        await registration.expectButtons();
    });

    // Заполняет форму случайным пользователем и сверяет значения в полях
    test('поля принимают значения', async () => {
        const user = createUser();
        await registration.fillForm(user);
        await registration.expectFormValues(user);
    });

    // Проверяет, что оба пароля можно показать и снова скрыть
    test('кнопки показа пароля включаются и выключаются', async () => {
        await registration.expectPasswordTogglesWork();
    });

    // Регистрирует нового пользователя. Создаёт на сайте реальный аккаунт
    test('успешная регистрация', async () => {
        await registration.register(createUser());
        await registration.expectRegistrationSucceeded();
    });

    // Отправляет пустую форму и проверяет, что страница не сменилась
    test('пустая форма не отправляется', async () => {
        await registration.submit();
        await registration.expectStillOnRegistration();
    });

    // Вводит разные пароли и проверяет, что страница не сменилась
    test('регистрация не проходит, если пароли не совпадают', async () => {
        await registration.fillForm({
            ...createUser(),
            confirmPassword: mismatchedConfirmPassword,
        });
        await registration.submit();
        await registration.expectStillOnRegistration();
    });
});
