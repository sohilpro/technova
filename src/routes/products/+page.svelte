<script lang="ts">
	import { SlidersHorizontal, SearchX, X } from '@lucide/svelte';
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

	// تغییر چک‌باکس/رادیو/سلکت فوری اعمال می‌شود؛ فیلدهای متنی با Enter یا دکمه اعمال
	function autoSubmit(e: Event & { currentTarget: HTMLFormElement }) {
		const t = e.target as HTMLInputElement;
		if (t.type === 'text' || t.type === 'search') return;
		e.currentTarget.requestSubmit();
	}

	const box =
		'rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900';
	const option =
		'flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-800';
	const input =
		'h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm outline-none transition focus:border-brand-400 focus:bg-white focus:ring-4 focus:ring-brand-500/10 dark:border-slate-700 dark:bg-slate-800';
</script>

<svelte:head>
	<title>{title} | تک‌نووا</title>
</svelte:head>

<div class="container-page py-8">
	<Breadcrumb
		items={[
			{ label: 'خانه', href: '/' },
			...(activeCategory
				? [{ label: 'محصولات', href: '/products' }, { label: activeCategory.name }]
				: [{ label: 'محصولات' }])
		]}
	/>

	<div class="grid gap-8 lg:grid-cols-[17rem_1fr]">
		<!-- فیلترها -->
		<aside class="{filtersOpen ? 'block' : 'hidden'} lg:block">
			<form
				id="filters"
				method="GET"
				class="space-y-6 {box}"
				data-sveltekit-keepfocus
				data-sveltekit-noscroll
				onchange={autoSubmit}
			>
				{#if data.params.q}
					<input type="hidden" name="q" value={data.params.q} />
				{/if}

				<fieldset>
					<legend class="mb-3 text-sm font-bold">دسته‌بندی</legend>
					<div class="space-y-0.5">
						<label class={option}>
							<input type="radio" name="category" value="" checked={!data.params.category} class="accent-brand-600" />
							<span class="flex-1">همه</span>
						</label>
						{#each data.categories as c}
							<label class={option}>
								<input type="radio" name="category" value={c.slug} checked={data.params.category === c.slug} class="accent-brand-600" />
								<span class="flex-1">{c.name}</span>
								<span class="text-xs text-slate-400">{toFa(c.productCount)}</span>
							</label>
						{/each}
					</div>
				</fieldset>

				{#if data.brands.length}
					<fieldset>
						<legend class="mb-3 text-sm font-bold">برند</legend>
						<div class="space-y-0.5">
							{#each data.brands as b}
								<label class={option}>
									<input type="checkbox" name="brand" value={b.brand} checked={data.params.brands.includes(b.brand)} class="accent-brand-600" />
									<span class="flex-1">{b.brand}</span>
									<span class="text-xs text-slate-400">{toFa(b.count)}</span>
								</label>
							{/each}
						</div>
					</fieldset>
				{/if}

				<fieldset>
					<legend class="mb-3 text-sm font-bold">محدوده قیمت (تومان)</legend>
					<div class="flex items-center gap-2">
						<input type="text" inputmode="numeric" name="minPrice" dir="ltr" placeholder="از" value={data.params.minPrice ?? ''} class={input} />
						<span class="text-slate-400">–</span>
						<input type="text" inputmode="numeric" name="maxPrice" dir="ltr" placeholder="تا" value={data.params.maxPrice ?? ''} class={input} />
					</div>
				</fieldset>

				<fieldset class="space-y-0.5">
					<label class={option}>
						<input type="checkbox" name="inStock" value="1" checked={data.params.inStock} class="accent-brand-600" />
						فقط کالاهای موجود
					</label>
					<label class={option}>
						<input type="checkbox" name="onSale" value="1" checked={data.params.onSale} class="accent-brand-600" />
						فقط کالاهای تخفیف‌دار
					</label>
				</fieldset>

				<div class="flex gap-2">
					<Button type="submit" size="sm" class="flex-1">اعمال فیلتر</Button>
					{#if hasFilters}
						<Button href="/products" variant="outline" size="sm">حذف همه</Button>
					{/if}
				</div>
			</form>
		</aside>

		<!-- لیست -->
		<section>
			<div class="mb-5 flex flex-wrap items-center justify-between gap-3">
				<div>
					<h1 class="text-2xl font-extrabold">
						{title}{#if data.params.q}: «{data.params.q}»{/if}
					</h1>
					<p class="mt-1 text-sm text-slate-500">{toFa(data.total)} کالا</p>
				</div>

				<div class="flex items-center gap-2">
					<button
						type="button"
						onclick={() => (filtersOpen = !filtersOpen)}
						class="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 px-4 text-sm font-medium lg:hidden dark:border-slate-700"
					>
						<SlidersHorizontal class="size-4" /> فیلترها
					</button>
					<select
						name="sort"
						form="filters"
						value={data.params.sort}
						onchange={(e) => e.currentTarget.form?.requestSubmit()}
						class="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-brand-400 dark:border-slate-700 dark:bg-slate-900"
						aria-label="مرتب‌سازی"
					>
						{#each Object.entries(SORTS) as [key, label]}
							<option value={key}>{label}</option>
						{/each}
					</select>
				</div>
			</div>

			{#if data.params.q || activeCategory}
				<div class="mb-5 flex flex-wrap gap-2">
					{#if data.params.q}
						<a href={removeParam('q')} class="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 dark:bg-brand-500/15 dark:text-brand-200">
							جستجو: {data.params.q} <X class="size-3.5" />
						</a>
					{/if}
					{#if activeCategory}
						<a href={removeParam('category')} class="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 dark:bg-brand-500/15 dark:text-brand-200">
							{activeCategory.name} <X class="size-3.5" />
						</a>
					{/if}
				</div>
			{/if}

			{#if data.items.length}
				<div class="grid grid-cols-2 gap-4 md:grid-cols-3">
					{#each data.items as product (product.id)}
						<ProductCard {product} />
					{/each}
				</div>
				<Pagination current={data.params.page} total={totalPages} />
			{:else}
				<div class="grid place-items-center rounded-2xl border border-dashed border-slate-300 px-6 py-20 text-center dark:border-slate-700">
					<SearchX class="size-14 text-slate-300" strokeWidth={1.3} />
					<h2 class="mt-4 text-lg font-bold">کالایی پیدا نشد</h2>
					<p class="mt-1 text-sm text-slate-500">فیلترها را تغییر بده یا عبارت دیگری جستجو کن.</p>
					<div class="mt-6"><Button href="/products" variant="soft">حذف فیلترها</Button></div>
				</div>
			{/if}
		</section>
	</div>
</div>