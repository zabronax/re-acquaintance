import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { productCopyIdFromSlug } from '../slugs.js';

export const load: PageLoad = ({ params }) => {
	const copyId = productCopyIdFromSlug(params.slug);
	if (!copyId) {
		error(404);
	}
	return { copyId };
};
