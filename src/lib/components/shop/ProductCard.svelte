<script lang="ts">
	import { Star, ShoppingCart, Truck, Heart, GitCompareArrows } from '@lucide/svelte';
	import type { ProductListItem } from '#lib/types.js';
	import { getCategoryIcon } from '#lib/icons.js';
	import { cart } from '#lib/stores/cart.svelte.js';
	import { wishlist } from '#lib/stores/wishlist.svelte.js';
	import { compare } from '#lib/stores/compare.svelte.js';
	import { formatPrice, discountPercent, toFa } from '#lib/utils.js';

	let { product }: { product: ProductListItem } = $props();

	const Icon = $derived(getCategoryIcon(product.categoryIcon));
	const discount = $derived(discountPercent(product.price, product.oldPrice));
	const inWishlist = $derived(wishlist.has(product.id));
	const inCompare = $derived(compare.has(product.id));
</script>

<article
	class="group relative flex flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white transition-shadow duration-200 hover:shadow-soft dark:border-slate-800 dark:bg-[#161922]"
>
	<!-- دکمه‌های سریع علاقه‌مندی و مقایسه -->
	<div class="absolute top-2.5 inset-e-2.5 z-10 flex flex-col gap-1.5">
		<button
			type="button"
			onclick={() => wishlist.toggle(product)}
			class="grid size-8 place-items-center rounded-lg border bg-white/95 transition dark:bg-slate-900/90 {inWishlist
				? 'border-brand-200 text-brand-500'
				: 'border-slate-200 text-slate-400 hover:text-brand-500 dark:border-slate-700'}"
			aria-label="افزودن به علاقه‌مندی‌ها"
			title="علاقه‌مندی"
		>
			<Heart class="size-4 {inWishlist ? 'fill-brand-500' : ''}" />
		</button>
		<button
			type="button"
			onclick={() =>
				compare.toggle({
					id: product.id,
					slug: product.slug,
					name: product.name,
					brand: product.brand,
					price: product.price,
					image: product.image,
					categoryIcon: product.categoryIcon
				})}
			class="grid size-8 place-items-center rounded-lg border bg-white/95 transition dark:bg-slate-900/90 {inCompare
				? 'border-sky-300 text-sky-600'
				: 'border-slate-200 text-slate-400 hover:text-sky-600 dark:border-slate-700'}"
			aria-label="افزودن به مقایسه"
			title="مقایسه"
		>
			<GitCompareArrows class="size-4" />
		</button>
	</div>

	<a href="/products/{product.slug}" class="flex flex-1 flex-col">
		<!-- تصویر محصول -->
		<div class="relative grid aspect-square place-items-center bg-slate-50/80 p-4 dark:bg-slate-800/40">
			{#if product.image}
				<img
					src={product.image}
					alt={product.name}
					loading="lazy"
					class="size-full object-contain transition-transform duration-300 group-hover:scale-105"
				/>
			{:else}
				<Icon
					class="size-20 text-slate-300 transition-transform duration-300 group-hover:scale-105 group-hover:text-brand-500 dark:text-slate-600"
					strokeWidth={1.3}
				/>
			{/if}

			{#if discount > 0}
				<span
					class="absolute top-2.5 inset-s-2.5 rounded-full bg-brand-500 px-2 py-0.5 text-[11px] font-bold text-white"
				>
					{toFa(discount)}٪
				</span>
			{/if}
			{#if product.badge}
				<span
					class="absolute bottom-2.5 inset-s-2.5 rounded-md border border-slate-200 bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200"
				>
					{product.badge}
				</span>
			{/if}
		</div>

		<!-- مشخصات کارت -->
		<div class="flex flex-1 flex-col p-3.5">
			<div class="flex items-center justify-between gap-2 text-[11px] text-slate-400">
				<span class="font-semibold text-slate-500 dark:text-slate-400">{product.brand}</span>
				{#if product.stock > 0}
					<span class="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
						<Truck class="size-3" /> ارسال سریع
					</span>
				{/if}
			</div>

			<h3 class="mt-1.5 line-clamp-2 min-h-[2.6rem] text-[13px] leading-[1.3rem] font-semibold text-slate-800 group-hover:text-brand-600 dark:text-slate-100 dark:group-hover:text-brand-400">
				{product.name}
			</h3>

			<div class="mt-2 flex items-center justify-between gap-2 text-xs">
				{#if product.stock > 0 && product.stock <= 5}
					<span class="text-[11px] font-medium text-brand-600 dark:text-brand-400">
						تنها {toFa(product.stock)} عدد باقی مانده
					</span>
				{:else if product.stock === 0}
					<span class="text-[11px] font-medium text-slate-400">ناموجود</span>
				{:else}
					<span></span>
				{/if}

				{#if product.rating > 0}
					<div class="flex items-center gap-1 text-[11px] text-slate-500">
						<span class="font-bold text-slate-700 dark:text-slate-200">{toFa(product.rating)}</span>
						<Star class="size-3.5 fill-amber-400 text-amber-400" />
					</div>
				{/if}
			</div>
		</div>
	</a>

	<!-- قیمت و افزودن به سبد -->
	<div class="mt-auto flex items-end justify-between gap-2 border-t border-slate-100 px-3.5 py-3 dark:border-slate-800/80">
		<div>
			{#if product.oldPrice}
				<p class="text-[11px] text-slate-400 line-through">{formatPrice(product.oldPrice)}</p>
			{/if}
			<p class="text-sm font-extrabold text-slate-900 sm:text-[15px] dark:text-white">
				{formatPrice(product.price)}
				<span class="text-[11px] font-medium text-slate-500 dark:text-slate-400">تومان</span>
			</p>
		</div>

		<button
			onclick={() => cart.add(product)}
			disabled={product.stock <= 0}
			class="grid size-9 shrink-0 place-items-center rounded-lg border border-brand-200 bg-brand-50 text-brand-600 transition hover:border-brand-500 hover:bg-brand-500 hover:text-white active:scale-95 disabled:pointer-events-none disabled:opacity-40 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-300 dark:hover:bg-brand-500 dark:hover:text-white"
			aria-label="افزودن به سبد خرید"
			title="افزودن به سبد خرید"
		>
			<ShoppingCart class="size-4" />
		</button>
	</div>
</article>
