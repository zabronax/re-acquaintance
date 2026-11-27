import { describe, expect, it } from 'vitest';
import { localizeHref } from '#lib/paraglide/runtime.js';
import { localizePath } from './navigation';

describe('localizePath', () => {
	it('prefixes canonical paths for nb-NO', () => {
		expect(localizeHref('/product', { locale: 'nb-NO' })).toMatch(/^\/nb-NO\/product/);
	});

	it('keeps en-GB paths unprefixed', () => {
		expect(localizeHref('/product', { locale: 'en-GB' })).toBe('/product');
	});

	it('resolves through Kit path resolution', () => {
		expect(localizePath('/registration', 'nb-NO')).toContain('/nb-NO/registration');
	});
});
