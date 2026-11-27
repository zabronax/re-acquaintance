import { beforeAll, describe, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page as vitestPage } from 'vitest/browser';
import { legaleseContent } from '#lib/content/index.js';
import { expectContentPageInvariants } from '#lib/test/content-page-invariants.js';
import { setRoutePageUrl } from '#lib/test/set-route-page-url.js';
import PrivacyPage from './+page.svelte';

beforeAll(() => {
	setRoutePageUrl('/legalese/privacy');
});

describe('Legalese privacy page', () => {
	it('satisfies content page invariants', async () => {
		const privacy = legaleseContent().documents.privacy;

		await render(PrivacyPage);

		await expectContentPageInvariants(vitestPage, {
			section: 'legalese-privacy',
			heading: privacy.title
		});
	});
});
