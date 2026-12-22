import type { RegistrationData } from '../pages/registration.ts';

export const testData: RegistrationData = {
    firstName: 'place',

    lastName: 'holder',

    email: 'examble@gmail.com',

    password: 'superParol123',

    confirmPassword: 'superParol123',
};

export const mismatchedConfirmPassword = 'otherParol456';

export const uniqueEmail = () => `user+${Date.now()}@example.com`;
