import { faker } from '@faker-js/faker';
import type { RegistrationData } from './registration.ts';

export const createUser = (): RegistrationData => {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const password = faker.internet.password({
        length: 10,
        pattern: /[A-Za-z0-9]/,
        prefix: 'Aa1',
    });

    const email = faker.internet
        .email({
            firstName,
            lastName: `${lastName}.${Date.now()}`,
            provider: 'example.com',
        })
        .toLowerCase();

    return { firstName, lastName, email, password, confirmPassword: password };
};

export const mismatchedConfirmPassword = 'OtherParol456';
