<script lang="ts">
	import { Minus, Plus, Trash2, ShoppingCart, ArrowLeft, ShieldCheck } from '@lucide/svelte';
	import Breadcrumb from '#lib/components/ui/Breadcrumb.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import { cart } from '#lib/stores/cart.svelte.js';
	import { getCategoryIcon } from '#lib/icons.js';
	import { formatPrice, toFa } from '#lib/utils.js';
</script>

<svelte:head>
	<title>سبد خرید | تک‌نووا</title>
</svelte:head>

<div class="container-page py-8">
	<Breadcrumb items={[{ label: 'خانه', href: '/' }, { label: 'سبد خرید' }]} />

	{#if !cart.ready}
		<div class="min-h-[40vh]"></div>
	{:else if cart.items.length === 0}
		<div class="grid place-items-center rounded-3xl border border-dashed border-slate-300 px-6 py-24 text-center dark:border-slate-700">
			<ShoppingCart class="size-16 text-slate-300" strokeWidth={1.2} />
			<h1 class="mt-5 text-xl font-bold">سبد خریدت خالی است</h1>
			<p class="mt-1 text-sm text-slate-500">چند محصول جذاب به سبدت اضافه کن.</p>
			<div class="mt-6"><Button href="/products">مشاهده محصولات</Button></div>
		</div>
	{:else}
		<h1 class="mb-6 text-2xl font-extrabold">سبد خرید <span class="text-base font-medium text-slate-400">({toFa(cart.count)} کالا)</span></h1>

		<div class="grid gap-6 lg:grid-cols-[1fr_22rem]">
			<ul class="space-y-3">
				{#each cart.items as item (item.id)}
					{@const Icon = getCategoryIcon(item.categoryIcon)}
					<li class="flex gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
						<a href="/products/{item.slug}" class="grid size-24 shrink-0 place-items-center rounded-xl bg-linear-to-br from-brand-50 to-accent-400/10 dark:from-brand-500/10 dark:to-accent-500/10">
							<Icon class="size-10 text-brand-400" strokeWidth={1.3} />
						</a>

						<div class="flex min-w-0 flex-1 flex-col">
							<p class="text-xs text-slate-400">{item.brand}</p>
							<a href="/products/{item.slug}" class="line-clamp-2 text-sm leading-6 font-semibold hover:text-brand-600">{item.name}</a>

							<div class="mt-auto flex flex-wrap items-end justify-between gap-3 pt-3">
								<div class="inline-flex h-10 items-center rounded-xl border border-slate-200 dark:border-slate-700">
									<button onclick={() => cart.setQty(item.id, item.quantity + 1)} disabled={item.quantity >= cart.limit(item)} class="grid size-10 place-items-center disabled:opacity-40" aria-label="افزایش">
										<Plus class="size-4" />
									</button>
									<span class="w-7 text-center text-sm font-bold">{toFa(item.quantity)}</span>
									<button onclick={() => cart.setQty(item.id, item.quantity - 1)} disabled={item.quantity <= 1} class="grid size-10 place-items-center disabled:opacity-40" aria-label="کاهش">
										<Minus class="size-4" />
									</button>
								</div>

								<div class="flex items-center gap-3">
									<p class="font-extrabold">
										{formatPrice(item.price * item.quantity)}
										<span class="text-xs font-medium text-slate-400">تومان</span>
									</p>
									<button onclick={() => cart.remove(item.id)} class="grid size-9 place-items-center rounded-lg text-slate-400 transition hover:bg-spark-500/10 hover:text-spark-600" aria-label="حذف از سبد">
										<Trash2 class="size-4" />
									</button>
								</div>
							</div>
						</div>
					</li>
				{/each}
			</ul>

			<aside class="h-fit rounded-2xl border border-slate-200/80 bg-white p-5 lg:sticky lg:top-24 dark:border-slate-800 dark:bg-slate-900">
				<h2 class="mb-4 font-bold">خلاصه سفارش</h2>
				<dl class="space-y-3 text-sm">
					<div class="flex justify-between"><dt class="text-slate-500">جمع کالاها</dt><dd>{formatPrice(cart.subtotal)} تومان</dd></div>
					{#if cart.savings > 0}
						<div class="flex justify-between text-emerald-600"><dt>سود شما از تخفیف</dt><dd>{formatPrice(cart.savings)} تومان</dd></div>
					{/if}
					<div class="flex justify-between"><dt class="text-slate-500">هزینه ارسال</dt><dd class="text-emerald-600">رایگان</dd></div>
					<div class="flex justify-between border-t border-slate-200 pt-3 text-base font-extrabold dark:border-slate-700">
						<dt>مبلغ قابل پرداخت</dt><dd>{formatPrice(cart.subtotal)} تومان</dd>
					</div>
				</dl>
				<div class="mt-5"><Button href="/checkout" size="lg" class="w-full">ادامه و ثبت سفارش <ArrowLeft class="size-5" /></Button></div>
				<p class="mt-4 flex items-center gap-2 text-xs text-slate-500"><ShieldCheck class="size-4 text-brand-500" /> ضمانت اصالت و سلامت فیزیکی کالا</p>
			</aside>
		</div>
	{/if}
</div>