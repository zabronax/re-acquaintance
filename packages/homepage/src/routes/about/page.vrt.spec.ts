import { beforeAll, describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page as vitestPage } from 'vitest/browser';
import { setRoutePageUrl } from '#lib/test/set-route-page-url.js';
import AboutPage from './+page.svelte';

beforeAll(() => {
	setRoutePageUrl('/about');
});

describe('About page', () => {
	it('renders correctly', async () => {
		await render(AboutPage);

		await expect(vitestPage.getByLandmark('about')).toMatchScreenshot();
	});
});
