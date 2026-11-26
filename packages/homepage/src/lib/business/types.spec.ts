import { describe, it, expect } from 'vitest';
import { uuid7Regex } from './types';

describe('uuid7Regex', () => {
	/**
	 * UUID v7 data structure and reference
	 * RFC 9562: https://www.rfc-editor.org/info/rfc9562/#section-5.7
	 *
	 *        timestamp     variant
	 *        ⌄⌄⌄⌄⌄⌄        ⌄⌄⌄⌄⌄⌄
	 * hex[8]-hex[4]-hex[4]-hex[4]-hex[12]
	 * ^^^^^^        ^^^^^^        ^^^^^^^
	 * timestamp     version       random
	 *
	 * TTTTTTTT-TTTT-7AAA-VBBB-BBBBBBBBBBBB
	 * T = 48-bit timestamp
	 * 7 = 4-bit version (7)
	 * A = 12-bit random or monotonic counter
	 * V = 2-bit variant + 2-bit random
	 * B = 62-bit random
	 */

	it('matches valid UUID v7 strings', () => {
		const validIdentities = [
			// Min-max examples
			'00000000-0000-7000-b000-000000000000',
			'ffffffff-ffff-7fff-bfff-ffffffffffff',
			// Variant nibbles (8,9,a,b)
			'00000000-0000-7000-8000-000000000000',
			'00000000-0000-7000-9000-000000000000',
			'00000000-0000-7000-a000-000000000000',
			'00000000-0000-7000-b000-000000000000',
			// Lower and Uppercase
			'aaaaaaaa-aaaa-7aaa-baaa-aaaaaaaaaaaa',
			'AAAAAAAA-AAAA-7AAA-BAAA-AAAAAAAAAAAA',
			// Random examples
			'01a218c8-0e20-78d3-b65b-a6336659a60a',
			'01a218ca-4e0c-76c1-b538-e82af7821d45',
			'01a218dd-91a5-7141-bcbe-30ad0cb9cdeb'
		];

		for (const validCase of validIdentities) {
			expect(
				uuid7Regex.test(validCase),
				`uuid7Regex should match for ${JSON.stringify(validCase)}`
			).toBe(true);
		}
	});

	it('does not match invalid UUID v7 strings', () => {
		const invalidIdentities = [
			// Empty values
			'',
			// Incorrect number of bits
			'7777777-333-733-b33-11111111111',
			'7777777-4444-7444-b444-121212121212',
			'88888888-333-7444-b444-121212121212',
			'88888888-4444-733-b444-121212121212',
			'88888888-4444-7444-b33-121212121212',
			'88888888-4444-7444-b444-11111111111',
			'888888889-44445-74445-b4445-111111111113',
			// Incorrect grouping hyphens
			'8888888844447444b444121212121212',
			'888888884444-7444-b444-121212121212',
			'88888888-44447444-b444-121212121212',
			'88888888-4444-7444b444-121212121212',
			'88888888-4444-7444-b444121212121212',
			// Non hex values
			'gggggggg-hhhh-7iii-bjjj-kkkkkkkkkkkk',
			// wrong versions (v1, v2, v3, v4, v5, v6 v8)
			'88888888-4444-4444-b444-121212121212',
			'88888888-4444-8444-b444-121212121212',
			// wrong variant (1-7,c, e, f)
			'88888888-4444-7444-1444-121212121212',
			'88888888-4444-7444-2444-121212121212',
			'88888888-4444-7444-3444-121212121212',
			'88888888-4444-7444-4444-121212121212',
			'88888888-4444-7444-5444-121212121212',
			'88888888-4444-7444-6444-121212121212',
			'88888888-4444-7444-7444-121212121212',
			'88888888-4444-7444-c444-121212121212',
			'88888888-4444-7444-e444-121212121212',
			'88888888-4444-7444-f444-121212121212'
		];

		for (const invalidCase of invalidIdentities) {
			expect(
				uuid7Regex.test(invalidCase),
				`uuid7Regex should not match for ${JSON.stringify(invalidCase)}`
			).toBe(false);
		}
	});

	it('interprets Nil UUID as not matching', () => {
		const nilUuid = '00000000-0000-0000-0000-000000000000';
		expect(uuid7Regex.test(nilUuid)).toBe(false);
	});

	it('interprets Max UUID as not matching', () => {
		const maxUuid = 'ffffffff-ffff-ffff-ffff-ffffffffffff';
		expect(uuid7Regex.test(maxUuid)).toBe(false);
		expect(uuid7Regex.test(maxUuid.toUpperCase())).toBe(false);
	});
});
