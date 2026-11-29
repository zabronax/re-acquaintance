const fs = require('node:fs');
const path = require('node:path');

// Mirror of `src/lib/routes/expand-visitable-route-ids.ts` (LHCI runs in plain Node).
/** @param {string[]} routeIds @param {Record<string, string[]>} slugExpansions */
function expandVisitableRouteIds(routeIds, slugExpansions) {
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

const PREVIEW_PORT = 4173;
const PREVIEW_HOST = '127.0.0.1';
const PREVIEW_ORIGIN = `http://${PREVIEW_HOST}:${PREVIEW_PORT}`;

function loadPagePaths() {
	const metaPath = path.join(__dirname, '.svelte-kit/types/route_meta_data.json');
	if (!fs.existsSync(metaPath)) {
		throw new Error(
			'Missing .svelte-kit/types/route_meta_data.json — run `pnpm exec svelte-kit sync` first.'
		);
	}

	const routeMeta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
	const slugExpansions = {
		'/product/[slug]': ['/product/one', '/product/two', '/product/three'],
		'/service/[slug]': [
			'/service/consultation-and-planning',
			'/service/implementation-and-setup',
			'/service/ongoing-support'
		]
	};

	return expandVisitableRouteIds(Object.keys(routeMeta).sort(), slugExpansions);
}

/**
 * Lighthouse navigation mode requires an OK document response (typically HTTP 200).
 * SvelteKit `+error` pages (e.g. 404) abort with `ERRORED_DOCUMENT_REQUEST` — cover those
 * with Playwright perf / WCAG instead of Lighthouse.
 */
function targetUrls() {
	return loadPagePaths().map((pathname) => {
		const suffix = pathname === '/' ? '/' : pathname;
		return `${PREVIEW_ORIGIN}${suffix}`;
	});
}

const skipServerStart = process.env.LHCI_SKIP_SERVER_START === '1';

/** @type {import('@lhci/utils').Config} */
module.exports = {
	ci: {
		collect: {
			...(skipServerStart
				? {}
				: {
						startServerCommand: 'pnpm run build && pnpm run preview',
						startServerReadyPattern: String(PREVIEW_PORT),
						startServerReadyTimeout: 120_000
					}),
			url: targetUrls(),
			numberOfRuns: 1,
			settings: {
				onlyCategories: ['performance'],
				formFactor: 'desktop',
				screenEmulation: {
					mobile: false,
					width: 1350,
					height: 940,
					deviceScaleFactor: 1,
					disabled: false
				}
			}
		},
		assert: {
			// LHCI 0.16 errors on an empty assertions map ("No assertions to use").
			// Warn-only floor until real budgets / histograms are added.
			assertions: {
				'categories:performance': ['warn', { minScore: 0 }]
			}
		},
		upload: {
			target: 'filesystem',
			outputDir: './.lighthouseci'
		}
	}
};
