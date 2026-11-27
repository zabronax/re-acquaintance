import { test, expect } from '@playwright/test';
import { errorFallbackPath } from './error-fallback-path.js';

const missingPath = errorFallbackPath;

test.describe('Not found compliance', () => {
	test('unknown URLs surface a visible 404 error page', async ({ page }) => {
		let response: Awaited<ReturnType<typeof page.goto>>;

		// 1. Open a URL that has no matching route
		await test.step('Open a URL that has no matching route', async () => {
			response = await page.goto(missingPath);
		});

		// 2. Verify the response is a not-found error
		await test.step('Verify the response is a not-found error', async () => {
			expect(response?.status(), 'HTTP status should be 404').toBe(404);
		});

		// 3. Verify the error page is shown for that URL
		await test.step('Verify the error page is shown for that URL', async () => {
			await expect(page).toHaveURL(new RegExp(`${missingPath.replace(/\//g, '\\/')}$`));
			await expect(page.locator('[data-section="error"]')).toBeVisible();
		});
	});
});
