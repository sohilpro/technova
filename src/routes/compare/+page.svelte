<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { GitCompareArrows, X, ShoppingCart, Star, Plus } from '@lucide/svelte';
	import type { PageProps } from './$types';
	import Breadcrumb from '#lib/components/ui/Breadcrumb.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import { getCategoryIcon } from '#lib/icons.js';
	import { compare } from '#lib/stores/compare.svelte.js';
	import { cart } from '#lib/stores/cart.svelte.js';
	import { formatPrice, discountPercent, toFa } from '#lib/utils.js';

	let { data }: PageProps = $props();

	// اگر URL پارامتر ids نداشت ولی در استور کالا وجود داشت، همگام‌سازی شود
	$effect(() => {
		if (!compare.ready) return;
		const hasIds = page.url.searchParams.has('ids');
		if (!hasIds && compare.items.length > 0) {
			goto(compare.href(), { replaceState: true });
		}
	});

	const allSpecKeys = $derived.by(() => {
		const set = new Set<string>();
		for (const item of data.items) {
			for (const k of Object.keys(item.product.specs)) set.add(k);
		}
		return [...set];
	});

	function removeFromCompare(id: number) {
		compare.remove(id);
		const nextIds = data.items.map((i) => i.product.id).filter((x) => x !== id);
		goto(nextIds.length ? `/compare?ids=${nextIds.join(',')}` : '/compare', { replaceState: true });
	}
</script>

<svelte:head>
	<title>مقایسه محصولات | تک‌نووا</title>
</svelte:head>

