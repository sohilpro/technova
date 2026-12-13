<script lang="ts">
	import {
		Star,
		ShoppingCart,
		Minus,
		Plus,
		Truck,
		ShieldCheck,
		RotateCcw,
		Check,
		Store,
		Heart,
		GitCompareArrows,
		MessageSquare
	} from '@lucide/svelte';
	import type { PageProps } from './$types';
	import Breadcrumb from '#lib/components/ui/Breadcrumb.svelte';
	import ProductCard from '#lib/components/shop/ProductCard.svelte';
	import { getCategoryIcon } from '#lib/icons.js';
	import { formatPrice, discountPercent, toFa } from '#lib/utils.js';
	import { cart } from '#lib/stores/cart.svelte.js';
	import { wishlist } from '#lib/stores/wishlist.svelte.js';
	import { compare } from '#lib/stores/compare.svelte.js';
	import { page } from '$app/state';

	let { data }: PageProps = $props();

	const p = $derived(data.product);
	const Icon = $derived(getCategoryIcon(data.category.icon));
	const discount = $derived(discountPercent(p.price, p.oldPrice));
	const specs = $derived(Object.entries(p.specs));
	const inStock = $derived(p.stock > 0);
	const maxQty = $derived(Math.max(1, Math.min(p.stock, 10)));
	const ogImage = $derived(p.images[0] ? page.url.origin + p.images[0] : null);
	const inWishlist = $derived(wishlist.has(p.id));
	const inCompare = $derived(compare.has(p.id));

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
	let activeTab = $state<'desc' | 'specs' | 'reviews'>('specs');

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

	function toggleWishlist() {
		wishlist.toggle({
			id: p.id,
			slug: p.slug,
			name: p.name,
			brand: p.brand,
			price: p.price,
			oldPrice: p.oldPrice,
			rating: p.rating,
			reviewsCount: p.reviewsCount,
			badge: p.badge,
			stock: p.stock,
			image: p.images[0] ?? null,
			categorySlug: data.category.slug,
			categoryIcon: data.category.icon
		});
	}

	function toggleCompare() {
		compare.toggle({
			id: p.id,
			slug: p.slug,
			name: p.name,
			brand: p.brand,
			price: p.price,
			image: p.images[0] ?? null,
			categoryIcon: data.category.icon
		});
	}

	$effect(() => {
		p.id;
		qty = 1;
		activeImage = 0;
		activeTab = specs.length ? 'specs' : 'desc';
	});

	const perks = [
		{ icon: Truck, text: 'ارسال رایگان به سراسر کشور' },
		{ icon: ShieldCheck, text: 'ضمانت اصالت و گارانتی ۱۸ ماهه شرکتی' },
		{ icon: RotateCcw, text: '۷ روز مهلت تست و بازگشت کالا' }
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

<div class="container-page py-6 pb-24 lg:pb-10">
	<Breadcrumb
		items={[
			{ label: 'خانه', href: '/' },
			{ label: 'محصولات', href: '/products' },
			{ label: data.category.name, href: `/products?category=${data.category.slug}` },
			{ label: p.name }
		]}
	/>

	<!-- باکس اصلی محصول: ۳ ستونه در دسکتاپ -->
	<div class="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-[#161922]">
		<div class="grid gap-8 lg:grid-cols-12">
			<!-- ۱. گالری تصویر -->
			<div class="lg:col-span-4">
				<div class="relative grid aspect-square place-items-center overflow-hidden rounded-xl border border-slate-100 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-slate-800/40">
					{#if p.images.length}
						<img src={p.images[activeImage]} alt={p.name} class="size-full object-contain" />
					{:else}
						<Icon class="size-36 text-slate-300 dark:text-slate-600" strokeWidth={1.1} />
					{/if}
					{#if discount > 0}
						<span class="absolute top-3 inset-s-3 rounded-full bg-brand-500 px-2.5 py-1 text-xs font-bold text-white">
							{toFa(discount)}٪ تخفیف
						</span>
					{/if}
				</div>

				{#if p.images.length > 1}
					<div class="mt-3 flex flex-wrap gap-2">
						{#each p.images as img, i}
							<button
								onclick={() => (activeImage = i)}
								class="size-16 overflow-hidden rounded-lg border-2 bg-white p-1 transition {activeImage === i
									? 'border-brand-500'
									: 'border-slate-200 hover:border-slate-300 dark:border-slate-700'}"
							>
								<img src={img} alt="" class="size-full object-contain" />
							</button>
						{/each}
					</div>
				{/if}

				<!-- دکمه‌های علاقه‌مندی و مقایسه -->
				<div class="mt-4 flex gap-2">
					<button
						type="button"
						onclick={toggleWishlist}
						class="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border text-xs font-bold transition {inWishlist
							? 'border-brand-200 bg-brand-50 text-brand-600 dark:border-brand-500/30 dark:bg-brand-500/15 dark:text-brand-300'
							: 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'}"
					>
						<Heart class="size-4 {inWishlist ? 'fill-brand-500' : ''}" />
						{inWishlist ? 'در علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی'}
					</button>
					<button
						type="button"
						onclick={toggleCompare}
						class="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border text-xs font-bold transition {inCompare
							? 'border-sky-300 bg-sky-50 text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-300'
							: 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'}"
					>
						<GitCompareArrows class="size-4" />
						{inCompare ? 'در لیست مقایسه' : 'مقایسه کالا'}
					</button>
				</div>
			</div>

			<!-- ۲. اطلاعات و ویژگی‌ها -->
			<div class="lg:col-span-5">
				<div class="flex flex-wrap items-center gap-2 text-xs">
					<a href="/products?category={data.category.slug}" class="font-semibold text-sky-600 hover:underline dark:text-sky-400">
						{data.category.name}
					</a>
					<span class="text-slate-300 dark:text-slate-600">/</span>
					<a href="/products?brand={encodeURIComponent(p.brand)}" class="font-bold text-sky-600 hover:underline dark:text-sky-400">
						{p.brand}
					</a>
					{#if p.badge}
						<span class="ms-auto rounded-md bg-brand-50 px-2.5 py-0.5 font-bold text-brand-600 dark:bg-brand-500/15 dark:text-brand-300">
							{p.badge}
						</span>
					{/if}
				</div>

				<h1 class="mt-2.5 text-xl leading-8 font-extrabold text-slate-900 sm:text-2xl dark:text-white">
					{p.name}
				</h1>

				<div class="mt-3 flex flex-wrap items-center gap-3 border-b border-slate-100 pb-4 text-xs dark:border-slate-800">
					<span class="inline-flex items-center gap-1 font-bold text-slate-800 dark:text-slate-100">
						<Star class="size-4 fill-amber-400 text-amber-400" />
						{toFa(p.rating)}
					</span>
					<span class="text-slate-400">از مجموع {toFa(p.reviewsCount)} دیدگاه کاربران</span>
				</div>

				<p class="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{p.description}</p>

				{#if specs.length}
					<div class="mt-6">
						<h2 class="mb-3 text-sm font-extrabold text-slate-900 dark:text-white">ویژگی‌های کلیدی</h2>
						<div class="grid grid-cols-2 gap-2.5">
							{#each specs.slice(0, 4) as [key, value]}
								<div class="rounded-lg bg-slate-50 p-3 dark:bg-slate-800/60">
									<p class="text-[11px] text-slate-400">{key}</p>
									<p class="mt-0.5 truncate text-xs font-bold text-slate-800 dark:text-slate-100">{value}</p>
								</div>
							{/each}
						</div>
					</div>
				{/if}

				<ul class="mt-6 space-y-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
					{#each perks as perk}
						<li class="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300">
							<perk.icon class="size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
							{perk.text}
						</li>
					{/each}
				</ul>
			</div>

			<!-- ۳. باکس فروشنده و خرید -->
			<div class="lg:col-span-3">
				<div class="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/40">
					<div class="flex items-center gap-2.5 border-b border-slate-200 pb-3.5 dark:border-slate-700">
						<Store class="size-5 text-slate-500" />
						<div>
							<p class="text-xs font-bold text-slate-800 dark:text-slate-100">فروشنده: تک‌نووا</p>
							<p class="text-[11px] text-emerald-600 dark:text-emerald-400">عملکرد عالی | تضمین اصالت</p>
						</div>
					</div>

					<div class="border-b border-slate-200 py-3.5 text-xs dark:border-slate-700">
						<p class="flex items-center gap-1.5 font-bold {inStock ? (p.stock <= 5 ? 'text-brand-600' : 'text-emerald-600') : 'text-slate-400'}">
							{#if inStock}<Check class="size-4" />{/if}
							{#if !inStock}
								ناموجود در انبار
							{:else if p.stock <= 5}
								تنها {toFa(p.stock)} عدد در انبار باقی مانده
							{:else}
								موجود در انبار تک‌نووا
							{/if}
						</p>
						{#if inStock}
							<p class="mt-1.5 flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
								<Truck class="size-4 text-sky-600" /> ارسال سریع و رایگان
							</p>
						{/if}
					</div>

					<div class="pt-4">
						<div class="flex items-center justify-between">
							<span class="text-xs text-slate-500">قیمت مصرف‌کننده</span>
							{#if discount > 0}
								<span class="rounded-full bg-brand-500 px-2 py-0.5 text-[11px] font-bold text-white">
									{toFa(discount)}٪
								</span>
							{/if}
						</div>

						<div class="mt-1 text-end">
							{#if p.oldPrice}
								<p class="text-xs text-slate-400 line-through">{formatPrice(p.oldPrice)} تومان</p>
							{/if}
							<p class="text-2xl font-black text-slate-900 dark:text-white">
								{formatPrice(p.price)}
								<span class="text-xs font-semibold text-slate-500">تومان</span>
							</p>
						</div>

						<div class="mt-4 flex items-center justify-between rounded-lg border border-slate-200 bg-white px-2 dark:border-slate-700 dark:bg-slate-900">
							<button
								onclick={() => (qty = Math.min(maxQty, qty + 1))}
								disabled={!inStock || qty >= maxQty}
								class="grid size-10 place-items-center text-slate-600 disabled:opacity-40 dark:text-slate-300"
								aria-label="افزایش"
							>
								<Plus class="size-4" />
							</button>
							<span class="text-sm font-bold">{toFa(qty)}</span>
							<button
								onclick={() => (qty = Math.max(1, qty - 1))}
								disabled={!inStock || qty <= 1}
								class="grid size-10 place-items-center text-slate-600 disabled:opacity-40 dark:text-slate-300"
								aria-label="کاهش"
							>
								<Minus class="size-4" />
							</button>
						</div>

						<button
							onclick={addToCart}
							disabled={!inStock}
							class="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-500 text-sm font-bold text-white transition hover:bg-brand-600 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50"
						>
							<ShoppingCart class="size-5" />
							{inStock ? 'افزودن به سبد خرید' : 'ناموجود'}
						</button>
					</div>
				</div>
			</div>
		</div>
	</div>

	<!-- تب‌های اطلاعات محصول: معرفی، مشخصات فنی و دیدگاه‌ها -->
	<section class="mt-8 rounded-2xl border border-slate-200/90 bg-white dark:border-slate-800 dark:bg-[#161922]">
		<div class="no-scrollbar flex gap-1 overflow-x-auto border-b border-slate-100 px-4 pt-2 dark:border-slate-800">
			<button
				type="button"
				onclick={() => (activeTab = 'specs')}
				class="border-b-2 px-4 py-3 text-sm font-bold whitespace-nowrap transition {activeTab === 'specs'
					? 'border-brand-500 text-brand-600 dark:text-brand-400'
					: 'border-transparent text-slate-500 hover:text-slate-800'}"
			>
				مشخصات فنی
			</button>
			<button
				type="button"
				onclick={() => (activeTab = 'desc')}
				class="border-b-2 px-4 py-3 text-sm font-bold whitespace-nowrap transition {activeTab === 'desc'
					? 'border-brand-500 text-brand-600 dark:text-brand-400'
					: 'border-transparent text-slate-500 hover:text-slate-800'}"
			>
				معرفی و بررسی
			</button>
			<button
				type="button"
				onclick={() => (activeTab = 'reviews')}
				class="border-b-2 px-4 py-3 text-sm font-bold whitespace-nowrap transition {activeTab === 'reviews'
					? 'border-brand-500 text-brand-600 dark:text-brand-400'
					: 'border-transparent text-slate-500 hover:text-slate-800'}"
			>
				امتیاز و دیدگاه‌ها ({toFa(p.reviewsCount)})
			</button>
		</div>

		<div class="p-5 sm:p-7">
			{#if activeTab === 'specs'}
				{#if specs.length}
					<dl class="divide-y divide-slate-100 dark:divide-slate-800">
						{#each specs as [key, value]}
							<div class="grid gap-2 py-3.5 text-sm sm:grid-cols-4">
								<dt class="font-semibold text-slate-500 dark:text-slate-400">{key}</dt>
								<dd class="font-medium text-slate-800 sm:col-span-3 dark:text-slate-100">{value}</dd>
							</div>
						{/each}
					</dl>
				{:else}
					<p class="py-6 text-center text-sm text-slate-400">مشخصات فنی تکمیلی برای این کالا ثبت نشده است.</p>
				{/if}
			{:else if activeTab === 'desc'}
				<div class="max-w-3xl text-sm leading-8 text-slate-600 dark:text-slate-300">
					{p.description || 'توضیحات تکمیلی برای این محصول به‌زودی اضافه می‌شود.'}
				</div>
			{:else}
				<div class="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-slate-50 p-5 dark:bg-slate-800/40">
					<div class="flex items-center gap-4">
						<div class="text-center">
							<p class="text-3xl font-black text-slate-900 dark:text-white">{toFa(p.rating)}</p>
							<p class="text-xs text-slate-400">از {toFa(5)}</p>
						</div>
						<div>
							<div class="flex items-center gap-1">
								{#each [1, 2, 3, 4, 5] as star}
									<Star class="size-4 {star <= Math.round(p.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}" />
								{/each}
							</div>
							<p class="mt-1 text-xs text-slate-500">بر اساس {toFa(p.reviewsCount)} امتیاز ثبت‌شده خریداران</p>
						</div>
					</div>
					<div class="flex items-center gap-2 text-xs text-slate-500">
						<MessageSquare class="size-4 text-slate-400" />
						امکان ثبت دیدگاه جدید پس از خرید کالا فعال می‌شود.
					</div>
				</div>
			{/if}
		</div>
	</section>

	<!-- محصولات مرتبط -->
	{#if data.related.length}
		<section class="mt-10">
			<h2 class="mb-5 text-lg font-extrabold text-slate-900 dark:text-white">محصولات مشابه و مرتبط</h2>
			<div class="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
				{#each data.related as product (product.id)}
					<ProductCard {product} />
				{/each}
			</div>
		</section>
	{/if}
</div>

<!-- نوار خرید چسبان در موبایل -->
<div class="fixed inset-x-0 bottom-15 z-30 flex items-center justify-between gap-4 border-t border-slate-200 bg-white px-4 py-2.5 shadow-lg lg:hidden dark:border-slate-800 dark:bg-[#14171f]">
	<button
		onclick={addToCart}
		disabled={!inStock}
		class="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-brand-500 text-xs font-bold text-white transition hover:bg-brand-600 disabled:opacity-50"
	>
		<ShoppingCart class="size-4" />
		{inStock ? 'افزودن به سبد خرید' : 'ناموجود'}
	</button>
	<div class="text-end">
		{#if p.oldPrice}
			<p class="text-[10px] text-slate-400 line-through">{formatPrice(p.oldPrice)}</p>
		{/if}
		<p class="text-sm font-black text-slate-900 dark:text-white">
			{formatPrice(p.price)} <span class="text-[10px] font-normal text-slate-500">تومان</span>
		</p>
	</div>
</div>
