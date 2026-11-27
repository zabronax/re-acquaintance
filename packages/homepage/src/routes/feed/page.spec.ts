import { beforeAll, describe, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page as vitestPage } from 'vitest/browser';
import * as m from '#lib/paraglide/messages.js';
import { expectContentPageInvariants } from '#lib/test/content-page-invariants.js';
import { setRoutePageUrl } from '#lib/test/set-route-page-url.js';
import FeedPage from './+page.svelte';

beforeAll(() => {
	setRoutePageUrl('/feed');
});

describe('Feed page', () => {
	it('satisfies content page invariants', async () => {
		await render(FeedPage);

		await expectContentPageInvariants(vitestPage, {
			section: 'feed',
			heading: m.feed_title()
		});
	});
});
