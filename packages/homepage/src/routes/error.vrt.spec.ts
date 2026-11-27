import { page } from '$app/state';
import { beforeAll, describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page as vitestPage } from 'vitest/browser';
import ErrorPage from './+error.svelte';

beforeAll(() => {
	const url = new URL('http://localhost');
	url.pathname = '/missing';
	page.url = url;
	page.data = {};
});

describe('Error page', () => {
	it('404 state renders correctly', async () => {
		await render(ErrorPage, { error: { status: 404, message: 'Not Found' } });

		await expect(vitestPage.getByLandmark('error')).toMatchScreenshot();
	});
});
