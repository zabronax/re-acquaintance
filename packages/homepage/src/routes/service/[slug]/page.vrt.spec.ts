import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page as vitestPage } from 'vitest/browser';
import { setRoutePageUrl } from '#lib/test/set-route-page-url.js';
import { services } from '../../configurations.js';
import ServicePage from './+page.svelte';

describe.each(services)('Service $copyId page', (service) => {
	it('renders correctly', async () => {
		const slug = service.href.replace('/service/', '');
		setRoutePageUrl(`/service/${slug}`);

		await render(ServicePage, { data: { copyId: service.copyId } });

		await expect(vitestPage.getByLandmark(`service-${service.copyId}`)).toMatchScreenshot();
	});
});
