import { test } from '@playwright/test';
import { Registration } from '../pages/registration.ts';
import {
    createUser,
    mismatchedConfirmPassword,
} from '../pages/registrationData.ts';

test.describe('Registration page', () => {
    let registration: Registration;

    test.beforeEach(async ({ page }) => {
        registration = new Registration(page);
        await registration.open();
    });

    test('page meta and elements are correct', async () => {
        await registration.expectPageMeta();
        await registration.expectElementsVisible();
        await registration.expectPlaceholders();
    });

    test('inputs accept values', async () => {
        const user = createUser();
        await registration.fillForm(user);
        await registration.expectFormValues(user);
    });

    test('password visibility toggles work both ways', async () => {
        await registration.expectPasswordTogglesWork();
    });

    test('successful registration', async () => {
        await registration.register(createUser());
        await registration.expectRegistrationSucceeded();
    });

    test('empty form stays on the registration page', async () => {
        await registration.submit();
        await registration.expectStillOnRegistration();
    });

    test('mismatched passwords do not register', async () => {
        await registration.fillForm({
            ...createUser(),
            confirmPassword: mismatchedConfirmPassword,
        });
        await registration.submit();
        await registration.expectStillOnRegistration();
    });
});
