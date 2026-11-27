import * as m from '#lib/paraglide/messages.js';
import { expect } from 'vitest';
import type { page as VitestBrowserPage } from 'vitest/browser';

export type ContentPageInvariantOptions = {
	section: string;
	heading: string;
};

export const expectContentPageInvariants = async (
	vitestPage: typeof VitestBrowserPage,
	{ section, heading }: ContentPageInvariantOptions
) => {
	await expect.element(vitestPage.getByLandmark(section)).toBeInTheDocument();
	await expect.element(vitestPage.getByPart('content-layout-header')).toBeInTheDocument();
	await expect.element(vitestPage.getByPart('content-layout-content')).toBeInTheDocument();
	await expect
		.element(vitestPage.getByRole('heading', { level: 1, name: heading }))
		.toBeInTheDocument();
	await expect
		.element(vitestPage.getByRole('link', { name: m.back_to_home() }))
		.toBeInTheDocument();
};
