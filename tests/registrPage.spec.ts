//import { expect, test } from '@playwright/test';

/**test('bot', async ({ page }) => {
    await page.goto(
        'https://t.me/playwrightfortestbot?start=a33bec67-1d14-41ba-834c-26b147a00522',
    );
    await page.getByRole('link', { name: 'Start Bot' }).click();
    const PlaywrightForTest = page.url();
    console.log('ссылка:', PlaywrightForTest);
    await expect(page).toHaveURL(PlaywrightForTest);
}); */

/**
 * test.describe('Check Registration page', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.premieronline.com/action/register', {
            waitUntil: 'domcontentloaded',
        });
    });
    test('check Url', async ({ page }) => {
        await expect(page).toHaveURL(
            'https://www.premieronline.com/action/register',
        );
    });
    test('check Title', async ({ page }) => {
        await expect(page).toHaveTitle('Register');
    });
    test('check input FIRST NAME', async ({ page }) => {
        const firstNameInput = page.locator('input[name="firstName"]');
        await expect(firstNameInput).toHaveAttribute(
            'placeholder',
            'First Name',
        );
        await firstNameInput.fill('place');
        await expect(firstNameInput).toHaveValue('place');
    });
    test('check input LAST NAME', async ({ page }) => {
        const lastNameInput = page.locator('input[name="lastName"]');
        await expect(lastNameInput).toHaveAttribute('placeholder', 'Last Name');
        await lastNameInput.fill('holder');
        await expect(lastNameInput).toHaveValue('holder');
    });
    test('check input EMAIL', async ({ page }) => {
        const emailInput = page.locator('input[name="email"]');
        await expect(emailInput).toHaveAttribute(
            'placeholder',
            'Email: we send your confirmations and receipts here.',
        );
        await emailInput.fill('examble@gmail.com');
        await expect(emailInput).toHaveValue('examble@gmail.com');
    });
    test('check input PASSWORD', async ({ page }) => {
        const passwordInput = page.locator('input[name="password"]');
        const buttonSVG = passwordInput.locator('../..').locator('button');
        await expect(passwordInput).toHaveAttribute(
            'placeholder',
            'Password (8 characters alphanumeric)',
        );
        await passwordInput.fill('123456789');
        await expect(passwordInput).toHaveValue('123456789');

        await expect(passwordInput).toHaveAttribute('type', 'password');
        await buttonSVG.click();
        await expect(passwordInput).toHaveAttribute('type', 'text');
    });
    test('check input REPEAT PASSWORD', async ({ page }) => {
        const repeatPasswordInput = page.locator(
            'input[name="repeatPassword"]',
        );
        const buttonSVG = repeatPasswordInput
            .locator('../..')
            .locator('button');
        await expect(repeatPasswordInput).toHaveAttribute(
            'placeholder',
            'Repeat Password',
        );
        await repeatPasswordInput.fill('123456789');
        await expect(repeatPasswordInput).toHaveValue('123456789');

        await expect(repeatPasswordInput).toHaveAttribute('type', 'password');
        await buttonSVG.click();
        await expect(repeatPasswordInput).toHaveAttribute('type', 'text');
    });
    test('check button CONTINUE', async ({ page }) => {
        const contButton = page.locator('button[type="submit"]', {
            hasText: 'Continue',
        });
        const emailInput = page.locator('input[name="email"]');
        const firstNameInput = page.locator('input[name="firstName"]');
        const lastNameInput = page.locator('input[name="lastName"]');
        const passwordInput = page.locator('input[name="password"]');
        const repeatPasswordInput = page.locator(
            'input[name="repeatPassword"]',
        );

        await emailInput.fill('examble1345_567@gmail.com');
        await firstNameInput.fill('place');
        await lastNameInput.fill('holder');
        await passwordInput.fill('Pass12345');
        await repeatPasswordInput.fill('Pass12345');

        await contButton.click();
        await expect(page).not.toHaveURL(
            'https://www.premieronline.com/action/dologin?registered_name=place',
        );
    });
});
 */

import { test } from '@playwright/test';
import { Registration } from '../pages/registration.ts';
import { testData, uniqueEmail } from '../pages/registrationData.ts';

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
        await registration.fillForm(testData);
        await registration.expectFormValues(testData);
    });

    test('password visibility toggles work both ways', async () => {
        await registration.expectPasswordTogglesWork();
    });

    test('successful registration', async () => {
        await registration.register({ ...testData, email: uniqueEmail() });
        await registration.expectRegistrationSucceeded();
    });

    test('empty form stays on the registration page', async () => {
        await registration.submit();
        await registration.expectStillOnRegistration();
    });

    test('mismatched passwords do not register', async () => {
        await registration.fillForm({
            ...testData,
            email: uniqueEmail(),
            confirmPassword: 'otherParol456',
        });
        await registration.submit();
        await registration.expectStillOnRegistration();
    });
});
