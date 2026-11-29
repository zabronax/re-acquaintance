import orgEn from '../../../content/en-GB/organization.json';
import orgNb from '../../../content/nb-NO/organization.json';
import productsEn from '../../../content/en-GB/products.json';
import productsNb from '../../../content/nb-NO/products.json';
import servicesEn from '../../../content/en-GB/services.json';
import servicesNb from '../../../content/nb-NO/services.json';
import legaleseEn from '../../../content/en-GB/legalese.json';
import legaleseNb from '../../../content/nb-NO/legalese.json';
import { getLocale, locales, type Locale } from '#lib/paraglide/runtime.js';
import type {
	LegaleseContent,
	OrganizationContent,
	ProductsContent,
	ServicesContent
} from './types.js';

const organizationByLocale = { 'en-GB': orgEn, 'nb-NO': orgNb } satisfies Record<
	Locale,
	OrganizationContent
>;
const productsByLocale = { 'en-GB': productsEn, 'nb-NO': productsNb } satisfies Record<
	Locale,
	ProductsContent
>;
const servicesByLocale = { 'en-GB': servicesEn, 'nb-NO': servicesNb } satisfies Record<
	Locale,
	ServicesContent
>;
const legaleseByLocale = { 'en-GB': legaleseEn, 'nb-NO': legaleseNb } satisfies Record<
	Locale,
	LegaleseContent
>;

export const resolveLocale = (locale?: Locale): Locale =>
	locale && locales.includes(locale) ? locale : getLocale();

export const organizationContent = (locale?: Locale): OrganizationContent =>
	organizationByLocale[resolveLocale(locale)];

export const productsContent = (locale?: Locale): ProductsContent =>
	productsByLocale[resolveLocale(locale)];

export const servicesContent = (locale?: Locale): ServicesContent =>
	servicesByLocale[resolveLocale(locale)];

export const legaleseContent = (locale?: Locale): LegaleseContent =>
	legaleseByLocale[resolveLocale(locale)];
