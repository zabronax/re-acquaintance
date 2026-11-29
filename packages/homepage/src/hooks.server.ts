import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';
import { getTextDirection } from '#lib/paraglide/runtime.js';
import { paraglideMiddleware } from '#lib/paraglide/server.js';
import { baseLocaleUrlPrefix } from '#lib/i18n/locales.js';

/**
 * Base locale paths are unprefixed for SEO. `/en-GB/...` is a legacy/alias entry
 * that must canonicalize with a redirect.
 */
export const handle: Handle = ({ event, resolve }) => {
	const { pathname, search } = event.url;

	if (pathname === baseLocaleUrlPrefix || pathname.startsWith(`${baseLocaleUrlPrefix}/`)) {
		const canonicalPath = pathname.slice(baseLocaleUrlPrefix.length) || '/';
		redirect(307, `${canonicalPath}${search}`);
	}

	return paraglideMiddleware(event.request, ({ locale }) =>
		resolve(event, {
			transformPageChunk: ({ html }) =>
				html
					.replace('%paraglide.lang%', locale)
					.replace('%paraglide.dir%', getTextDirection(locale))
		})
	);
};
