<script lang="ts">
	import {
		ContentLayout,
		CONTENT_LAYOUT_HEADING_ID
	} from '#lib/components/content-layout/index.js';
	import { legaleseContent } from '#lib/content/index.js';
	import { localizedResolve } from '#lib/i18n/navigation.js';
	import * as m from '#lib/paraglide/messages.js';

	const privacy = $derived(legaleseContent().documents.privacy);
</script>

<ContentLayout.Root section="legalese-privacy">
	<ContentLayout.Header>
		<p class="section-label">{m.privacy_section_label()}</p>
		<h1 id={CONTENT_LAYOUT_HEADING_ID} class="text-3xl font-bold tracking-tight md:text-4xl">
			{privacy.title}
		</h1>
	</ContentLayout.Header>
	<ContentLayout.Content>
		<p class="leading-relaxed text-gray-600">
			{`${privacy.summary} ${m.privacy_page_notice()}`}
		</p>
		<a href={localizedResolve('/')} class="font-semibold text-blue-600 hover:text-blue-800">
			{m.back_to_home()}
		</a>
	</ContentLayout.Content>
</ContentLayout.Root>
