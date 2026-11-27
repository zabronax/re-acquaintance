import { test, expect } from '@playwright/test';
import orgEn from '../../content/en-GB/organization.json' with { type: 'json' };
import orgNb from '../../content/nb-NO/organization.json' with { type: 'json' };

const heroTitleEn = orgEn.home.hero.title;
const heroTitleNb = orgNb.home.hero.title;

test.describe('Language switcher compliance', () => {
	test('switching to Bokmål updates URL and rendered copy without a full reload', async ({
		page
	}) => {
		await test.step('Open the British English home page', async () => {
			await page.goto('/');
			await expect(page).toHaveURL(/\/$/);
			await expect(page.locator('html')).toHaveAttribute('lang', 'en-GB');
			await expect(page.getByRole('heading', { level: 1, name: heroTitleEn })).toBeVisible();
		});

		await test.step('Choose Norwegian Bokmål from the switcher', async () => {
			const switcher = page.getByRole('navigation', { name: /language|språk/i });
			await switcher.getByRole('link', { name: 'Norwegian Bokmål' }).click();
		});

		await test.step('Verify locale, URL, and hero copy all match Bokmål', async () => {
			await expect(page).toHaveURL(/\/nb-NO\/?$/);
			await expect(page.locator('html')).toHaveAttribute('lang', 'nb-NO');
			await expect(page.getByRole('heading', { level: 1, name: heroTitleNb })).toBeVisible();
			await expect(page.getByRole('heading', { level: 1, name: heroTitleEn })).not.toBeVisible();
		});
	});

	test('switching to British English updates URL and rendered copy without a full reload', async ({
		page
	}) => {
		await test.step('Open the Bokmål home page', async () => {
			await page.goto('/nb-NO');
			await expect(page).toHaveURL(/\/nb-NO\/?$/);
			await expect(page.locator('html')).toHaveAttribute('lang', 'nb-NO');
			await expect(page.getByRole('heading', { level: 1, name: heroTitleNb })).toBeVisible();
		});

		await test.step('Choose British English from the switcher', async () => {
			const switcher = page.getByRole('navigation', { name: /language|språk/i });
			await switcher
				.getByRole('link', { name: /english \(united kingdom\)|engelsk \(storbritannia\)/i })
				.click();
		});

		await test.step('Verify locale, URL, and hero copy all match British English', async () => {
			await expect(page).toHaveURL(/\/$/);
			await expect(page.locator('html')).toHaveAttribute('lang', 'en-GB');
			await expect(page.getByRole('heading', { level: 1, name: heroTitleEn })).toBeVisible();
			await expect(page.getByRole('heading', { level: 1, name: heroTitleNb })).not.toBeVisible();
		});
	});
});
