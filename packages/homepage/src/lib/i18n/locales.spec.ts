import { describe, expect, it } from 'vitest';
import { baseLocaleTag, baseLocaleUrlPrefix } from './locales';

describe('i18n locale constants', () => {
	it('uses en-GB as the base locale tag', () => {
		expect(baseLocaleTag).toBe('en-GB');
	});

	it('defines the base locale URL prefix for canonicalization', () => {
		expect(baseLocaleUrlPrefix).toBe('/en-GB');
	});
});
