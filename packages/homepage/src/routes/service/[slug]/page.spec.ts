import { describe, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page as vitestPage } from 'vitest/browser';
import { servicesContent } from '#lib/content/index.js';
import { expectContentPageInvariants } from '#lib/test/content-page-invariants.js';
import { setRoutePageUrl } from '#lib/test/set-route-page-url.js';
import { services } from '../../configurations.js';
import ServicePage from './+page.svelte';

describe.each(services)('Service $copyId page', (service) => {
	it('satisfies content page invariants', async () => {
		const slug = service.href.replace('/service/', '');
		setRoutePageUrl(`/service/${slug}`);
		const item = servicesContent().items[service.copyId];

		await render(ServicePage, { data: { copyId: service.copyId } });

		await expectContentPageInvariants(vitestPage, {
			section: `service-${service.copyId}`,
			heading: item.name
		});
	});
});
