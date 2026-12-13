<script lang="ts">
	import { Star, ShoppingCart, Minus, Plus, Truck, ShieldCheck, RotateCcw, Check } from '@lucide/svelte';
	import type { PageProps } from './$types';
	import Breadcrumb from '#lib/components/ui/Breadcrumb.svelte';
	import ProductCard from '#lib/components/shop/ProductCard.svelte';
	import { getCategoryIcon } from '#lib/icons.js';
	import { formatPrice, discountPercent, toFa } from '#lib/utils.js';
    import { cart } from '#lib/stores/cart.svelte.js';
	import { page } from '$app/state';

	let { data }: PageProps = $props();

	const p = $derived(data.product);
	const Icon = $derived(getCategoryIcon(data.category.icon));
	const discount = $derived(discountPercent(p.price, p.oldPrice));
	const specs = $derived(Object.entries(p.specs));
	const inStock = $derived(p.stock > 0);
	const maxQty = $derived(Math.max(1, Math.min(p.stock, 10)));
	const ogImage = $derived(p.images[0] ? page.url.origin + p.images[0] : null);

	const jsonLd = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'Product',
			name: p.name,
			description: p.description || p.name,
			sku: String(p.id),
			brand: { '@type': 'Brand', name: p.brand },
			image: p.images.map((i) => page.url.origin + i),
			...(p.reviewsCount > 0 && {
				aggregateRating: { '@type': 'AggregateRating', ratingValue: p.rating, reviewCount: p.reviewsCount }
			}),
			offers: {
				'@type': 'Offer',
				url: page.url.href,
				priceCurrency: 'IRR',
				price: p.price * 10,
				availability: p.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock'
			}
		}).replace(/</g, '\\u003c')
	);

	let qty = $state(1);
	let activeImage = $state(0);
    function addToCart() {
	cart.add(
		{
			id: p.id,
			slug: p.slug,
			name: p.name,
			brand: p.brand,
			price: p.price,
			oldPrice: p.oldPrice,
			stock: p.stock,
			categoryIcon: data.category.icon
		},
		qty
	);
}

	// با رفتن به محصول دیگر (مثلاً از محصولات مرتبط) مقادیر ریست شود
	$effect(() => {
		p.id;
		qty = 1;
		activeImage = 0;
	});

	const perks = [
		{ icon: Truck, text: 'ارسال سریع به سراسر کشور' },
		{ icon: ShieldCheck, text: 'ضمانت اصالت و سلامت فیزیکی کالا' },
		{ icon: RotateCcw, text: '۷ روز مهلت بازگشت کالا' }
	];
</script>

