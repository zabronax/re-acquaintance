import { page } from '$app/state';
import { beforeAll, describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page as vitestPage } from 'vitest/browser';
import ContentLayoutFixture from './ContentLayout.fixture.svelte';
import { sampleContentLayoutPage } from './fixtures.js';

beforeAll(() => {
	const url = new URL('http://localhost');
	url.pathname = '/about';
	page.url = url;
	page.data = {};
});

describe('ContentLayout', () => {
	it('renders correctly', async () => {
		await render(ContentLayoutFixture);

		await expect(vitestPage.getByLandmark(sampleContentLayoutPage.section)).toMatchScreenshot();
	});
});
