<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { theme } from '#lib/stores/theme.svelte.js';
	import { cart } from '#lib/stores/cart.svelte.js';
	import Header from '#lib/components/layout/Header.svelte';
	import Footer from '#lib/components/layout/Footer.svelte';
	import Toaster from '#lib/components/ui/Toaster.svelte';

	let { children, data } = $props();

	const isAdmin = $derived(page.url.pathname === '/admin' || page.url.pathname.startsWith('/admin/'));

	onMount(() => {
		theme.init();
		cart.init();
	});
</script>

<svelte:head>
	<title>تک‌نووا | فروشگاه تخصصی لوازم دیجیتال و گجت‌های هوشمند</title>
	<meta name="description" content="خرید آنلاین موبایل، تبلت، لپ‌تاپ و ساعت هوشمند با ضمانت اصالت و ارسال سریع" />
	<meta property="og:site_name" content="تک‌نووا" />
	<meta property="og:locale" content="fa_IR" />
	<meta property="og:type" content="website" />
</svelte:head>

{#if !isAdmin}<Header user={data.user} />{/if}
<main class={isAdmin ? '' : 'min-h-[70vh]'}>
	{@render children()}
</main>
{#if !isAdmin}<Footer />{/if}
<Toaster />