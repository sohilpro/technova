<script lang="ts">
	import { Package, ShoppingBag, Banknote, Users, TriangleAlert } from '@lucide/svelte';
	import type { PageProps } from './$types';
	import BarChart from '#lib/components/admin/BarChart.svelte';
	import { ORDER_STATUS_LABELS, ORDER_STATUS_STYLES } from '#lib/orders.js';
	import { formatDate, formatPrice, toFa } from '#lib/utils.js';

	let { data }: PageProps = $props();
	const s = $derived(data.stats);

	const cards = $derived([
		{ label: 'محصولات', value: toFa(s.products), icon: Package, tone: 'text-brand-600 bg-brand-50 dark:bg-brand-500/15 dark:text-brand-200' },
		{ label: 'سفارش‌ها', value: toFa(s.orders), icon: ShoppingBag, tone: 'text-accent-600 bg-accent-400/15' },
		{ label: 'درآمد (تومان)', value: formatPrice(s.revenue), icon: Banknote, tone: 'text-emerald-600 bg-emerald-500/10' },
		{ label: 'کاربران', value: toFa(s.users), icon: Users, tone: 'text-spark-600 bg-spark-500/10' }
	]);

	const dayFmt = new Intl.DateTimeFormat('fa-IR', { month: 'numeric', day: 'numeric' });
	const chartData = $derived(
		data.chart.map((d) => ({ label: dayFmt.format(new Date(d.day + 'T12:00:00')), value: d.revenue }))
	);
	const weekRevenue = $derived(data.chart.slice(-7).reduce((sum, d) => sum + d.revenue, 0));
	const weekOrders = $derived(data.chart.slice(-7).reduce((sum, d) => sum + d.orders, 0));

	const totalOrders = $derived(data.statuses.reduce((sum, x) => sum + x.n, 0));
</script>

<svelte:head>
	<title>داشبورد | پنل مدیریت</title>
</svelte:head>

<h1 class="mb-6 text-2xl font-extrabold">داشبورد</h1>

<div class="grid grid-cols-2 gap-4 xl:grid-cols-4">
	{#each cards as c}
		<div class="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
			<span class="grid size-11 place-items-center rounded-xl {c.tone}"><c.icon class="size-6" /></span>
			<p class="mt-4 text-2xl font-extrabold">{c.value}</p>
			<p class="mt-1 text-sm text-slate-500">{c.label}</p>
		</div>
	{/each}
</div>

<div class="mt-6 grid gap-6 xl:grid-cols-3">
	<section class="rounded-2xl border border-slate-200/80 bg-white p-5 xl:col-span-2 dark:border-slate-800 dark:bg-slate-900">
		<div class="mb-4 flex flex-wrap items-end justify-between gap-2">
			<div>
				<h2 class="font-bold">فروش ۱۴ روز اخیر</h2>
				<p class="mt-1 text-xs text-slate-400">سفارش‌های لغوشده حساب نشده‌اند</p>
			</div>
			<p class="text-sm text-slate-500">
				۷ روز اخیر: <span class="font-bold text-slate-800 dark:text-slate-100">{formatPrice(weekRevenue)}</span> تومان
				({toFa(weekOrders)} سفارش)
			</p>
		</div>
		<BarChart data={chartData} format={(n) => `${formatPrice(n)} تومان`} />
	</section>

	<section class="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
		<h2 class="mb-4 font-bold">وضعیت سفارش‌ها</h2>
		{#if totalOrders === 0}
			<p class="py-10 text-center text-sm text-slate-500">هنوز سفارشی ثبت نشده است.</p>
		{:else}
			<ul class="space-y-4">
				{#each data.statuses as st}
					<li>
						<div class="mb-1.5 flex items-center justify-between text-sm">
							<span class="rounded-lg px-2 py-0.5 text-xs font-semibold {ORDER_STATUS_STYLES[st.status]}">{ORDER_STATUS_LABELS[st.status]}</span>
							<span class="text-slate-500">{toFa(st.n)}</span>
						</div>
						<div class="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
							<div class="gradient-brand h-full rounded-full" style="width: {(st.n / totalOrders) * 100}%"></div>
						</div>
					</li>
				{/each}
			</ul>
		{/if}
	</section>
</div>

<div class="mt-6 grid gap-6 xl:grid-cols-3">
	<section class="overflow-hidden rounded-2xl border border-slate-200/80 bg-white xl:col-span-2 dark:border-slate-800 dark:bg-slate-900">
		<div class="flex items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-slate-800">
			<h2 class="font-bold">آخرین سفارش‌ها</h2>
			<a href="/admin/orders" class="text-sm font-semibold text-brand-600 hover:underline">همه سفارش‌ها</a>
		</div>
		{#if s.recentOrders.length === 0}
			<p class="px-5 py-10 text-center text-sm text-slate-500">هنوز سفارشی ثبت نشده است.</p>
		{:else}
			<div class="overflow-x-auto">
				<table class="w-full min-w-[34rem] text-sm">
					<tbody class="divide-y divide-slate-100 dark:divide-slate-800">
						{#each s.recentOrders as o (o.id)}
							<tr>
								<td class="px-5 py-3.5"><a href="/admin/orders/{o.id}" dir="ltr" class="font-semibold text-brand-600 hover:underline">{o.trackingCode}</a></td>
								<td class="px-5 py-3.5">{o.shippingName}</td>
								<td class="px-5 py-3.5 text-slate-500">{formatDate(o.createdAt)}</td>
								<td class="px-5 py-3.5"><span class="rounded-lg px-2 py-0.5 text-xs font-semibold {ORDER_STATUS_STYLES[o.status]}">{ORDER_STATUS_LABELS[o.status]}</span></td>
								<td class="px-5 py-3.5 font-medium">{formatPrice(o.total)}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		{/if}
	</section>

	<section class="rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900">
		<h2 class="flex items-center gap-2 border-b border-slate-100 px-5 py-4 font-bold dark:border-slate-800">
			<TriangleAlert class="size-5 text-amber-500" /> کم‌موجودی
		</h2>
		{#if s.lowStock.length === 0}
			<p class="px-5 py-10 text-center text-sm text-slate-500">همه‌ی کالاها موجودی کافی دارند.</p>
		{:else}
			<ul class="divide-y divide-slate-100 dark:divide-slate-800">
				{#each s.lowStock as p (p.id)}
					<li class="flex items-center justify-between gap-3 px-5 py-3.5 text-sm">
						<a href="/admin/products/{p.id}" class="line-clamp-1 hover:text-brand-600">{p.name}</a>
						<span class="shrink-0 rounded-lg px-2 py-0.5 text-xs font-bold {p.stock === 0 ? 'bg-spark-500/10 text-spark-600' : 'bg-amber-500/10 text-amber-600'}">
							{p.stock === 0 ? 'ناموجود' : `${toFa(p.stock)} عدد`}
						</span>
					</li>
				{/each}
			</ul>
		{/if}
	</section>
</div>