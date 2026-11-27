<script lang="ts">
	import {
		ContentLayout,
		CONTENT_LAYOUT_HEADING_ID
	} from '#lib/components/content-layout/index.js';
	import { organizationContent } from '#lib/content/index.js';
	import { localizedResolve } from '#lib/i18n/navigation.js';
	import * as m from '#lib/paraglide/messages.js';

	const org = $derived(organizationContent());
	const about = $derived(org.home.about);
</script>

<ContentLayout.Root section="about">
	<ContentLayout.Header>
		<p class="section-label">{about.label}</p>
		<h1 id={CONTENT_LAYOUT_HEADING_ID} class="text-3xl font-bold tracking-tight md:text-4xl">
			{about.title}
		</h1>
	</ContentLayout.Header>
	<ContentLayout.Content>
		<p class="leading-relaxed text-gray-600">
			{`${about.paragraphs.join(' ')} ${m.about_page_notice()}`}
		</p>

		<div class="mt-8 w-full space-y-3 border-t border-gray-200 pt-8 text-left">
			<p class="section-label text-center">{m.contact_section_label()}</p>
			<h2 class="text-center text-2xl font-semibold tracking-tight">{m.contact_title()}</h2>
			<p class="leading-relaxed text-gray-600">{m.contact_description()}</p>
			<p class="text-center font-medium text-gray-900">
				<a href="mailto:{org.contactEmail}" class="text-blue-600 hover:text-blue-800">
					{org.contactEmail}
				</a>
			</p>
		</div>

		<a href={localizedResolve('/')} class="font-semibold text-blue-600 hover:text-blue-800">
			{m.back_to_home()}
		</a>
	</ContentLayout.Content>
</ContentLayout.Root>
