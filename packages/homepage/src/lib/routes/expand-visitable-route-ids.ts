export type SlugExpansions = Record<string, readonly string[]>;

/**
 * Expands dynamic route ids to concrete paths (Node / LHCI; keep in sync with `visitable-page-paths.ts`).
 */
export function expandVisitableRouteIds(routeIds: string[], slugExpansions: SlugExpansions) {
	return routeIds.flatMap((routeId: string) => {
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
