import type { ProductCopyId } from '../configurations.js';

const productSlugs = ['one', 'two', 'three'] as const;

export function productCopyIdFromSlug(slug: string): ProductCopyId | undefined {
	if ((productSlugs as readonly string[]).includes(slug)) {
		return slug as ProductCopyId;
	}
}
