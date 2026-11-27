import { test } from '@playwright/test';
import { errorFallbackPath } from '../error-fallback-path.js';
import { expectPageMeetsWcag } from './axe.js';

test.describe('Accessibility compliance (error fallback)', () => {
	test(`${errorFallbackPath} has no automatically detectable WCAG A/AA violations`, async ({
		page
	}) => {
		await expectPageMeetsWcag(page, errorFallbackPath);
	});
});
