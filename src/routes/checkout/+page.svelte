<script lang="ts">
	import { enhance } from '$app/forms';
	import { Lock, CircleAlert, ShieldCheck } from '@lucide/svelte';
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
		'h-11 w-full rounded-lg border bg-slate-50 px-3.5 text-sm outline-none transition focus:bg-white dark:bg-slate-800/80';
	const ok = 'border-slate-200 focus:border-brand-400 dark:border-slate-700';
	const bad = 'border-brand-500';
</script>

<svelte:head>
	<title>تسویه حساب و ارسال | تک‌نووا</title>
</svelte:head>

<div class="container-page py-6">
	<Breadcrumb items={[{ label: 'خانه', href: '/' }, { label: 'سبد خرید', href: '/cart' }, { label: 'اطلاعات ارسال' }]} />

	{#if !cart.ready}
		<div class="min-h-[40vh]"></div>
	{:else if cart.items.length === 0}
		<div class="grid place-items-center rounded-2xl border border-slate-200 bg-white py-24 text-center dark:border-slate-800 dark:bg-[#161922]">
			<h1 class="text-lg font-bold">سبد خرید شما خالی است</h1>
			<div class="mt-5"><Button href="/products">مشاهده محصولات</Button></div>
		</div>
	{:else}
		<!-- مراحل خرید -->
		<div class="mb-6 flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-bold dark:border-slate-800 dark:bg-[#161922]">
			<a href="/cart" class="text-emerald-600 hover:underline">۱. سبد خرید</a>
			<span class="h-px w-8 bg-emerald-400"></span>
			<span class="text-brand-600 dark:text-brand-400">۲. اطلاعات ارسال</span>
			<span class="h-px w-8 bg-slate-200 dark:bg-slate-700"></span>
			<span class="text-slate-400">۳. ثبت نهایی</span>
		</div>

		<h1 class="mb-5 text-xl font-extrabold">انتخاب آدرس و ثبت سفارش</h1>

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

			<div class="space-y-4 rounded-xl border border-slate-200/90 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#161922]">
				<h2 class="border-b border-slate-100 pb-3 text-sm font-extrabold dark:border-slate-800">مشخصات تحویل‌گیرنده</h2>

				{#if form?.errors?.items}
					<div class="flex items-center gap-2 rounded-lg bg-brand-50 px-4 py-3 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-300">
						<CircleAlert class="size-4 shrink-0" /> {form.errors.items}
					</div>
				{/if}

				<div class="grid gap-4 sm:grid-cols-2">
					<div>
						<label for="name" class="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">نام و نام خانوادگی</label>
						<input id="name" name="name" autocomplete="name" placeholder="مثلاً: علی رضایی" value={form?.values?.name ?? ''} class="{field} {form?.errors?.name ? bad : ok}" />
						{#if form?.errors?.name}<p class="mt-1 text-xs text-brand-600">{form.errors.name}</p>{/if}
					</div>

					<div>
						<label for="phone" class="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">شماره موبایل</label>
						<input id="phone" name="phone" dir="ltr" inputmode="tel" autocomplete="tel" placeholder="09123456789" value={form?.values?.phone ?? ''} class="{field} text-end {form?.errors?.phone ? bad : ok}" />
						{#if form?.errors?.phone}<p class="mt-1 text-xs text-brand-600">{form.errors.phone}</p>{/if}
					</div>
				</div>

				<div>
					<label for="address" class="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">نشانی دقیق پستی</label>
					<textarea id="address" name="address" rows="3" autocomplete="street-address" placeholder="استان، شهر، خیابان، پلاک، واحد..." class="{field} h-auto py-3 {form?.errors?.address ? bad : ok}">{form?.values?.address ?? ''}</textarea>
					{#if form?.errors?.address}<p class="mt-1 text-xs text-brand-600">{form.errors.address}</p>{/if}
				</div>
			</div>

			<aside class="h-fit rounded-xl border border-slate-200/90 bg-white p-5 lg:sticky lg:top-28 dark:border-slate-800 dark:bg-[#161922]">
				<h2 class="mb-4 border-b border-slate-100 pb-3 text-sm font-extrabold dark:border-slate-800">خلاصه سفارش</h2>
				<ul class="no-scrollbar mb-4 max-h-56 space-y-3 overflow-y-auto text-xs">
					{#each cart.items as item (item.id)}
						<li class="flex justify-between gap-3">
							<span class="line-clamp-2 text-slate-600 dark:text-slate-300">
								{item.name} <span class="text-slate-400">× {toFa(item.quantity)}</span>
							</span>
							<span class="shrink-0 font-bold">{formatPrice(item.price * item.quantity)}</span>
						</li>
					{/each}
				</ul>
				<div class="space-y-2 border-t border-slate-100 pt-3 text-xs sm:text-sm dark:border-slate-800">
					<div class="flex justify-between"><span class="text-slate-500">هزینه ارسال</span><span class="font-semibold text-emerald-600">رایگان</span></div>
					<div class="flex justify-between text-base font-extrabold">
						<span>مبلغ قابل پرداخت</span>
						<span>{formatPrice(cart.subtotal)} <span class="text-xs font-medium text-slate-400">تومان</span></span>
					</div>
				</div>
				<div class="mt-5">
					<Button type="submit" size="lg" class="w-full" disabled={submitting}>
						<Lock class="size-4" /> {submitting ? 'در حال ثبت سفارش...' : 'ثبت نهایی سفارش'}
					</Button>
				</div>
				<p class="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-slate-400">
					<ShieldCheck class="size-3.5 text-emerald-600" />
					سفارش آزمایشی بدون درگاه پرداخت بانکی
				</p>
			</aside>
		</form>
	{/if}
</div>
