import { beforeAll, describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page as vitestPage } from 'vitest/browser';
import { setRoutePageUrl } from '#lib/test/set-route-page-url.js';
import PrivacyPage from './+page.svelte';

beforeAll(() => {
	setRoutePageUrl('/legalese/privacy');
});

describe('Legalese privacy page', () => {
	it('renders correctly', async () => {
		await render(PrivacyPage);

		await expect(vitestPage.getByLandmark('legalese-privacy')).toMatchScreenshot();
	});
});
