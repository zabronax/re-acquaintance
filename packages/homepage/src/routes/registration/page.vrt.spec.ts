import { page } from '$app/state';
import { beforeAll, describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page as vitestPage } from 'vitest/browser';
import RegistrationStub from './RegistrationStub.svelte';
import { registrationKinds } from './kinds';

beforeAll(() => {
	const url = new URL('http://localhost');
	url.pathname = '/registration';
	page.url = url;
	page.data = {};
});

describe.each(registrationKinds)('%s prospect', (kind) => {
	it('registration stub renders correctly', async () => {
		await render(RegistrationStub, { kind });

		await expect(vitestPage.getByLandmark('registration')).toMatchScreenshot();
	});
});
