import { beforeAll, describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page as vitestPage } from 'vitest/browser';
import { setRoutePageUrl } from '#lib/test/set-route-page-url.js';
import ServiceIndexPage from './+page.svelte';

beforeAll(() => {
	setRoutePageUrl('/service');
});

describe('Service index page', () => {
	it('renders correctly', async () => {
		await render(ServiceIndexPage);

		await expect(vitestPage.getByLandmark('service')).toMatchScreenshot();
	});
});
