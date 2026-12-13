<script lang="ts">
	import { ChevronRight, ChevronLeft } from '@lucide/svelte';
	import { page as pageState } from '$app/state';
	import { toFa } from '#lib/utils.js';

	let { current, total }: { current: number; total: number } = $props();

	function href(n: number) {
		const u = new URL(pageState.url.href);
		if (n <= 1) u.searchParams.delete('page');
		else u.searchParams.set('page', String(n));
		return u.pathname + u.search;
	}

	const pages = $derived.by(() => {
		const set = new Set([1, total, current - 1, current, current + 1]);
		const list = [...set].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
		const out: (number | '…')[] = [];
		list.forEach((n, i) => {
			if (i > 0 && n - list[i - 1] > 1) out.push('…');
			out.push(n);
		});
		return out;
	});

	const btn =
		'grid size-9 place-items-center rounded-lg border text-xs font-bold transition-colors';
</script>

{#if total > 1}
	<nav aria-label="صفحه‌بندی" class="mt-8 flex items-center justify-center gap-1.5">
		{#if current > 1}
			<a href={href(current - 1)} class="{btn} border-slate-200 bg-white hover:border-brand-400 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-900" aria-label="صفحه قبل">
				<ChevronRight class="size-4" />
			</a>
		{/if}

		{#each pages as p}
			{#if p === '…'}
				<span class="px-1 text-slate-400">…</span>
			{:else if p === current}
				<span class="{btn} border-brand-500 bg-brand-500 text-white" aria-current="page">{toFa(p)}</span>
			{:else}
				<a href={href(p)} class="{btn} border-slate-200 bg-white hover:border-brand-400 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-900">{toFa(p)}</a>
			{/if}
		{/each}

		{#if current < total}
			<a href={href(current + 1)} class="{btn} border-slate-200 bg-white hover:border-brand-400 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-900" aria-label="صفحه بعد">
				<ChevronLeft class="size-4" />
			</a>
		{/if}
	</nav>
{/if}
