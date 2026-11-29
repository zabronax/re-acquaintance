<script lang="ts">
	import { localizedResolve } from '#lib/i18n/navigation.js';
	import { registrationCopy } from './copy.js';
	import * as m from '#lib/paraglide/messages.js';
	import type { RegistrationKind } from './kinds';

	let { kind }: { kind: RegistrationKind } = $props();

	const copy = $derived(registrationCopy(kind));
</script>

<section
	class="mx-auto flex w-full max-w-2xl flex-col items-center gap-6 px-6 py-24 text-center md:px-12"
	data-section="registration"
	data-registration-kind={kind}
	aria-labelledby="registration-heading"
>
	<p class="section-label">{copy.sectionLabel}</p>

	<h1 id="registration-heading" class="text-3xl font-bold tracking-tight md:text-4xl">
		{copy.title}
	</h1>

	<p class="leading-relaxed text-gray-600">
		{copy.description}
	</p>

	<a href={localizedResolve('/')} class="font-semibold text-blue-600 hover:text-blue-800">
		{m.back_to_home()}
	</a>
</section>
