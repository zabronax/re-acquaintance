import type { PageRouteId } from '$app/types';
import routeMeta from '../../../.svelte-kit/types/route_meta_data.json' with { type: 'json' };

/**
 * Paths for every route that has a `+page`, derived from SvelteKit’s generated
 * `route_meta_data.json` (refresh via `svelte-kit sync` / `vite build`).
 *
 * In app or service-worker code you can use the same list from `$app/manifest`:
 * `routes.filter((route) => route.page).map((route) => route.id)`.
 */
export const pageRoutePaths = Object.keys(routeMeta).sort() as PageRouteId[];
