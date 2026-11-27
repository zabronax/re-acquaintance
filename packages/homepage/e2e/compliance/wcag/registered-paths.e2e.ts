import { test } from '@playwright/test';
import { visitablePagePaths } from '../../../src/lib/routes/visitable-page-paths.js';
import { expectPageMeetsWcag } from './axe.js';

test.describe('Accessibility compliance (registered paths)', () => {
	for (const path of visitablePagePaths) {
		test(`${path} has no automatically detectable WCAG A/AA violations`, async ({ page }) => {
			await expectPageMeetsWcag(page, path);
		});
	}
});
