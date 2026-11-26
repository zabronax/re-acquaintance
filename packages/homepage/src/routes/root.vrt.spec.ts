import { page } from '$app/state';
import { expect, describe, beforeAll, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { createRawSnippet } from 'svelte';
import { page as vitestPage } from 'vitest/browser';
import RootLayout from './+layout.svelte';
import LandingPage from './+page.svelte';
import { sections } from './configurations';

beforeAll(() => {
	// Set URL path to base svelte.resolve off of
	const url = new URL('http://localhost');
	url.pathname = '/';
	page.url = url;
	page.data = {};
});

const mockChild = createRawSnippet(() => ({
	render: () => `<span data-testid="child">Click me</span>`
}));

describe('Homepage', () => {
	it('layout renders correctly', async () => {
		await render(RootLayout, { params: {}, children: mockChild, data: {} });

		await expect(vitestPage).toMatchScreenshot();
	});

	it.each(Object.values(sections))('$0 section renders correctly', async (section) => {
		await render(LandingPage);

		await expect(vitestPage.getByLandmark(section)).toMatchScreenshot();
	});
});
