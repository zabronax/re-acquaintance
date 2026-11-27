import type { ProductCopyId, ServiceCopyId } from '../../routes/configurations.js';
import type { Locale } from '#lib/paraglide/runtime.js';

export type CatalogItem = { name: string; description: string };

export type ProductsContent = { items: Record<ProductCopyId, CatalogItem> };
export type ServicesContent = { items: Record<ServiceCopyId, CatalogItem> };

export type OrganizationContent = {
	siteTitle: string;
	metaDescription: string;
	logoAlt: string;
	contactEmail: string;
	footer: { heading: string; blurb: string; copyright: string };
	home: {
		hero: { eyebrow: string; title: string; lede: string; imageAlt: string };
		about: { label: string; title: string; paragraphs: string[]; imageAlt: string };
		productsSection: { label: string; title: string; lede: string };
		servicesSection: { label: string; title: string; lede: string };
		benefits: { label: string; title: string; items: { title: string; body: string }[] };
		cta: { title: string; body: string };
	};
};

export type LegaleseContent = {
	documents: {
		privacy: { title: string; summary: string };
		terms: { title: string; summary: string };
	};
};

export type ContentByLocale<T> = Record<Locale, T>;
