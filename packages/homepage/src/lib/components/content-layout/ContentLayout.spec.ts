import { page } from '$app/state';
import { beforeAll, describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page as vitestPage } from 'vitest/browser';
import * as m from '#lib/paraglide/messages.js';
import ContentLayoutFixture from './ContentLayout.fixture.svelte';
import { sampleContentLayoutPage } from './fixtures.js';

beforeAll(() => {
	const url = new URL('http://localhost');
	url.pathname = '/about';
	page.url = url;
	page.data = {};
});

describe('ContentLayout', () => {
	it('exposes a section landmark', async () => {
		await render(ContentLayoutFixture);

		await expect
			.element(vitestPage.getByLandmark(sampleContentLayoutPage.section))
			.toBeInTheDocument();
	});

	it('provides header and content regions', async () => {
		await render(ContentLayoutFixture);

		await expect.element(vitestPage.getByPart('content-layout-header')).toBeInTheDocument();
		await expect.element(vitestPage.getByPart('content-layout-content')).toBeInTheDocument();
	});

	it('shows the section label and page heading', async () => {
		await render(ContentLayoutFixture);

		await expect
			.element(vitestPage.getByText(sampleContentLayoutPage.sectionLabel))
			.toBeInTheDocument();
		await expect
			.element(vitestPage.getByRole('heading', { name: sampleContentLayoutPage.title }))
			.toBeInTheDocument();
	});

	it('shows the page description', async () => {
		await render(ContentLayoutFixture);

		await expect
			.element(vitestPage.getByText(sampleContentLayoutPage.description))
			.toBeInTheDocument();
	});

	it('offers a link back to the homepage', async () => {
		await render(ContentLayoutFixture);

		await expect
			.element(vitestPage.getByRole('link', { name: m.back_to_home() }))
			.toBeInTheDocument();
	});
});
