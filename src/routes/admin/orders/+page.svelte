<script lang="ts">
	import { Search } from '@lucide/svelte';
	import { page } from '$app/state';
	import type { PageProps } from './$types';
	import Pagination from '#lib/components/ui/Pagination.svelte';
	import { ORDER_STATUSES, ORDER_STATUS_LABELS, ORDER_STATUS_STYLES } from '#lib/orders.js';
	import { formatDate, formatPrice, toFa } from '#lib/utils.js';

	let { data }: PageProps = $props();

	const totalPages = $derived(Math.max(1, Math.ceil(data.total / data.pageSize)));
	const allCount = $derived(Object.values(data.counts).reduce((a, b) => a + b, 0));

	function tabHref(status: string | null) {
		const u = new URL(page.url.href);
		u.searchParams.delete('page');
		if (status) u.searchParams.set('status', status);
		else u.searchParams.delete('status');
		return u.pathname + u.search;
	}

	const tabs = $derived([
		{ key: null as string | null, label: 'همه', count: allCount },
		...ORDER_STATUSES.map((s) => ({ key: s as string | null, label: ORDER_STATUS_LABELS[s], count: data.counts[s] ?? 0 }))
	]);
</script>

<svelte:head>
	<title>سفارش‌ها | پنل مدیریت</title>
</svelte:head>

<div class="mb-6">
	<h1 class="text-2xl font-extrabold">سفارش‌ها</h1>
	<p class="mt-1 text-sm text-slate-500">{toFa(data.total)} سفارش</p>
</div>

<div class="mb-4 flex flex-wrap gap-2">
	{#each tabs as t}
		<a
			href={tabHref(t.key)}
			class="inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors {data.status === t.key
				? 'gradient-brand border-transparent text-white shadow-soft'
				: 'border-slate-200 bg-white text-slate-600 hover:border-brand-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'}"
		>
			{t.label}
			<span class="text-xs opacity-70">{toFa(t.count)}</span>
		</a>
	{/each}
</div>

<form method="GET" class="relative mb-5 max-w-sm">
	{#if data.status}<input type="hidden" name="status" value={data.status} />{/if}
	<Search class="pointer-events-none absolute inset-s-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
	<input
		type="search"
		name="q"
		value={data.q}
		placeholder="کد پیگیری، نام یا موبایل..."
		class="h-11 w-full rounded-xl border border-slate-200 bg-white ps-10 pe-4 text-sm outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-500/10 dark:border-slate-800 dark:bg-slate-900"
	/>
</form>

<div class="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900">
	<table class="w-full min-w-[44rem] text-sm">
		<thead class="bg-slate-50 text-slate-500 dark:bg-slate-800/50">
			<tr>
				<th class="px-4 py-3 text-start font-medium">کد پیگیری</th>
				<th class="px-4 py-3 text-start font-medium">مشتری</th>
				<th class="px-4 py-3 text-start font-medium">تاریخ</th>
				<th class="px-4 py-3 text-start font-medium">وضعیت</th>
				<th class="px-4 py-3 text-start font-medium">مبلغ (تومان)</th>
			</tr>
		</thead>
		<tbody class="divide-y divide-slate-100 dark:divide-slate-800">
			{#each data.items as o (o.id)}
				<tr class="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
					<td class="px-4 py-3.5"><a href="/admin/orders/{o.id}" dir="ltr" class="font-semibold text-brand-600 hover:underline">{o.trackingCode}</a></td>
					<td class="px-4 py-3.5">
						{o.shippingName}
						<p class="text-xs text-slate-400" dir="ltr">{o.phone}</p>
					</td>
					<td class="px-4 py-3.5 text-slate-500">{formatDate(o.createdAt)}</td>
					<td class="px-4 py-3.5"><span class="rounded-lg px-2 py-1 text-xs font-semibold {ORDER_STATUS_STYLES[o.status]}">{ORDER_STATUS_LABELS[o.status]}</span></td>
					<td class="px-4 py-3.5 font-medium">{formatPrice(o.total)}</td>
				</tr>
			{:else}
				<tr><td colspan="5" class="px-4 py-14 text-center text-slate-500">سفارشی پیدا نشد.</td></tr>
			{/each}
		</tbody>
	</table>
</div>

<Pagination current={data.page} total={totalPages} />