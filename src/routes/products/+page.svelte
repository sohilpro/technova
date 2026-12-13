<script lang="ts">
	import { SlidersHorizontal, SearchX, X, ArrowDownWideNarrow } from '@lucide/svelte';
	import { page } from '$app/state';
	import type { PageProps } from './$types';
	import ProductCard from '#lib/components/shop/ProductCard.svelte';
	import Pagination from '#lib/components/ui/Pagination.svelte';
	import Breadcrumb from '#lib/components/ui/Breadcrumb.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import { SORTS } from '#lib/listing.js';
	import { toFa } from '#lib/utils.js';

	let { data }: PageProps = $props();

	let filtersOpen = $state(false);

	const totalPages = $derived(Math.max(1, Math.ceil(data.total / data.pageSize)));
	const activeCategory = $derived(data.categories.find((c) => c.slug === data.params.category));
	const title = $derived(
		activeCategory
			? activeCategory.name
			: data.params.q
				? 'نتایج جستجو'
				: data.params.onSale
					? 'پیشنهادهای شگفت‌انگیز'
					: 'همه محصولات'
	);
	const hasFilters = $derived(
		!!(
			data.params.q ||
			data.params.category ||
			data.params.brands.length ||
			data.params.minPrice !== null ||
			data.params.maxPrice !== null ||
			data.params.inStock ||
			data.params.onSale
		)
	);

	function removeParam(key: string) {
		const u = new URL(page.url.href);
		u.searchParams.delete(key);
		u.searchParams.delete('page');
		return u.pathname + u.search;
	}

	function sortHref(sortKey: string) {
		const u = new URL(page.url.href);
		u.searchParams.set('sort', sortKey);
		u.searchParams.delete('page');
		return u.pathname + u.search;
	}

	function autoSubmit(e: Event & { currentTarget: HTMLFormElement }) {
		const t = e.target as HTMLInputElement;
		if (t.type === 'text' || t.type === 'search') return;
		e.currentTarget.requestSubmit();
	}

	const option =
		'flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800/60';
	const input =
		'h-9 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs outline-none transition focus:border-brand-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800';
</script>

<svelte:head>
	<title>{title} | تک‌نووا</title>
</svelte:head>

