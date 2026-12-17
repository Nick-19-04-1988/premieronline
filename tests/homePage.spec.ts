import { expect, test } from '@playwright/test';

/*
 test.describe('check Homepage', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.premieronline.com');
    });
    test('check Url', async ({ page }) => {
        await expect(page).toHaveURL('https://www.premieronline.com');
    });
    test('check Title', async ({ page }) => {
        await expect(page).toHaveTitle(
            'Premier Online - leading provider of online event registration for sports events',
        );
    });
    test('check Logo Header', async ({ page }) => {
        const logoLink = page.getByAltText('Premier Online').first();
        await expect(logoLink).toBeVisible();
        await expect(logoLink).toHaveAttribute('src', '/images/logo.svg');
    });
    test('check Logo redirects to Homepage', async ({ page }) => {
        await page.goto('https://www.premieronline.com/calendar');
        const logoLink = page.getByAltText('Premier Online').first();
        await logoLink.click();
        await expect(page).toHaveURL('https://www.premieronline.com');
    });
    test('check dropdown', async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 });
        const dropdown = page.getByRole('button', { name: 'Menu' });
        await expect(dropdown).toBeVisible();
        await dropdown.click();

        const visibleItems = [
            'Events',
            'Ratings',
            'Help',
            'عربى',
            'Sign in',
            'Create Account',
        ];
        for (const item of visibleItems) {
            await expect(
                page
                    .getByText(item, { exact: true })
                    .filter({ visible: true })
                    .first(),
            ).toBeVisible();
        }
        //      const menuItems = ['Events', 'Ratings', 'Help', 'عربى'];
        //     for (const item of menuItems) {
         //        await expect(
         //            page.getByText(item, { exact: true }).last(),
         //        ).toBeVisible();
        //     }
    });

    test('check desktop Header navigation', async ({ page }) => {
        await page.setViewportSize({ width: 1280, height: 720 });
        const visibleItems = [
            'Events',
            'Ratings',
            'Help',
            'عربى',
            'Sign in',
            'Create Account',
        ];
        for (const item of visibleItems) {
            await expect(
                page
                    .getByText(item, { exact: true })
                    .filter({ visible: true })
                    .first(),
            ).toBeVisible();
        }
    });
    test('check button signIn', async ({ page }) => {
        const signIn = page.getByRole('button', { name: 'Sign in' }).first();
        await expect(signIn).toBeVisible();
        await signIn.click();
        await expect(page.getByText('Your personal details')).toBeVisible();
        await expect(page).toHaveURL(
            'https://www.premieronline.com/action/dologin',
        );
    });
    test('check Header redirect ', async ({ page }) => {
        await page.setViewportSize({ width: 1280, height: 720 });
        const headerLinks = [
            {
                name: 'Events',
                expectedUrl: 'https://www.premieronline.com/calendar',
            },
            {
                name: 'Ratings',
                expectedUrl: 'https://www.premieronline.com/event-ratings',
            },
            //        { name: 'Help', expectedUrl: '' },
            //         { name: 'عربى', expectedUrl: '' },
            {
                name: 'Sign in',
                expectedUrl: 'https://www.premieronline.com/action/dologin',
            },
            {
                name: 'Create Account',
                expectedUrl: 'https://www.premieronline.com/action/register',
            },
        ];
        for (const link of headerLinks) {
            await test.step(`Check redirect for ${link.name}`, async () => {
                if (page.url() !== 'https://www.premieronline.com') {
                    await page.goto('https://www.premieronline.com');
                }

                const navItem = page
                    .getByText(link.name, { exact: true })
                    .filter({ visible: true })
                    .first();

                await expect(navItem).toBeVisible();
                await navItem.click();

                await expect(page).toHaveURL(link.expectedUrl);
            });
        }
    });
});
*/

test.describe('Header', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.premieronline.com/');
    });

    test('елементи header видимі', async ({ page }) => {
        const header = page.getByRole('banner');

        await expect(
            header.getByRole('link', { name: 'Events', exact: true }),
        ).toBeVisible();
        await expect(
            header.getByRole('link', { name: 'Ratings', exact: true }),
        ).toBeVisible();
        await expect(header.getByText('Help', { exact: true })).toBeVisible();
        await expect(header.getByText('عربى', { exact: true })).toBeVisible();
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
