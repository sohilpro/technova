<script lang="ts">
	import { CircleCheck, Package } from '@lucide/svelte';
	import type { PageProps } from './$types';
	import Button from '#lib/components/ui/Button.svelte';
	import { ORDER_STATUS_LABELS, ORDER_STATUS_STYLES } from '#lib/orders.js';
	import { formatPrice, toFa } from '#lib/utils.js';

	let { data }: PageProps = $props();
	const o = $derived(data.order);
</script>

<svelte:head>
	<title>سفارش {o.trackingCode} | تک‌نووا</title>
</svelte:head>

<div class="container-page max-w-3xl py-10">
	<!-- مراحل خرید (مرحله نهایی) -->
	<div class="mb-6 flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-bold dark:border-slate-800 dark:bg-[#161922]">
		<span class="text-emerald-600">۱. سبد خرید</span>
		<span class="h-px w-8 bg-emerald-400"></span>
		<span class="text-emerald-600">۲. اطلاعات ارسال</span>
		<span class="h-px w-8 bg-emerald-400"></span>
		<span class="text-emerald-600">۳. ثبت نهایی</span>
	</div>

	<div class="rounded-2xl border border-slate-200/90 bg-white p-6 text-center sm:p-8 dark:border-slate-800 dark:bg-[#161922]">
		<span class="mx-auto grid size-16 place-items-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
			<CircleCheck class="size-10" />
		</span>
		<h1 class="mt-4 text-xl font-extrabold text-slate-900 sm:text-2xl dark:text-white">سفارش شما با موفقیت ثبت شد</h1>
		<p class="mt-2 text-sm text-slate-500">
			کد پیگیری سفارش:
			<span dir="ltr" class="ms-1 rounded-md bg-slate-100 px-2.5 py-1 font-extrabold text-slate-900 dark:bg-slate-800 dark:text-white">
				{o.trackingCode}
			</span>
		</p>
		<div class="mt-3">
			<span class="inline-block rounded-md px-3 py-1 text-xs font-bold {ORDER_STATUS_STYLES[o.status] ?? 'bg-slate-100 text-slate-700'}">
				وضعیت فعلی: {ORDER_STATUS_LABELS[o.status] ?? o.status}
			</span>
		</div>
	</div>

	<div class="mt-6 divide-y divide-slate-100 rounded-2xl border border-slate-200/90 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#161922]">
		<div class="p-5 sm:p-6">
			<h2 class="mb-4 flex items-center gap-2 text-sm font-extrabold">
				<Package class="size-4 text-brand-500" /> اقلام سفارش
			</h2>
			<ul class="space-y-3 text-sm">
				{#each o.items as item (item.id)}
					<li class="flex justify-between gap-3">
						<span class="text-slate-700 dark:text-slate-200">
							{item.name} <span class="text-xs text-slate-400">× {toFa(item.quantity)}</span>
						</span>
						<span class="shrink-0 font-bold">{formatPrice(item.price * item.quantity)} <span class="text-xs font-normal text-slate-400">تومان</span></span>
					</li>
				{/each}
			</ul>
			<p class="mt-4 flex justify-between border-t border-slate-100 pt-4 text-base font-extrabold dark:border-slate-800">
				<span>مبلغ قابل پرداخت</span>
				<span>{formatPrice(o.total)} <span class="text-xs font-medium text-slate-400">تومان</span></span>
			</p>
		</div>
		<div class="grid gap-2 p-5 text-sm sm:p-6">
			<h2 class="mb-1 text-sm font-extrabold">مشخصات تحویل‌گیرنده</h2>
			<p class="text-xs sm:text-sm"><span class="text-slate-500">نام تحویل‌گیرنده:</span> {o.shippingName}</p>
			<p class="text-xs sm:text-sm"><span class="text-slate-500">شماره تماس:</span> <span dir="ltr" class="font-medium">{o.phone}</span></p>
			<p class="text-xs sm:text-sm"><span class="text-slate-500">نشانی ارسال:</span> {o.address}</p>
		</div>
	</div>

	<div class="mt-6 flex justify-center gap-3">
		<Button href="/">بازگشت به صفحه اصلی</Button>
		<Button href="/products" variant="outline">ادامه خرید در فروشگاه</Button>
	</div>
</div>
