<script lang="ts">
	import { fly } from 'svelte/transition';
	import { CircleCheck, CircleAlert } from '@lucide/svelte';
	import { toast } from '#lib/stores/toast.svelte.js';
</script>

<div class="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex flex-col items-center gap-2 px-4" aria-live="polite">
	{#each toast.items as t (t.id)}
		<div
			transition:fly={{ y: 20, duration: 200 }}
			class="pointer-events-auto flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-white shadow-soft {t.type === 'success' ? 'bg-slate-900 dark:bg-slate-700' : 'bg-spark-600'}"
		>
			{#if t.type === 'success'}
				<CircleCheck class="size-5 text-emerald-400" />
			{:else}
				<CircleAlert class="size-5" />
			{/if}
			{t.message}
		</div>
	{/each}
</div>