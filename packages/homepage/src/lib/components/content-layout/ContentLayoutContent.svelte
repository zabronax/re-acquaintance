<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<div class="flex w-full flex-col items-center gap-6" data-part="content-layout-content">
	{@render children()}
</div>
