<script lang="ts">
	import { CircleCheck } from '@lucide/svelte';
	import type { PageProps } from './$types';
	import Button from '#lib/components/ui/Button.svelte';
	import { ORDER_STATUS_LABELS } from '#lib/orders.js';
	import { formatPrice, toFa } from '#lib/utils.js';

	let { data }: PageProps = $props();
	const o = $derived(data.order);
</script>

<svelte:head>
	<title>سفارش {o.trackingCode} | تک‌نووا</title>
</svelte:head>

<div class="container-page max-w-3xl py-12">
	<div class="text-center">
		<span class="mx-auto grid size-20 place-items-center rounded-full bg-emerald-500/10 text-emerald-500">
			<CircleCheck class="size-12" />
		</span>
		<h1 class="mt-5 text-2xl font-extrabold">سفارشت با موفقیت ثبت شد</h1>
		<p class="mt-2 text-slate-500">کد پیگیری: <span dir="ltr" class="font-bold text-brand-600">{o.trackingCode}</span></p>
		<p class="mt-1 text-sm text-slate-400">وضعیت: {ORDER_STATUS_LABELS[o.status] ?? o.status}</p>
	</div>

	<div class="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200/80 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
		<div class="p-5">
			<h2 class="mb-3 font-bold">کالاها</h2>
			<ul class="space-y-3 text-sm">
				{#each o.items as item (item.id)}
					<li class="flex justify-between gap-3">
						<span>{item.name} <span class="text-slate-400">× {toFa(item.quantity)}</span></span>
						<span class="shrink-0 font-medium">{formatPrice(item.price * item.quantity)} تومان</span>
					</li>
				{/each}
			</ul>
			<p class="mt-4 flex justify-between border-t border-slate-200 pt-4 font-extrabold dark:border-slate-700">
				<span>مبلغ کل</span><span>{formatPrice(o.total)} تومان</span>
			</p>
		</div>
		<div class="grid gap-2 p-5 text-sm">
			<h2 class="mb-1 font-bold">اطلاعات ارسال</h2>
			<p><span class="text-slate-500">گیرنده:</span> {o.shippingName}</p>
			<p><span class="text-slate-500">موبایل:</span> <span dir="ltr">{o.phone}</span></p>
			<p><span class="text-slate-500">آدرس:</span> {o.address}</p>
		</div>
	</div>

	<div class="mt-8 flex justify-center gap-3">
		<Button href="/">صفحه اصلی</Button>
		<Button href="/products" variant="outline">ادامه خرید</Button>
	</div>
</div>