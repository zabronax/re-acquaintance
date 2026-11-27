<script lang="ts">
	import { localizedResolve } from '#lib/i18n/navigation.js';
	import type { ErrorProps } from './$types';

	let { error }: ErrorProps = $props();

	const heading = $derived(error.status === 404 ? 'Page not found' : 'Something went wrong');
</script>

<section
	class="mx-auto flex w-full max-w-2xl flex-col items-center gap-6 px-6 py-24 text-center md:px-12"
	data-section="error"
	aria-labelledby="error-heading"
>
	<p class="section-label">Error {error.status}</p>

	<h1 id="error-heading" class="text-3xl font-bold tracking-tight md:text-4xl">
		{heading}
	</h1>

	<p class="leading-relaxed text-gray-600">
		{error.message}
	</p>

	<a
		href={localizedResolve('/')}
		class="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
	>
		Back to home
	</a>
</section>
