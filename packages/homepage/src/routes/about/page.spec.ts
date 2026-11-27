import { beforeAll, describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page as vitestPage } from 'vitest/browser';
import { organizationContent } from '#lib/content/index.js';
import * as m from '#lib/paraglide/messages.js';
import { expectContentPageInvariants } from '#lib/test/content-page-invariants.js';
import { setRoutePageUrl } from '#lib/test/set-route-page-url.js';
import AboutPage from './+page.svelte';

beforeAll(() => {
	setRoutePageUrl('/about');
});

describe('About page', () => {
	it('satisfies content page invariants', async () => {
		const about = organizationContent().home.about;

		await render(AboutPage);

		await expectContentPageInvariants(vitestPage, {
			section: 'about',
			heading: about.title
		});
	});

	it('includes contact information', async () => {
		const org = organizationContent();

		await render(AboutPage);

		await expect
			.element(vitestPage.getByRole('heading', { level: 2, name: m.contact_title() }))
			.toBeInTheDocument();
		await expect.element(vitestPage.getByText(org.contactEmail)).toBeInTheDocument();
	});
});
