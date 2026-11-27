<script lang="ts">
	import {
		ContentLayout,
		CONTENT_LAYOUT_HEADING_ID
	} from '#lib/components/content-layout/index.js';
	import { organizationContent, servicesContent } from '#lib/content/index.js';
	import { localizedResolve } from '#lib/i18n/navigation.js';
	import * as m from '#lib/paraglide/messages.js';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const item = $derived(servicesContent().items[data.copyId]);
	const servicesSection = $derived(organizationContent().home.servicesSection);
	const section = $derived(`service-${data.copyId}`);
</script>

<ContentLayout.Root {section}>
	<ContentLayout.Header>
		<p class="section-label">{servicesSection.label}</p>
		<h1 id={CONTENT_LAYOUT_HEADING_ID} class="text-3xl font-bold tracking-tight md:text-4xl">
			{item.name}
		</h1>
	</ContentLayout.Header>
	<ContentLayout.Content>
		<p class="leading-relaxed text-gray-600">
			{`${item.description} ${m.service_page_notice()}`}
		</p>
		<a href={localizedResolve('/')} class="font-semibold text-blue-600 hover:text-blue-800">
			{m.back_to_home()}
		</a>
	</ContentLayout.Content>
</ContentLayout.Root>
