import { test, expect } from '@playwright/test';
import { registrationPaths } from '../../src/routes/registration/kinds';

test.describe('Registration flow', () => {
	test.describe('Self-serviced prospect', () => {
		test('reaches registration from the public marketing site', async ({ page }) => {
			// 1. Navigate to landing page
			await test.step('Navigate to landing page', async () => {
				await page.goto('/');
			});

			// 2. Follow the public registration CTA
			await test.step('Follow the public registration CTA', async () => {
				await page
					.getByRole('link', { name: /register/i })
					.first()
					.click();
				await expect(page).toHaveURL(new RegExp(`${registrationPaths['self-serviced']}/?$`));
			});

			// 3. Reach the self-serviced registration entry point
			await test.step('Reach the self-serviced registration entry point', async () => {
				await expect(page.locator('[data-section="registration"]')).toBeVisible();
				await expect(page.locator('[data-registration-kind="self-serviced"]')).toBeVisible();
			});
		});
	});

	test.describe('Referred prospect', () => {
		test('reaches registration through the referral entry point', async ({ page }) => {
			// 1. Open the referral registration entry point
			await test.step('Open the referral registration entry point', async () => {
				await page.goto(registrationPaths.referred);
			});

			// 2. Verify the referred registration stub is shown
			await test.step('Verify the referred registration stub is shown', async () => {
				await expect(page).toHaveURL(new RegExp(`${registrationPaths.referred}/?$`));
				await expect(page.locator('[data-section="registration"]')).toBeVisible();
				await expect(page.locator('[data-registration-kind="referred"]')).toBeVisible();
			});
		});
	});

	test.describe('Sponsored account', () => {
		test('reaches registration through the sponsorship entry point', async ({ page }) => {
			// 1. Open the sponsored registration entry point
			await test.step('Open the sponsored registration entry point', async () => {
				await page.goto(registrationPaths.sponsored);
			});

			// 2. Verify the sponsored registration stub is shown
			await test.step('Verify the sponsored registration stub is shown', async () => {
				await expect(page).toHaveURL(new RegExp(`${registrationPaths.sponsored}/?$`));
				await expect(page.locator('[data-section="registration"]')).toBeVisible();
				await expect(page.locator('[data-registration-kind="sponsored"]')).toBeVisible();
			});
		});
	});
});
