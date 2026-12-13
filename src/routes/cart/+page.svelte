<script lang="ts">
	import { Minus, Plus, Trash2, ShoppingCart, ArrowLeft, ShieldCheck, Truck } from '@lucide/svelte';
	import Breadcrumb from '#lib/components/ui/Breadcrumb.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import { cart } from '#lib/stores/cart.svelte.js';
	import { getCategoryIcon } from '#lib/icons.js';
	import { formatPrice, toFa } from '#lib/utils.js';
</script>

<svelte:head>
	<title>سبد خرید | تک‌نووا</title>
</svelte:head>

<div class="container-page py-6">
	<Breadcrumb items={[{ label: 'خانه', href: '/' }, { label: 'سبد خرید' }]} />

	{#if !cart.ready}
		<div class="min-h-[40vh]"></div>
	{:else if cart.items.length === 0}
		<div class="grid place-items-center rounded-2xl border border-slate-200 bg-white px-6 py-24 text-center dark:border-slate-800 dark:bg-[#161922]">
			<ShoppingCart class="size-16 text-slate-300 dark:text-slate-600" strokeWidth={1.2} />
			<h1 class="mt-5 text-xl font-extrabold">سبد خرید شما خالی است!</h1>
			<p class="mt-1.5 text-sm text-slate-500">می‌توانید برای مشاهده کالاهای بیشتر به صفحه محصولات بروید.</p>
			<div class="mt-6"><Button href="/products">مشاهده محصولات فروشگاه</Button></div>
		</div>
	{:else}
		<!-- مراحل خرید -->
		<div class="mb-6 flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-bold dark:border-slate-800 dark:bg-[#161922]">
			<span class="text-brand-600 dark:text-brand-400">۱. سبد خرید</span>
			<span class="h-px w-8 bg-slate-200 dark:bg-slate-700"></span>
			<span class="text-slate-400">۲. اطلاعات ارسال</span>
			<span class="h-px w-8 bg-slate-200 dark:bg-slate-700"></span>
			<span class="text-slate-400">۳. ثبت نهایی</span>
		</div>

		<h1 class="mb-5 text-xl font-extrabold">
			سبد خرید شما <span class="text-sm font-medium text-slate-400">({toFa(cart.count)} کالا)</span>
		</h1>

		<div class="grid gap-6 lg:grid-cols-[1fr_22rem]">
			<ul class="space-y-3">
				{#each cart.items as item (item.id)}
					{@const Icon = getCategoryIcon(item.categoryIcon)}
					<li class="flex gap-4 rounded-xl border border-slate-200/90 bg-white p-4 dark:border-slate-800 dark:bg-[#161922]">
						<a
							href="/products/{item.slug}"
							class="grid size-24 shrink-0 place-items-center rounded-lg bg-slate-50 dark:bg-slate-800/60"
						>
							<Icon class="size-10 text-slate-400" strokeWidth={1.3} />
						</a>

						<div class="flex min-w-0 flex-1 flex-col">
							<p class="text-[11px] font-semibold text-slate-400">{item.brand}</p>
							<a href="/products/{item.slug}" class="mt-0.5 line-clamp-2 text-sm leading-6 font-bold text-slate-800 hover:text-brand-600 dark:text-slate-100">
								{item.name}
							</a>
							<p class="mt-1 flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400">
								<ShieldCheck class="size-3.5" /> گارانتی اصالت و سلامت فیزیکی کالا
							</p>

							<div class="mt-auto flex flex-wrap items-end justify-between gap-3 pt-3">
								<div class="inline-flex h-9 items-center rounded-lg border border-slate-200 dark:border-slate-700">
									<button
										onclick={() => cart.setQty(item.id, item.quantity + 1)}
										disabled={item.quantity >= cart.limit(item)}
										class="grid size-9 place-items-center text-brand-600 disabled:opacity-40"
										aria-label="افزایش"
									>
										<Plus class="size-3.5" />
									</button>
									<span class="w-7 text-center text-xs font-bold">{toFa(item.quantity)}</span>
									<button
										onclick={() => cart.setQty(item.id, item.quantity - 1)}
										disabled={item.quantity <= 1}
										class="grid size-9 place-items-center text-brand-600 disabled:opacity-40"
										aria-label="کاهش"
									>
										<Minus class="size-3.5" />
									</button>
								</div>

								<div class="flex items-center gap-3">
									<p class="text-sm font-extrabold text-slate-900 dark:text-white">
										{formatPrice(item.price * item.quantity)}
										<span class="text-[11px] font-medium text-slate-400">تومان</span>
									</p>
									<button
										onclick={() => cart.remove(item.id)}
										class="grid size-8 place-items-center rounded-lg text-slate-400 transition hover:bg-brand-50 hover:text-brand-600 dark:hover:bg-brand-500/10"
										aria-label="حذف از سبد"
									>
										<Trash2 class="size-4" />
									</button>
								</div>
							</div>
						</div>
					</li>
				{/each}
			</ul>

			<aside class="h-fit rounded-xl border border-slate-200/90 bg-white p-5 lg:sticky lg:top-28 dark:border-slate-800 dark:bg-[#161922]">
				<h2 class="mb-4 border-b border-slate-100 pb-3 text-sm font-extrabold dark:border-slate-800">خلاصه سبد خرید</h2>
				<dl class="space-y-3 text-xs sm:text-sm">
					<div class="flex justify-between">
						<dt class="text-slate-500">قیمت کالاها ({toFa(cart.count)})</dt>
						<dd class="font-semibold">{formatPrice(cart.subtotal)} تومان</dd>
					</div>
					{#if cart.savings > 0}
						<div class="flex justify-between font-semibold text-brand-600 dark:text-brand-400">
							<dt>سود شما از این خرید</dt>
							<dd>{formatPrice(cart.savings)} تومان</dd>
						</div>
					{/if}
					<div class="flex justify-between">
						<dt class="text-slate-500">هزینه ارسال</dt>
						<dd class="font-semibold text-emerald-600">رایگان</dd>
					</div>
					<div class="flex justify-between border-t border-slate-100 pt-3 text-base font-extrabold dark:border-slate-800">
						<dt>جمع سبد خرید</dt>
						<dd>{formatPrice(cart.subtotal)} <span class="text-xs font-medium text-slate-400">تومان</span></dd>
					</div>
				</dl>
				<div class="mt-5">
					<Button href="/checkout" size="lg" class="w-full">
						تایید و تکمیل سفارش <ArrowLeft class="size-4" />
					</Button>
				</div>
				<p class="mt-4 flex items-center gap-2 text-[11px] text-slate-500">
					<Truck class="size-4 shrink-0 text-emerald-600" /> ارسال رایگان برای تمامی سفارش‌های این فروشگاه
				</p>
			</aside>
		</div>
	{/if}
</div>
