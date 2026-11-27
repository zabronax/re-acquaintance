<script lang="ts">
	import { localizedResolve } from '#lib/i18n/navigation.js';
	import { organizationContent, productsContent, servicesContent } from '#lib/content/index.js';
	import * as m from '#lib/paraglide/messages.js';
	import { sections, products, services } from './configurations';

	const org = $derived(organizationContent());
	const productItems = $derived(productsContent().items);
	const serviceItems = $derived(servicesContent().items);
	const home = $derived(org.home);

	/** Matches `/static/images/*.webp` source files (see `file` / `sips` on disk). */
	const marketingPhoto = { width: 2560, height: 1440 } as const;
</script>

<svelte:head>
	<link rel="preload" as="image" href="/images/hero.webp" fetchpriority="high" />
</svelte:head>

<div class="flex flex-col">
	<!-- Hero -->
	<section
		class="hero-section flex flex-col items-center justify-center gap-8 px-6 py-24 text-center md:px-12"
		data-section={sections.hero}
	>
		<div class="max-w-3xl space-y-6">
			<span class="text-sm font-semibold tracking-widest text-blue-600 uppercase">
				{home.hero.eyebrow}
			</span>

			<h1 class="text-4xl font-bold tracking-tight md:text-6xl">
				{home.hero.title}
			</h1>

			<p class="mx-auto max-w-2xl text-lg leading-relaxed text-gray-600">
				{home.hero.lede}
			</p>

			<div class="mx-auto grid w-fit grid-cols-2 grid-rows-2 gap-4">
				<a
					href={localizedResolve('/product')}
					class="rounded-lg border border-gray-300 px-6 py-3 font-semibold transition hover:bg-gray-100"
				>
					{m.hero_cta_products()}
				</a>

				<a
					href={localizedResolve('/service')}
					class="rounded-lg border border-gray-300 px-6 py-3 font-semibold transition hover:bg-gray-100"
				>
					{m.hero_cta_services()}
				</a>

				<a
					href={localizedResolve('/registration')}
					class="col-span-2 rounded-lg bg-blue-600 px-6 py-3 font-extrabold text-white transition hover:bg-blue-700"
				>
					{m.hero_cta_register()}
				</a>
			</div>
		</div>

		<div class="hero-image w-full max-w-5xl overflow-hidden rounded-2xl bg-gray-100">
			<img
				src="/images/hero.webp"
				alt={home.hero.imageAlt}
				class="h-full w-full object-cover"
				width={marketingPhoto.width}
				height={marketingPhoto.height}
				fetchpriority="high"
				decoding="async"
			/>
		</div>
	</section>

	<!-- Introduction -->
	<section class="mx-auto w-full max-w-7xl px-6 py-24 md:px-12" data-section={sections.aboutUs}>
		<div class="intro-grid items-center gap-12">
			<div class="space-y-6">
				<span class="section-label">{home.about.label}</span>

				<h2 class="text-3xl font-bold md:text-4xl">{home.about.title}</h2>

				{#each home.about.paragraphs as paragraph (paragraph)}
					<p class="leading-relaxed text-gray-600">
						{paragraph}
					</p>
				{/each}
			</div>

			<div class="overflow-hidden rounded-xl bg-gray-100">
				<img
					src="/images/about.webp"
					alt={home.about.imageAlt}
					class="h-full w-full object-cover"
					width={marketingPhoto.width}
					height={marketingPhoto.height}
					loading="lazy"
					decoding="async"
				/>
			</div>
		</div>
	</section>

	<!-- Products -->
	<section class="bg-gray-50 px-6 py-24 md:px-12" data-section={sections.products}>
		<div class="mx-auto max-w-7xl space-y-12">
			<div class="space-y-4 text-center">
				<span class="section-label">{home.productsSection.label}</span>

				<h2 class="text-3xl font-bold md:text-4xl">{home.productsSection.title}</h2>

				<p class="mx-auto max-w-2xl text-gray-600">
					{home.productsSection.lede}
				</p>
			</div>

			<div class="product-grid gap-8">
				{#each products as product (product.identity)}
					{@const copy = productItems[product.copyId]}
					<article
						class="product-card overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
					>
						<img
							src={product.image}
							alt={copy.name}
							class="aspect-4/3 w-full object-cover"
							width={marketingPhoto.width}
							height={marketingPhoto.height}
							loading="lazy"
							decoding="async"
						/>

						<div class="space-y-4 p-6">
							<h3 class="text-xl font-semibold">
								{copy.name}
							</h3>

							<p class="text-sm leading-relaxed text-gray-600">
								{copy.description}
							</p>

							<a
								href={localizedResolve(product.href)}
								class="inline-flex items-center font-semibold text-blue-600 hover:text-blue-800"
							>
								{m.product_learn_more()}
							</a>
						</div>
					</article>
				{/each}
			</div>

			<div class="text-center">
				<a
					href={localizedResolve('/product')}
					class="font-semibold text-blue-600 hover:text-blue-800"
				>
					{m.products_view_all()}
				</a>
			</div>
		</div>
	</section>

	<!-- Services -->
	<section class="mx-auto w-full max-w-7xl px-6 py-24 md:px-12" data-section={sections.services}>
		<div class="space-y-12">
			<div class="max-w-2xl space-y-4">
				<span class="section-label">{home.servicesSection.label}</span>

				<h2 class="text-3xl font-bold md:text-4xl">{home.servicesSection.title}</h2>

				<p class="text-gray-600">
					{home.servicesSection.lede}
				</p>
			</div>

			<div class="service-grid gap-8">
				{#each services as service (service.identity)}
					{@const copy = serviceItems[service.copyId]}
					<article
						class="rounded-xl border border-gray-200 p-8 transition hover:border-blue-300 hover:shadow-md"
					>
						<span class="text-3xl" aria-hidden="true">
							{service.icon}
						</span>

						<h3 class="mt-6 text-xl font-semibold">
							{copy.name}
						</h3>

						<p class="mt-3 leading-relaxed text-gray-600">
							{copy.description}
						</p>

						<a
							href={localizedResolve(service.href)}
							class="mt-6 inline-flex items-center font-semibold text-blue-600 hover:text-blue-800"
						>
							{m.product_learn_more()}
						</a>
					</article>
				{/each}
			</div>

			<a
				href={localizedResolve('/service')}
				class="inline-flex font-semibold text-blue-600 hover:text-blue-800"
			>
				{m.services_explore_all()}
			</a>
		</div>
	</section>

	<!-- Why choose us -->
	<section class="bg-gray-50 px-6 py-24 md:px-12" data-section={sections.testimonials}>
		<div class="mx-auto max-w-7xl space-y-12">
			<div class="text-center">
				<span class="section-label">{home.benefits.label}</span>

				<h2 class="mt-4 text-3xl font-bold md:text-4xl">
					{home.benefits.title}
				</h2>
			</div>

			<div class="benefits-grid gap-8">
				{#each home.benefits.items as benefit (benefit.title)}
					<div class="space-y-3">
						<h3 class="text-lg font-semibold">{benefit.title}</h3>
						<p class="text-gray-600">{benefit.body}</p>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Call to action -->
	<section class="cta-section bg-blue-700 px-6 py-24 text-center text-white md:px-12">
		<div class="mx-auto max-w-3xl space-y-6">
			<h2 class="text-3xl font-bold md:text-5xl">{home.cta.title}</h2>

			<p class="text-lg text-blue-100">
				{home.cta.body}
			</p>

			<a
				href={localizedResolve('/about')}
				class="inline-flex rounded-lg bg-white px-8 py-3 font-semibold text-blue-700 transition hover:bg-blue-50"
			>
				{m.cta_button()}
			</a>
		</div>
	</section>
</div>
