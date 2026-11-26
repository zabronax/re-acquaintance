import { test, expect } from '@playwright/test';

test.describe('As an interested customer', () => {
	test('I want to sign up for a free account', async ({ page }) => {
		// 1. Navigate to landing page
		await test.step('Navigate to landing page', async () => {
			await page.goto('/');
		});

		// 2. Navigate to the registration CTA and start the registration process
		await test.step('Navigate to registratation CTA and follow the link', async () => {
			await page
				.getByRole('link', { name: /register/i })
				.first() // Hero section
				.click();
			await expect(page).toHaveURL(/registration/);
			await expect(page.locator('body')).toBeVisible();
		});

		// 3. Complete the registration process
		test.fixme(true, 'Registration flow not implemented yet');
	});
});
