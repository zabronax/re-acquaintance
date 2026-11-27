import { describe, expect, it } from 'vitest';
import { products, services } from '../../routes/configurations.js';
import { expandVisitableRouteIds } from './expand-visitable-route-ids.js';
import { pageRoutePaths } from './page-routes.js';
import { visitablePagePaths } from './visitable-page-paths.js';

const lighthouseSlugExpansions = {
	'/product/[slug]': ['/product/one', '/product/two', '/product/three'],
	'/service/[slug]': [
		'/service/consultation-and-planning',
		'/service/implementation-and-setup',
		'/service/ongoing-support'
	]
};

describe('visitablePagePaths', () => {
	it('expands dynamic slug routes to concrete catalogue paths', () => {
		for (const href of products.map((product) => product.href)) {
			expect(visitablePagePaths).toContain(href);
		}
		for (const href of services.map((service) => service.href)) {
			expect(visitablePagePaths).toContain(href);
		}
	});

	it('does not include unresolved parametric route ids', () => {
		for (const path of visitablePagePaths) {
			expect(path).not.toMatch(/\[/);
		}
	});

	it('covers every static page route id from route metadata', () => {
		const staticRouteIds = pageRoutePaths.filter((id) => !id.includes('['));
		for (const id of staticRouteIds) {
			expect(visitablePagePaths).toContain(id);
		}
	});

	it('matches Lighthouse slug expansion and catalogue hrefs', () => {
		const fromLighthouse = expandVisitableRouteIds(pageRoutePaths, lighthouseSlugExpansions);
		expect(fromLighthouse).toEqual(visitablePagePaths);
	});
});
