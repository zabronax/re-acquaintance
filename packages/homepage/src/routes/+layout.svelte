<script lang="ts">
	import { page } from '$app/state';
	import * as m from '#lib/paraglide/messages.js';
	import { localizePath, localizedResolve } from '#lib/i18n/navigation.js';
	import { deLocalizeHref, getLocale, locales, type Locale } from '#lib/paraglide/runtime.js';

	const languageLabel = (locale: Locale) => {
		switch (locale) {
			case 'en-GB':
				return m.language_en_gb();
			case 'nb-NO':
				return m.language_nb_no();
		}
	};

	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import logo from '#lib/assets/logo.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Re-Acquaintance</title>
	<meta name="description" content="Discover our products, services and solutions." />
</svelte:head>

<div class="page-layout min-h-screen bg-white text-gray-900">
	<!-- Header -->
	<header class="site-header flex items-center justify-between px-6 md:px-12">
		<a href={localizedResolve('/')} class="flex items-center gap-3">
			<img src={logo} alt="Organization logo" class="h-10 w-auto" />
		</a>

		<nav aria-label="Main navigation">
			<ul class="flex items-center gap-4 md:gap-8">
				<li>
					<a href={localizedResolve('/products')} class="nav-link"> Products </a>
				</li>
				<li>
					<a href={localizedResolve('/services')} class="nav-link"> Services </a>
				</li>
				<li>
					<a href={localizedResolve('/about')} class="nav-link"> About </a>
				</li>
				<li>
					<a href={localizedResolve('/contact')} class="nav-link"> Contact </a>
				</li>
			</ul>
		</nav>

		<nav aria-label={m.language_switcher_label()} class="language-switcher">
			<ul class="flex items-center gap-2 text-sm">
				{#each locales as locale (locale)}
					<li>
						<a
							href={localizePath(deLocalizeHref(page.url.pathname) as `/${string}`, locale)}
							class="nav-link"
							aria-current={getLocale() === locale ? 'page' : undefined}
						>
							{languageLabel(locale)}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	</header>

	<!-- Main content -->
	<main>
		{@render children()}
	</main>

	<!-- Footer -->
	<footer class="site-footer bg-gray-950 px-6 py-16 text-gray-300 md:px-12">
		<div class="footer-grid mx-auto max-w-7xl gap-12">
			<section class="space-y-4">
				<h2 class="text-xl font-bold text-white">Organization</h2>

				<p class="max-w-sm text-sm leading-relaxed">
					Making better solutions accessible to everyone. Quality products and dependable services.
				</p>

				<p class="text-sm">hello@example.com</p>
			</section>

			<section class="space-y-4">
				<h2 class="font-semibold text-white">Explore</h2>

				<ul class="space-y-3 text-sm">
					<li><a href={localizedResolve('/products')} class="footer-link">Products</a></li>
					<li><a href={localizedResolve('/services')} class="footer-link">Services</a></li>
					<li><a href={localizedResolve('/about')} class="footer-link">About us</a></li>
					<li><a href={localizedResolve('/news')} class="footer-link">Latest news</a></li>
				</ul>
			</section>

			<section class="space-y-4">
				<h2 class="font-semibold text-white">Support</h2>

				<ul class="space-y-3 text-sm">
					<li><a href={localizedResolve('/contact')} class="footer-link">Contact</a></li>
					<li><a href={localizedResolve('/faq')} class="footer-link">FAQ</a></li>
					<li><a href={localizedResolve('/support')} class="footer-link">Customer support</a></li>
					<li><a href={localizedResolve('/documentation')} class="footer-link">Documentation</a></li>
				</ul>
			</section>
		</div>

		<div
			class="mx-auto mt-16 flex max-w-7xl flex-col justify-between gap-4 border-t border-gray-800 pt-8 text-sm md:flex-row"
		>
			<p>© 2026 Organization. All rights reserved.</p>

			<div class="flex gap-6">
				<a href={localizedResolve('/privacy')} class="footer-link">Privacy</a>
				<a href={localizedResolve('/terms')} class="footer-link">Terms</a>
			</div>
		</div>
	</footer>
</div>
