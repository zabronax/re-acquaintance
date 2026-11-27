/** @typedef {Record<string, string[]>} SlugExpansions */

/**
 * Expands dynamic route ids to concrete paths (Node / LHCI; keep in sync with `visitable-page-paths.ts`).
 * @param {string[]} routeIds
 * @param {SlugExpansions} slugExpansions
 */
export function expandVisitableRouteIds(routeIds, slugExpansions) {
	return routeIds.flatMap((routeId) => {
		const expanded = slugExpansions[routeId];
		if (expanded) {
			return expanded;
		}
		if (routeId.includes('[')) {
			return [];
		}
		return [routeId];
	});
}
