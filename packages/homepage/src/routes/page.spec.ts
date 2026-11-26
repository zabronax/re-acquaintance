import { locators, page, type Locator } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import LandingPage from './+page.svelte';
import { sections } from './configurations';

describe('Landing Page', () => {
	it('contains a h1 title', async () => {
		await render(LandingPage);

		await expect.element(page.getByRole('heading', { level: 1 })).toBeInTheDocument();
	});

	it.each(Object.values(sections))('contains section $0', async (section) => {
		await render(LandingPage);

		await expect.element(page.getByLandmark(section)).toBeInTheDocument();
	});
});

describe('Hero section', () => {
	it('is visible', async () => {
		await render(LandingPage);
		const hero = page.getByLandmark(sections.hero);

		await expect.element(hero).toBeVisible();
	});
});

describe('About Us section', () => {
	it('is visible', async () => {
		await render(LandingPage);
		const aboutUs = page.getByLandmark(sections.aboutUs);

		await expect.element(aboutUs).toBeVisible();
	});
});

describe('Products section', () => {
	it('is visible', async () => {
		await render(LandingPage);
		const products = page.getByLandmark(sections.products);

		await expect.element(products).toBeVisible();
	});
});

describe('Services section', () => {
	it('is visible', async () => {
		await render(LandingPage);
		const services = page.getByLandmark(sections.services);

		await expect.element(services).toBeVisible();
	});
});

describe('Testimonials section', () => {
	it('is visible', async () => {
		await render(LandingPage);
		const testimonials = page.getByLandmark(sections.testimonials);

		await expect.element(testimonials).toBeVisible();
	});
});
