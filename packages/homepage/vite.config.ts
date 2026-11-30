import { svelteDevtools } from '@sveltejs/vite-devtools-svelte';
import { paraglideVitePlugin } from '@inlang/paraglide-js';
import { link_check } from '@mdsvex/plugin-link-check';
import { page_data } from '@mdsvex/plugin-page-data';
import { numbering } from '@mdsvex/plugin-numbering';
import { citations } from '@mdsvex/plugin-citations';
import { references } from '@mdsvex/plugin-references';
import { external_links } from '@mdsvex/plugin-external-links';
import { toc } from '@mdsvex/plugin-toc';
import { anchors } from '@mdsvex/plugin-anchors';
import { figures } from '@mdsvex/plugin-figures';
import { embeds } from '@mdsvex/plugin-embeds';
import { code_blocks } from '@mdsvex/plugin-code-blocks';
import { emoji } from '@mdsvex/plugin-emoji';
import { tabs } from '@mdsvex/plugin-tabs';
import { steps } from '@mdsvex/plugin-steps';
import { elements } from '@mdsvex/plugin-elements';
import { callouts } from '@mdsvex/plugin-callouts';
import { mdsvex } from 'mdsvex';
import { enhancedImages } from '@sveltejs/enhanced-img';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';
import adapter from '@sveltejs/adapter-cloudflare';
import { sveltekit } from '@sveltejs/kit/vite';

/** Nix rapports set this to a store Chromium. Local runs keep Playwright's browser. */
const chromiumExecutable = process.env.CHROMIUM_EXECUTABLE;
const browserProvider = () =>
	playwright(
		chromiumExecutable
			? {
					launchOptions: {
						executablePath: chromiumExecutable,
						args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage']
					}
				}
			: undefined
	);

export default defineConfig({
	plugins: [
		svelteDevtools(),
		mdsvex({
			heading_ids: true,
			unwrap_images: true,
			plugins: [
				callouts(),
				elements(),
				steps(),
				tabs(),
				emoji(),
				code_blocks(),
				embeds(),
				figures(),
				anchors(),
				toc(),
				external_links(),
				references(),
				citations(),
				numbering(),
				page_data(),
				link_check()
			]
		}),
		enhancedImages(),
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter()
		}),

		paraglideVitePlugin({
			project: './project.inlang',
			outdir: './src/lib/paraglide',
			emitTsDeclarations: true,
			strategy: ['url', 'baseLocale'],
			urlPatterns: [
				{
					pattern: '/dashboard/:path(.*)?',
					localized: [
						['en-GB', '/dashboard/:path(.*)?'],
						['nb-NO', '/dashboard/:path(.*)?']
					]
				},
				{
					pattern: '/',
					localized: [
						['en-GB', '/'],
						['nb-NO', '/nb-NO']
					]
				},
				{
					pattern: '/:path(.*)?',
					localized: [
						['nb-NO', '/nb-NO/:path(.*)?'],
						['en-GB', '/:path(.*)?']
					]
				}
			],
			routeStrategies: [
				{
					match: '/dashboard/:path(.*)?',
					strategy: ['localStorage', 'cookie', 'baseLocale']
				}
			]
		})
	],
	// The Linux sandbox never answers ::1. Vite's default origin is
	// http://localhost, Chrome tries that first, and Vitest's page open has
	// no timeout, so the rapport build waits until the job is cancelled.
	server: chromiumExecutable ? { host: '127.0.0.1' } : undefined,
	test: {
		expect: { requireAssertions: true },
		projects: [
			{
				extends: './vite.config.ts',
				test: {
					name: 'client',
					setupFiles: './vitest-setup.ts',
					browser: {
						enabled: true,
						provider: browserProvider(),
						instances: [{ browser: 'chromium', headless: true }]
					},
					include: ['src/**/*.spec.ts'],
					exclude: ['src/lib/server/**', '**/*.vrt.spec.ts']
				}
			},
			{
				extends: './vite.config.ts',
				test: {
					name: 'server',
					environment: 'node',
					include: ['src/**/*.spec.ts'],
					exclude: ['src/**/*.spec.ts', '**/*.vrt.spec.ts']
				}
			},
			{
				extends: './vite.config.ts',
				test: {
					name: 'visual-regression',
					setupFiles: './vitest-setup.ts',
					browser: {
						enabled: true,
						provider: browserProvider(),
						instances: [
							{ browser: 'chromium', viewport: { width: 1280, height: 720 }, headless: true }
						]
					},
					include: ['**/*.vrt.spec.ts']
				}
			}
		]
	},
	devtools: { apply: 'serve', clientAuth: true }
});
