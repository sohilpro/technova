<script lang="ts">
	import { untrack } from 'svelte';
	import { Plus, Trash2 } from '@lucide/svelte';
	import type { ProductFormValues } from '#lib/admin.js';
	import { MAX_IMAGES } from '#lib/admin.js';

	let {
		values,
		errors = {},
		categories,
		existingImages = []
	}: {
		values: ProductFormValues;
		errors?: Record<string, string>;
		categories: { id: number; name: string }[];
		existingImages?: string[];
	} = $props();

	let specs = $state<{ k: string; v: string }[]>(
		untrack(() => (values.specs.length ? values.specs : [['', '']]).map(([k, v]) => ({ k, v })))
	);

	const field =
		'h-11 w-full rounded-xl border bg-slate-50 px-4 text-sm outline-none transition focus:bg-white focus:ring-4 focus:ring-brand-500/10 dark:bg-slate-800';
	const ok = 'border-slate-200 focus:border-brand-400 dark:border-slate-700';
	const bad = 'border-spark-500';
	const card = 'rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900';
</script>

{#snippet err(key: string)}
	{#if errors[key]}<p class="mt-1.5 text-xs text-spark-600">{errors[key]}</p>{/if}
{/snippet}

<div class="grid gap-6 xl:grid-cols-3">
	<div class="space-y-6 xl:col-span-2">
		<section class="{card} space-y-4">
			<h2 class="font-bold">اطلاعات اصلی</h2>

			<div>
				<label for="name" class="mb-2 block text-sm font-medium">نام محصول</label>
				<input id="name" name="name" value={values.name} class="{field} {errors.name ? bad : ok}" />
				{@render err('name')}
			</div>

			<div class="grid gap-4 sm:grid-cols-2">
				<div>
					<label for="brand" class="mb-2 block text-sm font-medium">برند</label>
					<input id="brand" name="brand" value={values.brand} class="{field} {errors.brand ? bad : ok}" />
					{@render err('brand')}
				</div>
				<div>
					<label for="categoryId" class="mb-2 block text-sm font-medium">دسته‌بندی</label>
					<select id="categoryId" name="categoryId" class="{field} {errors.categoryId ? bad : ok}">
						<option value="">انتخاب کن...</option>
						{#each categories as c}
							<option value={String(c.id)} selected={String(c.id) === values.categoryId}>{c.name}</option>
						{/each}
					</select>
					{@render err('categoryId')}
				</div>
			</div>

			<div>
				<label for="slug" class="mb-2 block text-sm font-medium">اسلاگ (آدرس) <span class="text-xs text-slate-400">اختیاری؛ انگلیسی</span></label>
				<input id="slug" name="slug" dir="ltr" placeholder="galaxy-s25-ultra" value={values.slug} class="{field} text-end {errors.slug ? bad : ok}" />
				{@render err('slug')}
			</div>

			<div>
				<label for="description" class="mb-2 block text-sm font-medium">توضیحات</label>
				<textarea id="description" name="description" rows="4" class="{field} h-auto py-3 {errors.description ? bad : ok}">{values.description}</textarea>
				{@render err('description')}
			</div>
		</section>

		<section class="{card} space-y-3">
			<div class="flex items-center justify-between">
				<h2 class="font-bold">مشخصات فنی</h2>
				<button type="button" onclick={() => specs.push({ k: '', v: '' })} class="inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
					<Plus class="size-4" /> افزودن
				</button>
			</div>
			{#each specs as row, i}
				<div class="flex gap-2">
					<input name="specKey" placeholder="عنوان (مثلاً رم)" bind:value={row.k} class="{field} {ok}" />
					<input name="specValue" placeholder="مقدار (مثلاً ۸ گیگابایت)" bind:value={row.v} class="{field} {ok}" />
					<button type="button" onclick={() => specs.splice(i, 1)} class="grid size-11 shrink-0 place-items-center rounded-xl text-slate-400 hover:bg-spark-500/10 hover:text-spark-600" aria-label="حذف ردیف">
						<Trash2 class="size-4" />
					</button>
				</div>
			{/each}
			{@render err('specs')}
		</section>

		<section class="{card} space-y-4">
			<h2 class="font-bold">تصاویر <span class="text-xs font-normal text-slate-400">(حداکثر {MAX_IMAGES} تصویر، هر کدام تا ۳ مگابایت؛ اولی تصویر اصلی است)</span></h2>

			{#if existingImages.length}
				<div class="flex flex-wrap gap-3">
					{#each existingImages as img}
						<label class="relative cursor-pointer">
							<img src={img} alt="" class="size-24 rounded-xl border border-slate-200 bg-white object-contain p-1 dark:border-slate-700" />
							<span class="mt-1 flex items-center justify-center gap-1.5 text-xs">
								<input type="checkbox" name="keepImage" value={img} checked class="accent-brand-600" /> نگه‌دار
							</span>
						</label>
					{/each}
				</div>
			{/if}

			<input
				type="file"
				name="newImages"
				multiple
				accept="image/png,image/jpeg,image/webp"
				class="block w-full text-sm file:me-3 file:cursor-pointer file:rounded-xl file:border-0 file:bg-brand-50 file:px-4 file:py-2.5 file:text-sm file:font-semibold file:text-brand-700 dark:file:bg-brand-500/15 dark:file:text-brand-200"
			/>
			{@render err('images')}
		</section>
	</div>

	<div class="space-y-6">
		<section class="{card} space-y-4">
			<h2 class="font-bold">قیمت و موجودی</h2>
			<div>
				<label for="price" class="mb-2 block text-sm font-medium">قیمت (تومان)</label>
				<input id="price" name="price" inputmode="numeric" dir="ltr" value={values.price} class="{field} text-end {errors.price ? bad : ok}" />
				{@render err('price')}
			</div>
			<div>
				<label for="oldPrice" class="mb-2 block text-sm font-medium">قیمت قبل از تخفیف <span class="text-xs text-slate-400">اختیاری</span></label>
				<input id="oldPrice" name="oldPrice" inputmode="numeric" dir="ltr" value={values.oldPrice} class="{field} text-end {errors.oldPrice ? bad : ok}" />
				{@render err('oldPrice')}
			</div>
			<div>
				<label for="stock" class="mb-2 block text-sm font-medium">موجودی انبار</label>
				<input id="stock" name="stock" inputmode="numeric" dir="ltr" value={values.stock} class="{field} text-end {errors.stock ? bad : ok}" />
				{@render err('stock')}
			</div>
			<div>
				<label for="badge" class="mb-2 block text-sm font-medium">برچسب <span class="text-xs text-slate-400">اختیاری (مثلاً جدید)</span></label>
				<input id="badge" name="badge" value={values.badge} class="{field} {errors.badge ? bad : ok}" />
				{@render err('badge')}
			</div>
		</section>

		<section class="{card} space-y-3">
			<h2 class="font-bold">نمایش</h2>
			<label class="flex cursor-pointer items-center gap-2 text-sm">
				<input type="checkbox" name="isActive" checked={values.isActive} class="accent-brand-600" /> فعال (قابل مشاهده در فروشگاه)
			</label>
			<label class="flex cursor-pointer items-center gap-2 text-sm">
				<input type="checkbox" name="isFeatured" checked={values.isFeatured} class="accent-brand-600" /> محصول ویژه (صفحه اصلی)
			</label>
		</section>
	</div>
</div>