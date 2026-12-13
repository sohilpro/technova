<script lang="ts">
	import { Heart, Trash2 } from '@lucide/svelte';
	import Breadcrumb from '#lib/components/ui/Breadcrumb.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import ProductCard from '#lib/components/shop/ProductCard.svelte';
	import { wishlist } from '#lib/stores/wishlist.svelte.js';
	import { toFa } from '#lib/utils.js';
</script>

<svelte:head>
	<title>علاقه‌مندی‌ها | تک‌نووا</title>
</svelte:head>

<div class="container-page py-6">
	<Breadcrumb items={[{ label: 'خانه', href: '/' }, { label: 'علاقه‌مندی‌ها' }]} />

	{#if !wishlist.ready}
		<div class="min-h-[40vh]"></div>
	{:else if wishlist.items.length === 0}
		<div class="grid place-items-center rounded-2xl border border-slate-200 bg-white px-6 py-24 text-center dark:border-slate-800 dark:bg-[#161922]">
			<Heart class="size-16 text-slate-300 dark:text-slate-600" strokeWidth={1.2} />
			<h1 class="mt-5 text-xl font-extrabold">لیست علاقه‌مندی‌های شما خالی است</h1>
			<p class="mt-1.5 text-sm text-slate-500">
				با زدن آیکون قلب روی هر کالا، می‌توانید آن را اینجا ذخیره و پیگیری کنید.
			</p>
			<div class="mt-6"><Button href="/products">مشاهده محصولات فروشگاه</Button></div>
		</div>
	{:else}
		<div class="mb-5 flex flex-wrap items-center justify-between gap-3">
			<h1 class="text-xl font-extrabold">
				کالاهای مورد علاقه <span class="text-sm font-medium text-slate-400">({toFa(wishlist.count)} کالا)</span>
			</h1>
			<button
				type="button"
				onclick={() => wishlist.clear()}
				class="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-bold text-slate-600 transition hover:border-brand-300 hover:text-brand-600 dark:border-slate-700 dark:bg-[#161922] dark:text-slate-300"
			>
				<Trash2 class="size-3.5" /> پاک کردن لیست
			</button>
		</div>

		<div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
			{#each wishlist.items as product (product.id)}
				<ProductCard {product} />
			{/each}
		</div>
	{/if}
</div>
