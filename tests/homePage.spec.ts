import { expect, test } from '@playwright/test';
import { Header } from '../pages/components/header.ts';

test.describe('Header', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.premieronline.com/');
    });

    test('елементи header видимі', async ({ page }) => {
        const header = new Header(page);

        await header.checkElementsVisible();
    });

    test('логотип видимий', async ({ page }) => {
        const logo = page
            .getByRole('banner')
            .getByRole('link')
            .filter({ has: page.getByRole('img') })
            .first();

        await expect(logo).toBeVisible();
    });

    test('логотип веде на головну', async ({ page }) => {
        await page.goto('https://www.premieronline.com/calendar');

        await page
            .getByRole('banner')
            .getByRole('link')
            .filter({ has: page.getByRole('img') })
            .first()
            .click();

        await expect(page).toHaveURL('https://www.premieronline.com/');
    });

    test('Events веде на календар', async ({ page }) => {
        await page
            .getByRole('banner')
            .getByRole('link', { name: 'Events', exact: true })
            .click();

        await expect(page).toHaveURL(/\/calendar/);
    });

    test('Ratings веде на рейтинги', async ({ page }) => {
        await page
            .getByRole('banner')
            .getByRole('link', { name: 'Ratings', exact: true })
            .click();

        await expect(page).toHaveURL(/\/event-ratings/);
    });
});
