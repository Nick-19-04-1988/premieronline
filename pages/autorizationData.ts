import type { LoginData } from './autorization.ts';

// Данные для проверки ввода в поля
export const loginData: LoginData = {
    email: 'examble@gmail.com',
    password: 'superParol123',
};

// Выдуманные данные для проверки неудачного входа
export const wrongLoginData: LoginData = {
    email: 'nobody.playwright@example.com',
    password: 'WrongParol123',
};
