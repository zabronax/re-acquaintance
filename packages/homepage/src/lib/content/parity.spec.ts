import { describe, expect, it } from 'vitest';
import { locales } from '#lib/paraglide/runtime.js';
import {
	legaleseContent,
	organizationContent,
	productsContent,
	servicesContent
} from './load.js';

describe('content locale parity', () => {
	for (const locale of locales) {
		it(`${locale} organization has home sections`, () => {
			const org = organizationContent(locale);
			expect(org.home.hero.title).toBeTruthy();
			expect(org.home.benefits.items).toHaveLength(4);
		});

		it(`${locale} catalog ids align`, () => {
			expect(Object.keys(productsContent(locale).items).sort()).toEqual(['one', 'three', 'two']);
			expect(Object.keys(servicesContent(locale).items).sort()).toEqual([
				'consultation',
				'implementation',
				'support'
			]);
		});

		it(`${locale} legalese has core documents`, () => {
			const legal = legaleseContent(locale);
			expect(legal.documents.privacy.title).toBeTruthy();
			expect(legal.documents.terms.title).toBeTruthy();
		});
	}
});