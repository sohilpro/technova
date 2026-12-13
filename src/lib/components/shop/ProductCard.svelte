<script lang="ts">
	import { Star, ShoppingCart } from '@lucide/svelte';
	import type { ProductListItem } from '#lib/types.js';
	import { getCategoryIcon } from '#lib/icons.js';
	import { cart } from '#lib/stores/cart.svelte.js';
	import { formatPrice, discountPercent, toFa } from '#lib/utils.js';

	let { product }: { product: ProductListItem } = $props();

	const Icon = $derived(getCategoryIcon(product.categoryIcon));
	const discount = $derived(discountPercent(product.price, product.oldPrice));
</script>

<article
	class="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900"
>
	<a href="/products/{product.slug}" class="block">
		<!-- جای تصویر محصول (در فازهای بعد با تصویر واقعی جایگزین می‌شود) -->
		<div class="relative grid aspect-square place-items-center bg-linear-to-br from-brand-50 via-white to-accent-400/10 dark:from-brand-500/10 dark:via-slate-900 dark:to-accent-500/10">
			{#if product.image}
				<img
					src={product.image}
					alt={product.name}
					loading="lazy"
					class="size-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
				/>
			{:else}
				<Icon class="size-20 text-brand-400 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6" strokeWidth={1.2} />
			{/if}

			{#if discount > 0}
				<span class="absolute top-3 inset-s-3 rounded-lg bg-spark-500 px-2 py-1 text-xs font-bold text-white">
					{toFa(discount)}٪
				</span>
			{/if}
			{#if product.badge}
				<span class="absolute top-3 inset-e-3 rounded-lg bg-white/90 px-2 py-1 text-xs font-semibold text-brand-700 shadow-sm backdrop-blur dark:bg-slate-800/90 dark:text-brand-200">
					{product.badge}
				</span>
			{/if}
		</div>

		<div class="p-4">
			<p class="text-xs font-medium text-slate-400">{product.brand}</p>
			<h3 class="mt-1 line-clamp-2 h-12 text-sm leading-6 font-semibold">{product.name}</h3>

			<div class="mt-2 flex items-center gap-1 text-xs text-slate-500">
				<Star class="size-3.5 fill-amber-400 text-amber-400" />
				<span class="font-semibold">{toFa(product.rating)}</span>
				<span class="text-slate-400">({toFa(product.reviewsCount)} نظر)</span>
			</div>
		</div>
	</a>

	<div class="mt-auto flex items-end justify-between gap-2 px-4 pb-4">
		<div>
			{#if product.oldPrice}
				<p class="text-xs text-slate-400 line-through">{formatPrice(product.oldPrice)}</p>
			{/if}
			<p class="font-extrabold">
				{formatPrice(product.price)}
				<span class="text-xs font-medium text-slate-400">تومان</span>
			</p>
		</div>
		<button
			onclick={() => cart.add(product)}
			disabled={product.stock <= 0}
			class="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 transition hover:gradient-brand hover:text-white active:scale-90 disabled:pointer-events-none disabled:opacity-40 dark:bg-brand-500/15 dark:text-brand-200"
			aria-label="افزودن به سبد خرید"
		>
			<ShoppingCart class="size-5" />
		</button>
	</div>
</article>