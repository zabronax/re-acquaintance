import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { serviceCopyIdFromSlug } from '../slugs.js';

export const load: PageLoad = ({ params }) => {
	const copyId = serviceCopyIdFromSlug(params.slug);
	if (!copyId) {
		error(404);
	}
	return { copyId };
};
