<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';
	import Button from '#lib/components/ui/Button.svelte';
	import { ORDER_STATUS_LABELS, ORDER_STATUS_STYLES } from '#lib/orders.js';
	import { toast } from '#lib/stores/toast.svelte.js';
	import { formatDate, formatPrice, toFa } from '#lib/utils.js';

	let { data }: PageProps = $props();
	const o = $derived(data.order);
	let submitting = $state(false);
</script>

<svelte:head>
	<title>سفارش {o.trackingCode} | پنل مدیریت</title>
</svelte:head>

<div class="mb-6 flex flex-wrap items-center justify-between gap-3">
	<div>
		<h1 class="flex flex-wrap items-center gap-3 text-2xl font-extrabold">
			سفارش <span dir="ltr">{o.trackingCode}</span>
			<span class="rounded-lg px-2.5 py-1 text-sm font-semibold {ORDER_STATUS_STYLES[o.status]}">{ORDER_STATUS_LABELS[o.status]}</span>
		</h1>
		<p class="mt-1 text-sm text-slate-500">ثبت‌شده در {formatDate(o.createdAt)}</p>
	</div>
	<a href="/admin/orders" class="text-sm text-slate-500 hover:text-brand-600">بازگشت به لیست</a>
</div>

<div class="grid gap-6 xl:grid-cols-3">
	<section class="rounded-2xl border border-slate-200/80 bg-white p-5 xl:col-span-2 dark:border-slate-800 dark:bg-slate-900">
		<h2 class="mb-4 font-bold">کالاها</h2>
		<ul class="divide-y divide-slate-100 text-sm dark:divide-slate-800">
			{#each o.items as item (item.id)}
				<li class="flex items-center justify-between gap-4 py-3.5">
					<div class="min-w-0">
						{#if item.productId}
							<a href="/admin/products/{item.productId}" class="line-clamp-2 font-medium hover:text-brand-600">{item.name}</a>
						{:else}
							<span class="line-clamp-2 font-medium">{item.name}</span>
							<span class="text-xs text-slate-400">(محصول حذف شده)</span>
						{/if}
						<p class="mt-1 text-xs text-slate-400">{formatPrice(item.price)} تومان × {toFa(item.quantity)}</p>
					</div>
					<span class="shrink-0 font-bold">{formatPrice(item.price * item.quantity)}</span>
				</li>
			{/each}
		</ul>
		<p class="mt-4 flex justify-between border-t border-slate-200 pt-4 text-base font-extrabold dark:border-slate-700">
			<span>مبلغ کل</span><span>{formatPrice(o.total)} تومان</span>
		</p>
	</section>

	<div class="space-y-6">
		<section class="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
			<h2 class="mb-4 font-bold">تغییر وضعیت</h2>
			{#if data.allowed.length === 0}
				<p class="text-sm text-slate-500">این سفارش در وضعیت نهایی است و تغییر نمی‌کند.</p>
			{:else}
				<form
					method="POST"
					action="?/status"
					class="space-y-3"
					use:enhance={() => {
						submitting = true;
						return async ({ result, update }) => {
							await update({ reset: false });
							if (result.type === 'success') toast.show('وضعیت سفارش به‌روز شد');
							else if (result.type === 'failure') {
								toast.show((result.data as { message?: string } | undefined)?.message ?? 'خطا', 'error');
							}
							submitting = false;
						};
					}}
				>
					<select name="status" class="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm outline-none focus:border-brand-400 dark:border-slate-700 dark:bg-slate-800">
						{#each data.allowed as s}
							<option value={s}>{ORDER_STATUS_LABELS[s]}</option>
						{/each}
					</select>
					<Button type="submit" class="w-full" disabled={submitting}>{submitting ? 'در حال ذخیره...' : 'ثبت وضعیت'}</Button>
					<p class="text-xs text-slate-400">با لغو سفارش، موجودی کالاها به انبار برمی‌گردد و این کار قابل بازگشت نیست.</p>
				</form>
			{/if}
		</section>

		<section class="rounded-2xl border border-slate-200/80 bg-white p-5 text-sm dark:border-slate-800 dark:bg-slate-900">
			<h2 class="mb-4 font-bold">اطلاعات مشتری</h2>
			<dl class="space-y-2.5">
				<div><dt class="text-xs text-slate-400">گیرنده</dt><dd>{o.shippingName}</dd></div>
				<div><dt class="text-xs text-slate-400">موبایل</dt><dd dir="ltr" class="text-end">{o.phone}</dd></div>
				<div><dt class="text-xs text-slate-400">آدرس</dt><dd class="leading-7">{o.address}</dd></div>
				<div>
					<dt class="text-xs text-slate-400">حساب کاربری</dt>
					<dd>{#if o.userName}{o.userName} <span class="text-xs text-slate-400" dir="ltr">({o.userEmail})</span>{:else}مهمان (بدون حساب){/if}</dd>
				</div>
			</dl>
		</section>
	</div>
</div>