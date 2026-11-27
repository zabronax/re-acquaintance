import { beforeAll, describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page as vitestPage } from 'vitest/browser';
import { setRoutePageUrl } from '#lib/test/set-route-page-url.js';
import ProductIndexPage from './+page.svelte';

beforeAll(() => {
	setRoutePageUrl('/product');
});

describe('Product index page', () => {
	it('renders correctly', async () => {
		await render(ProductIndexPage);

		await expect(vitestPage.getByLandmark('product')).toMatchScreenshot();
	});
});
