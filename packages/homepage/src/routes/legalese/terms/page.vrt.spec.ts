import { beforeAll, describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page as vitestPage } from 'vitest/browser';
import { setRoutePageUrl } from '#lib/test/set-route-page-url.js';
import TermsPage from './+page.svelte';

beforeAll(() => {
	setRoutePageUrl('/legalese/terms');
});

describe('Legalese terms page', () => {
	it('renders correctly', async () => {
		await render(TermsPage);

		await expect(vitestPage.getByLandmark('legalese-terms')).toMatchScreenshot();
	});
});
