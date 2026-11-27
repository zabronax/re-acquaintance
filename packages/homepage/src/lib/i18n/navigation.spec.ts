import { describe, expect, it } from 'vitest';
import { localizeHref } from '#lib/paraglide/runtime.js';
import { localizePath } from './navigation';

describe('localizePath', () => {
	it('prefixes canonical paths for nb-NO', () => {
		expect(localizeHref('/products', { locale: 'nb-NO' })).toMatch(/^\/nb-NO\/products/);
	});

	it('keeps en-GB paths unprefixed', () => {
		expect(localizeHref('/products', { locale: 'en-GB' })).toBe('/products');
	});

	it('resolves through Kit path resolution', () => {
		expect(localizePath('/registration', 'nb-NO')).toContain('/nb-NO/registration');
	});
});
