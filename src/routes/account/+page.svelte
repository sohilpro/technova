<script lang="ts">
	import { LogOut, Package, LayoutDashboard, User } from '@lucide/svelte';
	import type { PageProps } from './$types';
	import Breadcrumb from '#lib/components/ui/Breadcrumb.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import { ORDER_STATUS_LABELS, ORDER_STATUS_STYLES } from '#lib/orders.js';
	import { formatDate, formatPrice } from '#lib/utils.js';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>حساب کاربری | تک‌نووا</title>
</svelte:head>

<div class="container-page py-6">
	<Breadcrumb items={[{ label: 'خانه', href: '/' }, { label: 'حساب کاربری' }]} />

	<div class="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#161922]">
		<div class="flex items-center gap-3.5">
			<span class="grid size-12 place-items-center rounded-full bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
				<User class="size-6" />
			</span>
			<div>
				<h1 class="text-lg font-extrabold text-slate-900 dark:text-white">{data.user?.name}</h1>
				<p class="mt-0.5 text-xs text-slate-500" dir="ltr">{data.user?.email}</p>
			</div>
		</div>
		<div class="flex gap-2">
			{#if data.user?.role === 'admin'}
				<Button href="/admin" variant="soft" size="sm"><LayoutDashboard class="size-4" /> پنل مدیریت</Button>
			{/if}
			<form method="POST" action="/logout">
				<Button type="submit" variant="outline" size="sm"><LogOut class="size-4" /> خروج از حساب</Button>
			</form>
		</div>
	</div>

	<h2 class="mb-4 flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
		<Package class="size-5 text-brand-500" /> تاریخچه سفارش‌های من
	</h2>

	{#if data.orders.length === 0}
		<div class="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-[#161922]">
			هنوز سفارشی ثبت نکرده‌اید.
			<div class="mt-4"><Button href="/products" variant="soft" size="sm">مشاهده محصولات فروشگاه</Button></div>
		</div>
	{:else}
		<div class="overflow-x-auto rounded-xl border border-slate-200/90 bg-white dark:border-slate-800 dark:bg-[#161922]">
			<table class="w-full min-w-[32rem] text-sm">
				<thead class="border-b border-slate-100 bg-slate-50/70 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-800/40">
					<tr>
						<th class="px-5 py-3.5 text-start font-bold">کد پیگیری</th>
						<th class="px-5 py-3.5 text-start font-bold">تاریخ ثبت</th>
						<th class="px-5 py-3.5 text-start font-bold">وضعیت</th>
						<th class="px-5 py-3.5 text-start font-bold">مبلغ کل</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-slate-100 dark:divide-slate-800">
					{#each data.orders as o (o.id)}
						<tr class="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
							<td class="px-5 py-3.5">
								<a href="/order/{o.trackingCode}" dir="ltr" class="font-bold text-sky-600 hover:underline dark:text-sky-400">
									{o.trackingCode}
								</a>
							</td>
							<td class="px-5 py-3.5 text-xs text-slate-500">{formatDate(o.createdAt)}</td>
							<td class="px-5 py-3.5">
								<span class="rounded-md px-2.5 py-1 text-[11px] font-bold {ORDER_STATUS_STYLES[o.status] ?? 'bg-slate-100 text-slate-700'}">
									{ORDER_STATUS_LABELS[o.status] ?? o.status}
								</span>
							</td>
							<td class="px-5 py-3.5 font-bold">{formatPrice(o.total)} <span class="text-xs font-normal text-slate-400">تومان</span></td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	{/if}
</div>
