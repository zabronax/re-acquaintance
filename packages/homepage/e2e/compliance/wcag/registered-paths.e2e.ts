import { test } from '@playwright/test';
import { pageRoutePaths } from '../../../src/lib/routes/page-routes.js';
import { expectPageMeetsWcag } from './axe.js';

test.describe('Accessibility compliance (registered paths)', () => {
	for (const path of pageRoutePaths) {
		test(`${path} has no automatically detectable WCAG A/AA violations`, async ({ page }) => {
			await expectPageMeetsWcag(page, path);
		});
	}
});
