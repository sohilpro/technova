<script lang="ts">
	import { enhance } from '$app/forms';
	import { Lock, CircleAlert } from '@lucide/svelte';
	import type { PageProps } from './$types';
	import Breadcrumb from '#lib/components/ui/Breadcrumb.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import { cart } from '#lib/stores/cart.svelte.js';
	import { formatPrice, toFa } from '#lib/utils.js';

	let { form }: PageProps = $props();

	let submitting = $state(false);

	const itemsJson = $derived(
		JSON.stringify(cart.items.map((i) => ({ productId: i.id, quantity: i.quantity })))
	);

	const field =
		'h-12 w-full rounded-xl border bg-slate-50 px-4 text-sm outline-none transition focus:bg-white focus:ring-4 focus:ring-brand-500/10 dark:bg-slate-800';
	const ok = 'border-slate-200 focus:border-brand-400 dark:border-slate-700';
	const bad = 'border-spark-500';
</script>

<svelte:head>
	<title>تسویه حساب | تک‌نووا</title>
</svelte:head>

<div class="container-page py-8">
	<Breadcrumb items={[{ label: 'خانه', href: '/' }, { label: 'سبد خرید', href: '/cart' }, { label: 'تسویه حساب' }]} />

	{#if !cart.ready}
		<div class="min-h-[40vh]"></div>
	{:else if cart.items.length === 0}
		<div class="grid place-items-center py-24 text-center">
			<h1 class="text-xl font-bold">سبد خریدت خالی است</h1>
			<div class="mt-6"><Button href="/products">مشاهده محصولات</Button></div>
		</div>
	{:else}
		<h1 class="mb-6 text-2xl font-extrabold">ثبت سفارش</h1>

		<form
			method="POST"
			class="grid gap-6 lg:grid-cols-[1fr_22rem]"
			use:enhance={() => {
				submitting = true;
				return async ({ result, update }) => {
					await update();
					if (result.type === 'redirect') cart.clear();
					submitting = false;
				};
			}}
		>
			<input type="hidden" name="items" value={itemsJson} />

			<div class="space-y-5 rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
				<h2 class="font-bold">اطلاعات گیرنده</h2>

				{#if form?.errors?.items}
					<div class="flex items-center gap-2 rounded-xl bg-spark-500/10 px-4 py-3 text-sm text-spark-600">
						<CircleAlert class="size-5 shrink-0" /> {form.errors.items}
					</div>
				{/if}

				<div>
					<label for="name" class="mb-2 block text-sm font-medium">نام و نام خانوادگی</label>
					<input id="name" name="name" autocomplete="name" value={form?.values?.name ?? ''} class="{field} {form?.errors?.name ? bad : ok}" />
					{#if form?.errors?.name}<p class="mt-1.5 text-xs text-spark-600">{form.errors.name}</p>{/if}
				</div>

				<div>
					<label for="phone" class="mb-2 block text-sm font-medium">شماره موبایل</label>
					<input id="phone" name="phone" dir="ltr" inputmode="tel" autocomplete="tel" placeholder="09123456789" value={form?.values?.phone ?? ''} class="{field} text-end {form?.errors?.phone ? bad : ok}" />
					{#if form?.errors?.phone}<p class="mt-1.5 text-xs text-spark-600">{form.errors.phone}</p>{/if}
				</div>

				<div>
					<label for="address" class="mb-2 block text-sm font-medium">آدرس کامل</label>
					<textarea id="address" name="address" rows="4" autocomplete="street-address" class="{field} h-auto py-3 {form?.errors?.address ? bad : ok}">{form?.values?.address ?? ''}</textarea>
					{#if form?.errors?.address}<p class="mt-1.5 text-xs text-spark-600">{form.errors.address}</p>{/if}
				</div>
			</div>

			<aside class="h-fit rounded-2xl border border-slate-200/80 bg-white p-5 lg:sticky lg:top-24 dark:border-slate-800 dark:bg-slate-900">
				<h2 class="mb-4 font-bold">سفارش شما</h2>
				<ul class="mb-4 max-h-60 space-y-3 overflow-y-auto text-sm">
					{#each cart.items as item (item.id)}
						<li class="flex justify-between gap-3">
							<span class="line-clamp-2 text-slate-600 dark:text-slate-300">{item.name} <span class="text-slate-400">× {toFa(item.quantity)}</span></span>
							<span class="shrink-0 font-medium">{formatPrice(item.price * item.quantity)}</span>
						</li>
					{/each}
				</ul>
				<div class="space-y-2 border-t border-slate-200 pt-4 text-sm dark:border-slate-700">
					<div class="flex justify-between"><span class="text-slate-500">هزینه ارسال</span><span class="text-emerald-600">رایگان</span></div>
					<div class="flex justify-between text-base font-extrabold"><span>مبلغ قابل پرداخت</span><span>{formatPrice(cart.subtotal)} تومان</span></div>
				</div>
				<div class="mt-5">
					<Button type="submit" size="lg" class="w-full" disabled={submitting}>
						<Lock class="size-4" /> {submitting ? 'در حال ثبت سفارش...' : 'ثبت نهایی سفارش'}
					</Button>
				</div>
				<p class="mt-3 text-center text-xs text-slate-400">این پروژه نمونه‌کار است و درگاه پرداخت واقعی ندارد.</p>
			</aside>
		</form>
	{/if}
</div>