import type { RegistrationData } from '../pages/registration.ts';

const firstNames = [
    'Alexander',
    'Sophia',
    'Daniel',
    'Victoria',
    'Adrian',
    'Emilia',
];
const lastNames = [
    'Bennett',
    'Sterling',
    'Carter',
    'Hayes',
    'Morgan',
    'Sinclair',
];

const pick = (list: string[]) => list[Math.floor(Math.random() * list.length)];
const randomChar = (chars: string) =>
    chars[Math.floor(Math.random() * chars.length)];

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

export const uniqueEmail = (name = 'user') =>
    `${name}.${Date.now()}@example.com`.toLowerCase();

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

export const mismatchedConfirmPassword = 'OtherParol456';
