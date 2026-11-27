<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<div class="flex w-full flex-col items-center gap-2" data-part="content-layout-header">
	{@render children()}
</div>
