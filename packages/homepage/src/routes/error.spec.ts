import { page } from '$app/state';
import { beforeAll, describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page as vitestPage } from 'vitest/browser';
import * as m from '#lib/paraglide/messages.js';
import ErrorPage from './+error.svelte';

beforeAll(() => {
	const url = new URL('http://localhost');
	url.pathname = '/missing';
	page.url = url;
	page.data = {};
});

describe('Error page', () => {
	it('shows a not-found heading for status 404', async () => {
		await render(ErrorPage, { error: { status: 404, message: 'Not Found' } });

		await expect
			.element(vitestPage.getByRole('heading', { name: m.error_page_not_found() }))
			.toBeInTheDocument();
	});

	it('offers a link back to the homepage', async () => {
		await render(ErrorPage, { error: { status: 404, message: 'Not Found' } });

		await expect
			.element(vitestPage.getByRole('link', { name: m.back_to_home() }))
			.toBeInTheDocument();
	});
});
