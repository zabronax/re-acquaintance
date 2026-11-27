import routeMeta from '../../../.svelte-kit/types/route_meta_data.json' with { type: 'json' };
import { products, services } from '../../routes/configurations.js';
import { expandVisitableRouteIds } from './expand-visitable-route-ids.js';

const slugExpansions = {
	'/product/[slug]': products.map((product) => product.href),
	'/service/[slug]': services.map((service) => service.href)
};

/**
 * Concrete URL paths suitable for navigation audits (WCAG, Lighthouse).
 * Expands dynamic route ids from `route_meta_data.json` using catalogue config.
 */
export const visitablePagePaths = expandVisitableRouteIds(
	Object.keys(routeMeta).sort(),
	slugExpansions
);
