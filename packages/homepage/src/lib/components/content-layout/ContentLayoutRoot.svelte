<script lang="ts">
	import type { Snippet } from 'svelte';
	import { CONTENT_LAYOUT_HEADING_ID } from './constants.js';

	let {
		section,
		children
	}: {
		section: string;
		children: Snippet;
	} = $props();
</script>

<section
	class="mx-auto flex w-full max-w-2xl flex-col items-center gap-6 px-6 py-24 text-center md:px-12"
	data-section={section}
	aria-labelledby={CONTENT_LAYOUT_HEADING_ID}
>
	{@render children()}
</section>
