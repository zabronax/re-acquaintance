// e2e/compliance/accessibility-smoke.spec.ts
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Accessibility compliance smoke', () => {
	test.fail('homepage has no automatically detectable WCAG A/AA violations', async ({ page }) => {
		await test.step('Navigate to root', async () => {
			await page.goto('/');
		});

		await test.step('Check WCAG compliance', async () => {
			const results = await new AxeBuilder({ page })
				.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
				.analyze();

			expect(results.violations).toEqual([]);
		});
	});
});
