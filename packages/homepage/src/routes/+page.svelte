<script lang="ts">
	import { localizedResolve } from '#lib/i18n/navigation.js';
	import { sections, products, services } from './configurations';

	const benefits: { title: string; rational: string }[] & { length: 4 } = [
		{ title: 'Quality first', rational: 'Solutions designed to stand the test of time.' },
		{ title: 'Customer focused', rational: 'Your needs and expectations guide our approach.' },
		{ title: 'Reliable support', rational: 'We are here whenever you need assistance.' },
		{ title: 'Practical solutions', rational: 'We prioritize things that work in the real world.' }
	];
</script>

<div class="flex flex-col">
	<!-- Hero -->
	<section
		class="hero-section flex flex-col items-center justify-center gap-8 px-6 py-24 text-center md:px-12"
		data-section={sections.hero}
	>
		<div class="max-w-3xl space-y-6">
			<span class="text-sm font-semibold tracking-widest text-blue-600 uppercase">
				Welcome to Organization
			</span>

			<h1 class="text-4xl font-bold tracking-tight md:text-6xl">
				Everything you need to move forward.
			</h1>

			<p class="mx-auto max-w-2xl text-lg leading-relaxed text-gray-600">
				Discover thoughtfully designed products and dependable services, all brought together to
				help you achieve more.
			</p>

			<div class="mx-auto grid w-fit grid-cols-2 grid-rows-2 gap-4">
				<a
					href={localizedResolve('/products')}
					class="rounded-lg border border-gray-300 px-6 py-3 font-semibold transition hover:bg-gray-100"
				>
					Explore products
				</a>

				<a
					href={localizedResolve('/services')}
					class="rounded-lg border border-gray-300 px-6 py-3 font-semibold transition hover:bg-gray-100"
				>
					Discover services
				</a>

				<a
					href={localizedResolve('/registration')}
					class="col-span-2 rounded-lg bg-blue-600 px-6 py-3 font-extrabold text-white transition hover:bg-blue-700"
				>
					Register
				</a>
			</div>
		</div>

		<div class="hero-image w-full max-w-5xl overflow-hidden rounded-2xl bg-gray-100">
			<img
				src="/images/hero.webp"
				alt="Our products and solutions"
				class="h-full w-full object-cover"
			/>
		</div>
	</section>

	<!-- Introduction -->
	<section class="mx-auto w-full max-w-7xl px-6 py-24 md:px-12" data-section={sections.aboutUs}>
		<div class="intro-grid items-center gap-12">
			<div class="space-y-6">
				<span class="section-label">Who we are</span>

				<h2 class="text-3xl font-bold md:text-4xl">Great solutions start with understanding.</h2>

				<p class="leading-relaxed text-gray-600">
					We believe that great solutions start with understanding what people actually need.
				</p>

				<p class="leading-relaxed text-gray-600">
					Our organization brings together a carefully selected range of products and professional
					services designed to make everyday tasks easier and create lasting value.
				</p>
			</div>

			<div class="overflow-hidden rounded-xl bg-gray-100">
				<img
					src="/images/about.webp"
					alt="Our organization at work"
					class="h-full w-full object-cover"
				/>
			</div>
		</div>
	</section>

	<!-- Products -->
	<section class="bg-gray-50 px-6 py-24 md:px-12" data-section={sections.products}>
		<div class="mx-auto max-w-7xl space-y-12">
			<div class="space-y-4 text-center">
				<span class="section-label">Our products</span>

				<h2 class="text-3xl font-bold md:text-4xl">Explore our products.</h2>

				<p class="mx-auto max-w-2xl text-gray-600">
					Find the tools and resources you need to bring your ideas to life.
				</p>
			</div>

			<div class="product-grid gap-8">
				{#each products as product (product.identity)}
					<article
						class="product-card overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
					>
						<img src={product.image} alt={product.name} class="aspect-4/3 w-full object-cover" />

						<div class="space-y-4 p-6">
							<h3 class="text-xl font-semibold">
								{product.name}
							</h3>

							<p class="text-sm leading-relaxed text-gray-600">
								{product.description}
							</p>

							<a
								href={localizedResolve(product.href)}
								class="inline-flex items-center font-semibold text-blue-600 hover:text-blue-800"
							>
								Learn more →
							</a>
						</div>
					</article>
				{/each}
			</div>

			<div class="text-center">
				<a href={localizedResolve('/products')} class="font-semibold text-blue-600 hover:text-blue-800">
					View all products →
				</a>
			</div>
		</div>
	</section>

	<!-- Services -->
	<section class="mx-auto w-full max-w-7xl px-6 py-24 md:px-12" data-section={sections.services}>
		<div class="space-y-12">
			<div class="max-w-2xl space-y-4">
				<span class="section-label">What we offer</span>

				<h2 class="text-3xl font-bold md:text-4xl">Services built around your needs.</h2>

				<p class="text-gray-600">
					Sometimes you need more than a product. You need expertise, support, and someone who
					understands the bigger picture.
				</p>
			</div>

			<div class="service-grid gap-8">
				{#each services as service (service.identity)}
					<article
						class="rounded-xl border border-gray-200 p-8 transition hover:border-blue-300 hover:shadow-md"
					>
						<span class="text-3xl" aria-hidden="true">
							{service.icon}
						</span>

						<h3 class="mt-6 text-xl font-semibold">
							{service.name}
						</h3>

						<p class="mt-3 leading-relaxed text-gray-600">
							{service.description}
						</p>
					</article>
				{/each}
			</div>

			<a
				href={localizedResolve('/services')}
				class="inline-flex font-semibold text-blue-600 hover:text-blue-800"
			>
				Explore our services →
			</a>
		</div>
	</section>

	<!-- Why choose us -->
	<section class="bg-gray-50 px-6 py-24 md:px-12" data-section={sections.testimonials}>
		<div class="mx-auto max-w-7xl space-y-12">
			<div class="text-center">
				<span class="section-label">Why choose us</span>

				<h2 class="mt-4 text-3xl font-bold md:text-4xl">
					A better experience, from start to finish.
				</h2>
			</div>

			<div class="benefits-grid gap-8">
				{#each benefits as benefit (benefit.title)}
					<div class="space-y-3">
						<h3 class="text-lg font-semibold">{benefit.title}</h3>
						<p class="text-gray-600">{benefit.rational}</p>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Call to action -->
	<section class="cta-section bg-blue-700 px-6 py-24 text-center text-white md:px-12">
		<div class="mx-auto max-w-3xl space-y-6">
			<h2 class="text-3xl font-bold md:text-5xl">Let's make something happen.</h2>

			<p class="text-lg text-blue-100">
				Whether you already know what you're looking for or simply want to explore your options,
				we'd love to hear from you.
			</p>

			<a
				href={localizedResolve('/contact')}
				class="inline-flex rounded-lg bg-white px-8 py-3 font-semibold text-blue-700 transition hover:bg-blue-50"
			>
				Get in touch
			</a>
		</div>
	</section>
</div>
