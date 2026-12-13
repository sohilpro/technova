<script lang="ts">
	import { ChevronLeft } from '@lucide/svelte';

	let { items }: { items: { label: string; href?: string }[] } = $props();
</script>

<nav aria-label="مسیر صفحه" class="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
	{#each items as item, i}
		{#if item.href}
			<a href={item.href} class="transition-colors hover:text-brand-600 dark:hover:text-brand-400">{item.label}</a>
		{:else}
			<span class="font-semibold text-slate-800 dark:text-slate-200">{item.label}</span>
		{/if}
		{#if i < items.length - 1}
			<ChevronLeft class="size-3.5 text-slate-300 dark:text-slate-600" />
		{/if}
	{/each}
</nav>
