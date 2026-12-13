<script lang="ts">
	import { LogOut, Package, LayoutDashboard } from '@lucide/svelte';
	import type { PageProps } from './$types';
	import Breadcrumb from '#lib/components/ui/Breadcrumb.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import { ORDER_STATUS_LABELS } from '#lib/orders.js';
	import { formatDate, formatPrice } from '#lib/utils.js';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>حساب کاربری | تک‌نووا</title>
</svelte:head>

<div class="container-page py-8">
	<Breadcrumb items={[{ label: 'خانه', href: '/' }, { label: 'حساب کاربری' }]} />

	<div class="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
		<div>
			<h1 class="text-xl font-extrabold">{data.user?.name}</h1>
			<p class="mt-1 text-sm text-slate-500" dir="ltr">{data.user?.email}</p>
		</div>
		<div class="flex gap-2">
			{#if data.user?.role === 'admin'}
				<Button href="/admin" variant="soft" size="sm"><LayoutDashboard class="size-4" /> پنل مدیریت</Button>
			{/if}
			<form method="POST" action="/logout">
				<Button type="submit" variant="outline" size="sm"><LogOut class="size-4" /> خروج</Button>
			</form>
		</div>
	</div>

	<h2 class="mb-4 flex items-center gap-2 text-lg font-bold"><Package class="size-5 text-brand-500" /> سفارش‌های من</h2>

	{#if data.orders.length === 0}
		<div class="rounded-2xl border border-dashed border-slate-300 px-6 py-14 text-center text-slate-500 dark:border-slate-700">
			هنوز سفارشی ثبت نکرده‌ای.
			<div class="mt-4"><Button href="/products" variant="soft">شروع خرید</Button></div>
		</div>
	{:else}
		<div class="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900">
			<table class="w-full min-w-[32rem] text-sm">
				<thead class="bg-slate-50 text-slate-500 dark:bg-slate-800/50">
					<tr>
						<th class="px-5 py-3 text-start font-medium">کد پیگیری</th>
						<th class="px-5 py-3 text-start font-medium">تاریخ</th>
						<th class="px-5 py-3 text-start font-medium">وضعیت</th>
						<th class="px-5 py-3 text-start font-medium">مبلغ</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-slate-100 dark:divide-slate-800">
					{#each data.orders as o (o.id)}
						<tr class="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
							<td class="px-5 py-4"><a href="/order/{o.trackingCode}" dir="ltr" class="font-semibold text-brand-600 hover:underline">{o.trackingCode}</a></td>
							<td class="px-5 py-4 text-slate-500">{formatDate(o.createdAt)}</td>
							<td class="px-5 py-4">{ORDER_STATUS_LABELS[o.status] ?? o.status}</td>
							<td class="px-5 py-4 font-medium">{formatPrice(o.total)} تومان</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	{/if}
</div>