<div class="container-page py-6">
	<Breadcrumb items={[{ label: 'خانه', href: '/' }, { label: 'مقایسه محصولات' }]} />

	<div class="mb-5 flex flex-wrap items-center justify-between gap-3">
		<div>
			<h1 class="text-xl font-extrabold text-slate-900 dark:text-white">مقایسه تخصصی کالاها</h1>
			<p class="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
				مشخصات فنی، قیمت و موجودی تا ۴ کالا را هم‌زمان بررسی کنید
			</p>
		</div>
		<Button href="/products" variant="outline" size="sm">
			<Plus class="size-4" /> افزودن کالای جدید
		</Button>
	</div>

	{#if data.items.length === 0}
		<div class="grid place-items-center rounded-2xl border border-slate-200 bg-white px-6 py-24 text-center dark:border-slate-800 dark:bg-[#161922]">
			<GitCompareArrows class="size-16 text-slate-300 dark:text-slate-600" strokeWidth={1.2} />
			<h2 class="mt-5 text-lg font-extrabold">کالایی برای مقایسه انتخاب نشده است</h2>
			<p class="mt-1.5 text-sm text-slate-500">
				روی آیکون مقایسه در کارت هر محصول کلیک کنید تا در این جدول نمایش داده شود.
			</p>
			<div class="mt-6"><Button href="/products">مشاهده محصولات</Button></div>
		</div>
	{:else}
		<div class="overflow-x-auto rounded-2xl border border-slate-200/90 bg-white dark:border-slate-800 dark:bg-[#161922]">
			<table class="w-full min-w-[44rem] border-collapse text-sm">
				<thead>
					<tr class="border-b border-slate-200 dark:border-slate-800">
						<th class="w-44 p-4 text-start text-xs font-bold text-slate-500 align-top">محصولات</th>
						{#each data.items as { product: p, category } (p.id)}
							{@const Icon = getCategoryIcon(category.icon)}
							{@const discount = discountPercent(p.price, p.oldPrice)}
							<th class="w-60 border-s border-slate-100 p-4 text-start align-top dark:border-slate-800">
								<div class="relative">
									<button
										type="button"
										onclick={() => removeFromCompare(p.id)}
										class="absolute top-0 inset-e-0 grid size-7 place-items-center rounded-md bg-slate-100 text-slate-500 hover:bg-brand-50 hover:text-brand-600 dark:bg-slate-800"
										aria-label="حذف از مقایسه"
									>
										<X class="size-4" />
									</button>

									<a href="/products/{p.slug}" class="mx-auto grid size-32 place-items-center rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
										{#if p.images[0]}
											<img src={p.images[0]} alt={p.name} class="size-full object-contain" />
										{:else}
											<Icon class="size-14 text-slate-400" strokeWidth={1.2} />
										{/if}
									</a>

									<a href="/products/{p.slug}" class="mt-3 line-clamp-2 block min-h-[2.5rem] text-xs leading-5 font-bold text-slate-800 hover:text-brand-600 dark:text-slate-100">
										{p.name}
									</a>

									<div class="mt-2 flex items-center justify-between">
										<div>
											{#if p.oldPrice}
												<p class="text-[11px] font-normal text-slate-400 line-through">{formatPrice(p.oldPrice)}</p>
											{/if}
											<p class="text-sm font-black text-slate-900 dark:text-white">
												{formatPrice(p.price)} <span class="text-[10px] font-normal text-slate-500">تومان</span>
											</p>
										</div>
										{#if discount > 0}
											<span class="rounded-full bg-brand-500 px-2 py-0.5 text-[10px] font-bold text-white">
												{toFa(discount)}٪
											</span>
										{/if}
									</div>

									<button
										type="button"
										disabled={p.stock <= 0}
										onclick={() =>
											cart.add({
												id: p.id,
												slug: p.slug,
												name: p.name,
												brand: p.brand,
												price: p.price,
												oldPrice: p.oldPrice,
												stock: p.stock,
												categoryIcon: category.icon
											})}
										class="mt-3 flex h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-brand-500 text-xs font-bold text-white transition hover:bg-brand-600 disabled:opacity-40"
									>
										<ShoppingCart class="size-3.5" />
										{p.stock > 0 ? 'افزودن به سبد' : 'ناموجود'}
									</button>
								</div>
							</th>
						{/each}
					</tr>
				</thead>

				<tbody class="divide-y divide-slate-100 text-xs dark:divide-slate-800">
					<tr class="bg-slate-50/60 dark:bg-slate-800/30">
						<td class="p-3.5 font-bold text-slate-500">برند</td>
						{#each data.items as { product: p } (p.id)}
							<td class="border-s border-slate-100 p-3.5 font-semibold dark:border-slate-800">{p.brand}</td>
						{/each}
					</tr>
					<tr>
						<td class="p-3.5 font-bold text-slate-500">دسته‌بندی</td>
						{#each data.items as { product: p, category } (p.id)}
							<td class="border-s border-slate-100 p-3.5 dark:border-slate-800">{category.name}</td>
						{/each}
					</tr>
					<tr class="bg-slate-50/60 dark:bg-slate-800/30">
						<td class="p-3.5 font-bold text-slate-500">امتیاز کاربران</td>
						{#each data.items as { product: p } (p.id)}
							<td class="border-s border-slate-100 p-3.5 dark:border-slate-800">
								<span class="inline-flex items-center gap-1 font-bold">
									<Star class="size-3.5 fill-amber-400 text-amber-400" />
									{toFa(p.rating)}
									<span class="font-normal text-slate-400">({toFa(p.reviewsCount)} نظر)</span>
								</span>
							</td>
						{/each}
					</tr>
					<tr>
						<td class="p-3.5 font-bold text-slate-500">وضعیت موجودی</td>
						{#each data.items as { product: p } (p.id)}
							<td class="border-s border-slate-100 p-3.5 font-semibold {p.stock > 0 ? 'text-emerald-600' : 'text-slate-400'} dark:border-slate-800">
								{p.stock > 0 ? `موجود (${toFa(p.stock)} عدد)` : 'ناموجود'}
							</td>
						{/each}
					</tr>
					{#each allSpecKeys as key, idx}
						<tr class={idx % 2 === 0 ? 'bg-slate-50/60 dark:bg-slate-800/30' : ''}>
							<td class="p-3.5 font-bold text-slate-500">{key}</td>
							{#each data.items as { product: p } (p.id)}
								<td class="border-s border-slate-100 p-3.5 text-slate-700 dark:border-slate-800 dark:text-slate-200">
									{p.specs[key] ?? '—'}
								</td>
							{/each}
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	{/if}
</div>
