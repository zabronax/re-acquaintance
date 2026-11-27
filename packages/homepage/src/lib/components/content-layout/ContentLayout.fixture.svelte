<script lang="ts">
	import { localizedResolve } from '#lib/i18n/navigation.js';
	import * as m from '#lib/paraglide/messages.js';
	import { ContentLayout, CONTENT_LAYOUT_HEADING_ID } from './index.js';
	import { sampleContentLayoutPage } from './fixtures.js';

	let {
		section = sampleContentLayoutPage.section,
		sectionLabel = sampleContentLayoutPage.sectionLabel,
		title = sampleContentLayoutPage.title,
		description = sampleContentLayoutPage.description,
		showBackLink = true
	}: {
		section?: string;
		sectionLabel?: string;
		title?: string;
		description?: string;
		showBackLink?: boolean;
	} = $props();
</script>

<ContentLayout.Root {section}>
	<ContentLayout.Header>
		<p class="section-label">{sectionLabel}</p>
		<h1 id={CONTENT_LAYOUT_HEADING_ID} class="text-3xl font-bold tracking-tight md:text-4xl">
			{title}
		</h1>
	</ContentLayout.Header>
	<ContentLayout.Content>
		<p class="leading-relaxed text-gray-600">{description}</p>
		{#if showBackLink}
			<a href={localizedResolve('/')} class="font-semibold text-blue-600 hover:text-blue-800">
				{m.back_to_home()}
			</a>
		{/if}
	</ContentLayout.Content>
</ContentLayout.Root>