<div class="container-page py-6">
	<Breadcrumb
		items={[
			{ label: 'خانه', href: '/' },
			...(activeCategory
				? [{ label: 'محصولات', href: '/products' }, { label: activeCategory.name }]
				: [{ label: title }])
		]}
	/>

	<div class="grid gap-6 lg:grid-cols-[17rem_1fr]">
		<!-- پس‌زمینه تیره فیلتر موبایل -->
		{#if filtersOpen}
			<button
				type="button"
				onclick={() => (filtersOpen = false)}
				class="fixed inset-0 z-50 bg-black/50 lg:hidden"
				aria-label="بستن فیلترها"
			></button>
		{/if}

		<!-- سایدبار فیلترها (در موبایل به‌صورت Bottom Sheet و در دسکتاپ ستون کناری) -->
		<aside
			class={filtersOpen
				? 'no-scrollbar fixed inset-x-0 bottom-0 z-50 max-h-[85vh] overflow-y-auto rounded-t-2xl border-t border-slate-200 bg-white p-5 shadow-2xl lg:static lg:block lg:max-h-none lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none dark:border-slate-800 dark:bg-[#161922]'
				: 'hidden lg:block'}
		>
			<div class="mb-4 flex items-center justify-between border-b border-slate-100 pb-3 lg:hidden dark:border-slate-800">
				<span class="text-sm font-extrabold">فیلترهای پیشرفته</span>
				<button
					type="button"
					onclick={() => (filtersOpen = false)}
					class="grid size-8 place-items-center rounded-lg bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
					aria-label="بستن"
				>
					<X class="size-4" />
				</button>
			</div>

			<form
				id="filters"
				method="GET"
				class="space-y-5 rounded-xl border-slate-200/90 bg-white lg:sticky lg:top-28 lg:border lg:p-4 dark:border-slate-800 dark:bg-[#161922]"
				data-sveltekit-keepfocus
				data-sveltekit-noscroll
				onchange={autoSubmit}
			>
				<div class="hidden items-center justify-between border-b border-slate-100 pb-3 lg:flex dark:border-slate-800">
					<span class="text-sm font-extrabold text-slate-900 dark:text-white">فیلترها</span>
					{#if hasFilters}
						<a href="/products" class="text-xs font-semibold text-brand-600 hover:underline dark:text-brand-400">
							حذف فیلترها
						</a>
					{/if}
				</div>

				{#if data.params.q}
					<input type="hidden" name="q" value={data.params.q} />
				{/if}

				<fieldset>
					<legend class="mb-2.5 text-xs font-extrabold text-slate-800 dark:text-slate-200">دسته‌بندی</legend>
					<div class="space-y-0.5">
						<label class={option}>
							<input type="radio" name="category" value="" checked={!data.params.category} class="accent-brand-500" />
							<span class="flex-1">همه دسته‌ها</span>
						</label>
						{#each data.categories as c}
							<label class={option}>
								<input type="radio" name="category" value={c.slug} checked={data.params.category === c.slug} class="accent-brand-500" />
								<span class="flex-1">{c.name}</span>
								<span class="text-[11px] text-slate-400">{toFa(c.productCount)}</span>
							</label>
						{/each}
					</div>
				</fieldset>

				{#if data.brands.length}
					<fieldset class="border-t border-slate-100 pt-4 dark:border-slate-800">
						<legend class="mb-2.5 text-xs font-extrabold text-slate-800 dark:text-slate-200">برند</legend>
						<div class="no-scrollbar max-h-48 space-y-0.5 overflow-y-auto">
							{#each data.brands as b}
								<label class={option}>
									<input type="checkbox" name="brand" value={b.brand} checked={data.params.brands.includes(b.brand)} class="accent-brand-500" />
									<span class="flex-1">{b.brand}</span>
									<span class="text-[11px] text-slate-400">{toFa(b.count)}</span>
								</label>
							{/each}
						</div>
					</fieldset>
				{/if}

				<fieldset class="border-t border-slate-100 pt-4 dark:border-slate-800">
					<legend class="mb-2.5 text-xs font-extrabold text-slate-800 dark:text-slate-200">محدوده قیمت (تومان)</legend>
					<div class="flex items-center gap-2">
						<input type="text" inputmode="numeric" name="minPrice" dir="ltr" placeholder="از" value={data.params.minPrice ?? ''} class={input} />
						<span class="text-slate-400">–</span>
						<input type="text" inputmode="numeric" name="maxPrice" dir="ltr" placeholder="تا" value={data.params.maxPrice ?? ''} class={input} />
					</div>
				</fieldset>

				<fieldset class="space-y-1 border-t border-slate-100 pt-4 dark:border-slate-800">
					<label class={option}>
						<input type="checkbox" name="inStock" value="1" checked={data.params.inStock} class="accent-brand-500" />
						فقط کالاهای موجود
					</label>
					<label class={option}>
						<input type="checkbox" name="onSale" value="1" checked={data.params.onSale} class="accent-brand-500" />
						فقط کالاهای تخفیف‌دار
					</label>
				</fieldset>

				<div class="flex gap-2">
					<Button type="submit" size="sm" class="flex-1" onclick={() => (filtersOpen = false)}>اعمال فیلترها</Button>
					{#if hasFilters}
						<Button href="/products" variant="outline" size="sm" class="lg:hidden">حذف</Button>
					{/if}
				</div>
			</form>
		</aside>

		<!-- لیست محصولات -->
		<section class="min-w-0">
			<div class="mb-4 rounded-xl border border-slate-200/90 bg-white p-4 dark:border-slate-800 dark:bg-[#161922]">
				<div class="flex flex-wrap items-center justify-between gap-3">
					<div class="flex items-baseline gap-2.5">
						<h1 class="text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
							{title}{#if data.params.q}: «{data.params.q}»{/if}
						</h1>
						<span class="text-xs text-slate-400">({toFa(data.total)} کالا)</span>
					</div>

					<div class="flex items-center gap-2 lg:hidden">
						<button
							type="button"
							onclick={() => (filtersOpen = true)}
							class="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-bold dark:border-slate-700"
						>
							<SlidersHorizontal class="size-4 text-brand-500" /> فیلترها
						</button>
						<select
							name="sort"
							form="filters"
							value={data.params.sort}
							onchange={(e) => e.currentTarget.form?.requestSubmit()}
							class="h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium outline-none dark:border-slate-700 dark:bg-slate-900"
							aria-label="مرتب‌سازی"
						>
							{#each Object.entries(SORTS) as [key, label]}
								<option value={key}>{label}</option>
							{/each}
						</select>
					</div>
				</div>

				<div class="mt-3 hidden items-center gap-2 border-t border-slate-100 pt-3 text-xs lg:flex dark:border-slate-800">
					<span class="flex items-center gap-1 font-bold text-slate-700 dark:text-slate-300">
						<ArrowDownWideNarrow class="size-4 text-slate-400" /> مرتب‌سازی:
					</span>
					{#each Object.entries(SORTS) as [key, label]}
						<a
							href={sortHref(key)}
							class="rounded-md px-2.5 py-1 transition {data.params.sort === key
								? 'bg-brand-50 font-bold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400'
								: 'text-slate-500 hover:bg-slate-50 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800'}"
						>
							{label}
						</a>
					{/each}
				</div>
			</div>

			{#if data.params.q || activeCategory}
				<div class="mb-4 flex flex-wrap gap-2">
					{#if data.params.q}
						<a href={removeParam('q')} class="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-600 dark:border-brand-500/30 dark:bg-brand-500/15 dark:text-brand-300">
							جستجو: {data.params.q} <X class="size-3.5" />
						</a>
					{/if}
					{#if activeCategory}
						<a href={removeParam('category')} class="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-600 dark:border-brand-500/30 dark:bg-brand-500/15 dark:text-brand-300">
							{activeCategory.name} <X class="size-3.5" />
						</a>
					{/if}
				</div>
			{/if}

			{#if data.items.length}
				<div class="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
					{#each data.items as product (product.id)}
						<ProductCard {product} />
					{/each}
				</div>
				<Pagination current={data.params.page} total={totalPages} />
			{:else}
				<div class="grid place-items-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center dark:border-slate-700 dark:bg-[#161922]">
					<SearchX class="size-14 text-slate-300 dark:text-slate-600" strokeWidth={1.3} />
					<h2 class="mt-4 text-base font-bold">کالایی با این مشخصات پیدا نشد</h2>
					<p class="mt-1 text-xs text-slate-500">فیلترها را تغییر دهید یا عبارت دیگری جستجو کنید.</p>
					<div class="mt-5"><Button href="/products" variant="soft" size="sm">حذف همه فیلترها</Button></div>
				</div>
			{/if}
		</section>
	</div>
</div>
