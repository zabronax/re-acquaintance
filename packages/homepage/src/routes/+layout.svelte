<script lang="ts">
	import { page } from '$app/state';
	import * as m from '#lib/paraglide/messages.js';
	import { organizationContent } from '#lib/content/index.js';
	import { localizePath, localizedResolve } from '#lib/i18n/navigation.js';
	import { deLocalizeHref, getLocale, locales, type Locale } from '#lib/paraglide/runtime.js';

	const org = $derived(organizationContent());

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
	import { externalLinks } from './external-links.js';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>{org.siteTitle}</title>
	<meta name="description" content={org.metaDescription} />
</svelte:head>

<div class="page-layout min-h-screen bg-white text-gray-900">
	<!-- Header -->
	<header class="site-header flex items-center justify-between px-6 md:px-12">
		<a href={localizedResolve('/')} class="flex items-center gap-3">
			<img src={logo} alt={org.logoAlt} class="h-10 w-auto" />
		</a>

		<nav aria-label={m.nav_main_aria_label()}>
			<ul class="flex items-center gap-4 md:gap-8">
				<li>
					<a href={localizedResolve('/product')} class="nav-link">{m.nav_products()}</a>
				</li>
				<li>
					<a href={localizedResolve('/service')} class="nav-link">{m.nav_services()}</a>
				</li>
				<li>
					<a href={localizedResolve('/about')} class="nav-link">{m.nav_about()}</a>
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
							data-sveltekit-reload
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
				<h2 class="text-xl font-bold text-white">{org.footer.heading}</h2>

				<p class="max-w-sm text-sm leading-relaxed">
					{org.footer.blurb}
				</p>

				<p class="text-sm">{org.contactEmail}</p>
			</section>

			<section class="space-y-4">
				<h2 class="font-semibold text-white">{m.footer_explore_heading()}</h2>

				<ul class="space-y-3 text-sm">
					<li>
						<a href={localizedResolve('/product')} class="footer-link">{m.footer_products()}</a>
					</li>
					<li>
						<a href={localizedResolve('/service')} class="footer-link">{m.footer_services()}</a>
					</li>
					<li>
						<a href={localizedResolve('/about')} class="footer-link">{m.footer_about_us()}</a>
					</li>
					<li><a href={localizedResolve('/feed')} class="footer-link">{m.footer_feed()}</a></li>
				</ul>
			</section>

			<section class="space-y-4">
				<h2 class="font-semibold text-white">{m.footer_support_heading()}</h2>

				<ul class="space-y-3 text-sm">
					<li>
						<a
							href={externalLinks.customerSupport}
							class="footer-link"
							rel="external noopener noreferrer"
							target="_blank"
						>
							{m.footer_customer_support()}
						</a>
					</li>
					<li>
						<a
							href={externalLinks.documentation}
							class="footer-link"
							rel="external noopener noreferrer"
							target="_blank"
						>
							{m.footer_documentation()}
						</a>
					</li>
				</ul>
			</section>
		</div>

		<div
			class="mx-auto mt-16 flex max-w-7xl flex-col justify-between gap-4 border-t border-gray-800 pt-8 text-sm md:flex-row"
		>
			<p>{org.footer.copyright}</p>

			<div class="flex gap-6">
				<a href={localizedResolve('/legalese/privacy')} class="footer-link">{m.footer_privacy()}</a>
				<a href={localizedResolve('/legalese/terms')} class="footer-link">{m.footer_terms()}</a>
			</div>
		</div>
	</footer>
</div>
