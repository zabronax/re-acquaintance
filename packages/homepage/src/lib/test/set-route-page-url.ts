import { page } from '$app/state';

/** Sets SvelteKit page state for route components that call `localizedResolve`. */
export const setRoutePageUrl = (pathname: string) => {
	const url = new URL('http://localhost');
	url.pathname = pathname;
	page.url = url;
	page.data = {};
};
