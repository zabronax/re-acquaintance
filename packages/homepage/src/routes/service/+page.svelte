<script lang="ts">
	import {
		ContentLayout,
		CONTENT_LAYOUT_HEADING_ID
	} from '#lib/components/content-layout/index.js';
	import { organizationContent } from '#lib/content/index.js';
	import { localizedResolve } from '#lib/i18n/navigation.js';
	import * as m from '#lib/paraglide/messages.js';

	const section = $derived(organizationContent().home.servicesSection);
</script>

<ContentLayout.Root section="service">
	<ContentLayout.Header>
		<p class="section-label">{section.label}</p>
		<h1 id={CONTENT_LAYOUT_HEADING_ID} class="text-3xl font-bold tracking-tight md:text-4xl">
			{section.title}
		</h1>
	</ContentLayout.Header>
	<ContentLayout.Content>
		<p class="leading-relaxed text-gray-600">{section.lede}</p>
		<a href={localizedResolve('/')} class="font-semibold text-blue-600 hover:text-blue-800">
			{m.back_to_home()}
		</a>
	</ContentLayout.Content>
</ContentLayout.Root>
