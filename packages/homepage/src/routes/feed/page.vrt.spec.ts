import { beforeAll, describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page as vitestPage } from 'vitest/browser';
import { setRoutePageUrl } from '#lib/test/set-route-page-url.js';
import FeedPage from './+page.svelte';

beforeAll(() => {
	setRoutePageUrl('/feed');
});

describe('Feed page', () => {
	it('renders correctly', async () => {
		await render(FeedPage);

		await expect(vitestPage.getByLandmark('feed')).toMatchScreenshot();
	});
});
