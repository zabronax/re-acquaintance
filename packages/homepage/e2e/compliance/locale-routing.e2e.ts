import { test, expect } from '@playwright/test';

test.describe('Locale routing compliance', () => {
	test('base locale uses an unprefixed URL', async ({ page }) => {
		await test.step('Open the home page without a language prefix', async () => {
			await page.goto('/');
		});

		await test.step('Verify British English is active', async () => {
			await expect(page).toHaveURL(/\/$/);
			await expect(page.locator('html')).toHaveAttribute('lang', 'en-GB');
		});
	});

	test('prefixed en-GB URLs redirect to unprefixed canonical paths', async ({ page }) => {
		await test.step('Open a prefixed British English path', async () => {
			await page.goto('/en-GB/registration');
		});

		await test.step('Verify redirect to the unprefixed canonical URL', async () => {
			await expect(page).toHaveURL(/\/registration\/?$/);
			await expect(page.locator('html')).toHaveAttribute('lang', 'en-GB');
			await expect(page.locator('[data-registration-kind="self-serviced"]')).toBeVisible();
		});
	});

	test('prefixed en-GB home redirects to unprefixed root', async ({ page }) => {
		await test.step('Open the prefixed British English home path', async () => {
			await page.goto('/en-GB');
		});

		await test.step('Verify redirect to the site root', async () => {
			await expect(page).toHaveURL(/\/$/);
			await expect(page.locator('html')).toHaveAttribute('lang', 'en-GB');
		});
	});

	test('Norwegian Bokmål uses a prefixed URL', async ({ page }) => {
		await test.step('Open the Bokmål home page', async () => {
			await page.goto('/nb-NO');
		});

		await test.step('Verify the locale is reflected in the document', async () => {
			await expect(page).toHaveURL(/\/nb-NO\/?$/);
			await expect(page.locator('html')).toHaveAttribute('lang', 'nb-NO');
		});

		await test.step('Verify internal links keep the Bokmål URL prefix', async () => {
			const products = page
				.getByRole('navigation', { name: 'Main navigation' })
				.getByRole('link', { name: 'Products' });
			await expect(products).toHaveAttribute('href', /\/nb-NO\/products\/?$/);
		});
	});
});
