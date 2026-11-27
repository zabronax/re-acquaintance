import { beforeAll, describe, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page as vitestPage } from 'vitest/browser';
import { organizationContent } from '#lib/content/index.js';
import { expectContentPageInvariants } from '#lib/test/content-page-invariants.js';
import { setRoutePageUrl } from '#lib/test/set-route-page-url.js';
import ServiceIndexPage from './+page.svelte';

beforeAll(() => {
	setRoutePageUrl('/service');
});

describe('Service index page', () => {
	it('satisfies content page invariants', async () => {
		const section = organizationContent().home.servicesSection;

		await render(ServiceIndexPage);

		await expectContentPageInvariants(vitestPage, {
			section: 'service',
			heading: section.title
		});
	});
});
