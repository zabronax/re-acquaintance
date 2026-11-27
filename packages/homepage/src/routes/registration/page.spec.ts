import { page } from '$app/state';
import { beforeAll, describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page as vitestPage } from 'vitest/browser';
import RegistrationStub from './RegistrationStub.svelte';
import { registrationKinds, registrationStubs, type RegistrationKind } from './kinds';

const relationshipSummary: Record<RegistrationKind, RegExp> = {
	'self-serviced': /no existing relationship/i,
	referred: /customer or partner/i,
	sponsored: /managed for you/i
};

beforeAll(() => {
	const url = new URL('http://localhost');
	url.pathname = '/registration';
	page.url = url;
	page.data = {};
});

describe.each(registrationKinds)('%s prospect', (kind) => {
	it('shows the registration stub heading', async () => {
		await render(RegistrationStub, { kind });

		await expect
			.element(vitestPage.getByRole('heading', { name: registrationStubs[kind].title }))
			.toBeInTheDocument();
	});

	it('describes the sign-up relationship', async () => {
		await render(RegistrationStub, { kind });

		await expect.element(vitestPage.getByText(relationshipSummary[kind])).toBeInTheDocument();
	});
});