<svelte:head>
	<title>{p.name} | تک‌نووا</title>
	<meta name="description" content={p.description || p.name} />
	<link rel="canonical" href={page.url.origin + page.url.pathname} />
	<meta property="og:type" content="product" />
	<meta property="og:title" content={p.name} />
	<meta property="og:description" content={p.description || p.name} />
	{#if ogImage}<meta property="og:image" content={ogImage} />{/if}
	<meta name="twitter:card" content={ogImage ? 'summary_large_image' : 'summary'} />
	{@html '<script type="application/ld+json">' + jsonLd + '</script>'}
</svelte:head>

<div class="container-page py-8">
	<Breadcrumb
		items={[
			{ label: 'خانه', href: '/' },
			{ label: 'محصولات', href: '/products' },
			{ label: data.category.name, href: `/products?category=${data.category.slug}` },
			{ label: p.brand }
		]}
	/>

	<div class="grid gap-10 lg:grid-cols-2">
		<!-- گالری -->
		<div>
			<div class="relative grid aspect-square place-items-center overflow-hidden rounded-3xl border border-slate-200/80 bg-linear-to-br from-brand-50 via-white to-accent-400/10 dark:border-slate-800 dark:from-brand-500/10 dark:via-slate-900 dark:to-accent-500/10">
				{#if p.images.length}
					<img src={p.images[activeImage]} alt={p.name} class="size-full object-contain p-6" />
				{:else}
					<Icon class="size-40 text-brand-400" strokeWidth={1} />
				{/if}
				{#if discount > 0}
					<span class="absolute top-4 inset-s-4 rounded-xl bg-spark-500 px-3 py-1.5 text-sm font-bold text-white">{toFa(discount)}٪ تخفیف</span>
				{/if}
			</div>

			{#if p.images.length > 1}
				<div class="mt-4 flex gap-3">
					{#each p.images as img, i}
						<button
							onclick={() => (activeImage = i)}
							class="size-20 overflow-hidden rounded-xl border-2 bg-white p-1 transition {activeImage === i ? 'border-brand-500' : 'border-slate-200 dark:border-slate-700'}"
						>
							<img src={img} alt="" class="size-full object-contain" />
						</button>
					{/each}
				</div>
			{/if}
		</div>

		<!-- اطلاعات -->
		<div>
			<a href="/products?brand={encodeURIComponent(p.brand)}" class="text-sm font-semibold text-brand-600 hover:underline">{p.brand}</a>
			<h1 class="mt-2 text-2xl leading-10 font-extrabold sm:text-3xl">{p.name}</h1>

			<div class="mt-3 flex flex-wrap items-center gap-3 text-sm">
				<span class="inline-flex items-center gap-1 font-semibold">
					<Star class="size-4 fill-amber-400 text-amber-400" /> {toFa(p.rating)}
				</span>
				<span class="text-slate-400">({toFa(p.reviewsCount)} نظر)</span>
				{#if p.badge}
					<span class="rounded-lg bg-brand-50 px-2 py-1 text-xs font-semibold text-brand-700 dark:bg-brand-500/15 dark:text-brand-200">{p.badge}</span>
				{/if}
			</div>

			<p class="mt-5 leading-8 text-slate-600 dark:text-slate-300">{p.description}</p>

			<div class="mt-6 rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
				<div class="flex items-end justify-between gap-4">
					<div>
						{#if p.oldPrice}
							<p class="text-sm text-slate-400 line-through">{formatPrice(p.oldPrice)} تومان</p>
						{/if}
						<p class="text-3xl font-extrabold">
							{formatPrice(p.price)} <span class="text-base font-medium text-slate-400">تومان</span>
						</p>
					</div>
					<p class="flex items-center gap-1.5 text-sm font-semibold {inStock ? (p.stock <= 5 ? 'text-amber-600' : 'text-emerald-600') : 'text-spark-600'}">
						{#if inStock}<Check class="size-4" />{/if}
						{#if !inStock}
							ناموجود
						{:else if p.stock <= 5}
							تنها {toFa(p.stock)} عدد باقی مانده
						{:else}
							موجود در انبار
						{/if}
					</p>
				</div>

				<div class="mt-5 flex flex-wrap items-center gap-3">
					<div class="inline-flex h-12 items-center rounded-xl border border-slate-200 dark:border-slate-700">
						<button onclick={() => (qty = Math.min(maxQty, qty + 1))} disabled={!inStock || qty >= maxQty} class="grid size-12 place-items-center disabled:opacity-40" aria-label="افزایش">
							<Plus class="size-4" />
						</button>
						<span class="w-8 text-center font-bold">{toFa(qty)}</span>
						<button onclick={() => (qty = Math.max(1, qty - 1))} disabled={!inStock || qty <= 1} class="grid size-12 place-items-center disabled:opacity-40" aria-label="کاهش">
							<Minus class="size-4" />
						</button>
					</div>

					<button
	                    onclick={addToCart}
	                    disabled={!inStock}>
						<ShoppingCart class="size-5" /> افزودن به سبد خرید
					</button>
				</div>
			</div>

			<ul class="mt-5 space-y-2.5">
				{#each perks as perk}
					<li class="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-300">
						<perk.icon class="size-5 text-brand-500" /> {perk.text}
					</li>
				{/each}
			</ul>
		</div>
	</div>

	<!-- مشخصات فنی -->
	{#if specs.length}
		<section class="mt-14">
			<h2 class="mb-5 text-xl font-extrabold">مشخصات فنی</h2>
			<dl class="overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900">
				{#each specs as [key, value], i}
					<div class="grid grid-cols-3 gap-4 px-5 py-4 text-sm {i % 2 === 0 ? 'bg-slate-50/70 dark:bg-slate-800/40' : ''}">
						<dt class="font-semibold text-slate-500">{key}</dt>
						<dd class="col-span-2">{value}</dd>
					</div>
				{/each}
			</dl>
		</section>
	{/if}

	<!-- محصولات مرتبط -->
	{#if data.related.length}
		<section class="mt-16">
			<h2 class="mb-6 text-xl font-extrabold">محصولات مرتبط</h2>
			<div class="grid grid-cols-2 gap-4 lg:grid-cols-4">
				{#each data.related as product (product.id)}
					<ProductCard {product} />
				{/each}
			</div>
		</section>
	{/if}
</div>