import { beforeAll, describe, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page as vitestPage } from 'vitest/browser';
import { legaleseContent } from '#lib/content/index.js';
import { expectContentPageInvariants } from '#lib/test/content-page-invariants.js';
import { setRoutePageUrl } from '#lib/test/set-route-page-url.js';
import TermsPage from './+page.svelte';

beforeAll(() => {
	setRoutePageUrl('/legalese/terms');
});

describe('Legalese terms page', () => {
	it('satisfies content page invariants', async () => {
		const terms = legaleseContent().documents.terms;

		await render(TermsPage);

		await expectContentPageInvariants(vitestPage, {
			section: 'legalese-terms',
			heading: terms.title
		});
	});
});
