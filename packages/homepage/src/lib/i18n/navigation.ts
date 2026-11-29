import { resolve } from '$app/paths';
import type { Path, ResolvedPathname } from '$app/types';
import { getLocale, localizeHref, type Locale } from '#lib/paraglide/runtime.js';

/** Canonical app path → Kit path resolved for a given locale. */
export const localizePath = (href: `/${string}`, locale: Locale): ResolvedPathname => {
	return resolve(localizeHref(href, { locale }) as Path);
};

/** Canonical app path → href for the active request locale. */
export const localizedResolve = (href: `/${string}`): ResolvedPathname =>
	localizePath(href, getLocale());
