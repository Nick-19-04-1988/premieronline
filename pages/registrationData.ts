import type { RegistrationData } from '../pages/registration.ts';

// Имена, из которых случайно выбирается одно
const firstNames = [
    'Alexander',
    'Sophia',
    'Daniel',
    'Victoria',
    'Adrian',
    'Emilia',
];

// Фамилии, из которых случайно выбирается одна
const lastNames = [
    'Bennett',
    'Sterling',
    'Carter',
    'Hayes',
    'Morgan',
    'Sinclair',
];

// Возвращает случайный элемент списка
const pick = (list: string[]) => list[Math.floor(Math.random() * list.length)];

// Возвращает случайный символ строки
const randomChar = (chars: string) =>
    chars[Math.floor(Math.random() * chars.length)];

// Создаёт случайный пароль. В нём всегда есть заглавная буква, строчная
// буква и цифра, остальные символы случайные, в конце всё перемешивается
export const generatePassword = (length = 8) => {
    const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lower = 'abcdefghijklmnopqrstuvwxyz';
    const digits = '0123456789';

    const chars = [randomChar(upper), randomChar(lower), randomChar(digits)];

    while (chars.length < length) {
        chars.push(randomChar(upper + lower + digits));
    }

    for (let i = chars.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [chars[i], chars[j]] = [chars[j], chars[i]];
    }

    return chars.join('');
};

// Создаёт уникальную почту: добавляет к имени текущее время
export const uniqueEmail = (name = 'user') =>
    `${name}.${Date.now()}@example.com`.toLowerCase();

// Создаёт нового случайного пользователя для регистрации
export const createUser = (): RegistrationData => {
    const firstName = pick(firstNames);
    const lastName = pick(lastNames);
    const password = generatePassword();

    return {
        firstName,
        lastName,
        email: uniqueEmail(`${firstName}.${lastName}`),
        password,
        confirmPassword: password,
    };
};

// Повтор пароля, который не совпадает с основным
export const mismatchedConfirmPassword = 'OtherParol456';
