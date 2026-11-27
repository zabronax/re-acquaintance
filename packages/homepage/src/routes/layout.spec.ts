import { page } from '$app/state';
import { beforeAll, describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import * as m from '#lib/paraglide/messages.js';
import RootLayout from './+layout.svelte';
import { createRawSnippet } from 'svelte';
import { page as vitestPage } from 'vitest/browser';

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

describe('Root Layout', () => {
	it("renders it's children", async () => {
		await render(RootLayout, { params: {}, children: mockChild, data: {} });

		await expect.element(vitestPage.getByTestId('child')).toBeInTheDocument();
	});

	it('contains a navigation region', async () => {
		await render(RootLayout, { params: {}, children: mockChild, data: {} });

		await expect
			.element(vitestPage.getByRole('navigation', { name: m.nav_main_aria_label() }))
			.toBeInTheDocument();
	});

	it('contains a main region', async () => {
		await render(RootLayout, { params: {}, children: mockChild, data: {} });

		await expect.element(vitestPage.getByRole('main')).toBeInTheDocument();
	});

	it('contains a language switcher', async () => {
		await render(RootLayout, { params: {}, children: mockChild, data: {} });

		await expect
			.element(vitestPage.getByRole('navigation', { name: m.language_switcher_label() }))
			.toBeInTheDocument();
	});

	it('contains a contentinfo region', async () => {
		await render(RootLayout, { params: {}, children: mockChild, data: {} });

		await expect.element(vitestPage.getByRole('contentinfo')).toBeInTheDocument();
	});
});
