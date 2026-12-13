<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { GitCompareArrows, X } from '@lucide/svelte';
	import { theme } from '#lib/stores/theme.svelte.js';
	import { cart } from '#lib/stores/cart.svelte.js';
	import { wishlist } from '#lib/stores/wishlist.svelte.js';
	import { compare } from '#lib/stores/compare.svelte.js';
	import Header from '#lib/components/layout/Header.svelte';
	import Footer from '#lib/components/layout/Footer.svelte';
	import MobileNav from '#lib/components/layout/MobileNav.svelte';
	import Toaster from '#lib/components/ui/Toaster.svelte';
	import { toFa } from '#lib/utils.js';

	let { children, data } = $props();

	const isAdmin = $derived(page.url.pathname === '/admin' || page.url.pathname.startsWith('/admin/'));
	const isComparePage = $derived(page.url.pathname === '/compare');

	onMount(() => {
		theme.init();
		cart.init();
		wishlist.init();
		compare.init();
	});
</script>

<svelte:head>
	<title>تک‌نووا | فروشگاه تخصصی لوازم دیجیتال و گجت‌های هوشمند</title>
	<meta name="description" content="خرید آنلاین موبایل، تبلت، لپ‌تاپ و ساعت هوشمند با ضمانت اصالت و ارسال سریع" />
	<meta property="og:site_name" content="تک‌نووا" />
	<meta property="og:locale" content="fa_IR" />
	<meta property="og:type" content="website" />
</svelte:head>

{#if !isAdmin}<Header user={data.user} categories={data.categories} />{/if}
<main class={isAdmin ? '' : 'min-h-[70vh] pb-16 lg:pb-0'}>
	{@render children()}
</main>
{#if !isAdmin}<Footer categories={data.categories} />{/if}
{#if !isAdmin}<MobileNav user={data.user} />{/if}

<!-- نوار شناور مقایسه کالاها -->
{#if !isAdmin && !isComparePage && compare.count > 0}
	<div class="fixed bottom-16 inset-x-0 z-30 mx-auto max-w-md px-4 lg:bottom-5">
		<div class="flex items-center justify-between gap-3 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs text-white shadow-lg">
			<div class="flex items-center gap-2">
				<GitCompareArrows class="size-4 text-brand-400" />
				<span class="font-bold">{toFa(compare.count)} کالا در لیست مقایسه</span>
			</div>
			<div class="flex items-center gap-2">
				<a
					href={compare.href()}
					class="rounded-md bg-brand-500 px-3 py-1.5 font-bold text-white transition hover:bg-brand-600"
				>
					مقایسه کن
				</a>
				<button
					onclick={() => compare.clear()}
					class="grid size-7 place-items-center rounded-md text-slate-400 hover:bg-slate-800 hover:text-white"
					aria-label="پاک کردن لیست مقایسه"
				>
					<X class="size-4" />
				</button>
			</div>
		</div>
	</div>
{/if}

<Toaster />
