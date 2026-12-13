<script lang="ts">
	import { Home, LayoutGrid, ShoppingCart, Heart, User } from '@lucide/svelte';
	import { page } from '$app/state';
	import { cart } from '#lib/stores/cart.svelte.js';
	import { wishlist } from '#lib/stores/wishlist.svelte.js';
	import { toFa } from '#lib/utils.js';

	let { user }: { user: { name: string; role: string } | null } = $props();

	const items = $derived([
		{ href: '/', label: 'خانه', icon: Home, badge: 0 },
		{ href: '/products', label: 'محصولات', icon: LayoutGrid, badge: 0 },
		{ href: '/cart', label: 'سبد خرید', icon: ShoppingCart, badge: cart.count },
		{ href: '/wishlist', label: 'علاقه‌مندی', icon: Heart, badge: wishlist.count },
		{ href: user ? '/account' : '/login', label: user ? 'حساب' : 'ورود', icon: User, badge: 0 }
	]);

	function isActive(href: string) {
		if (href === '/') return page.url.pathname === '/';
		return page.url.pathname.startsWith(href);
	}
</script>

<nav
	aria-label="ناوبری موبایل"
	class="fixed inset-x-0 bottom-0 z-40 grid h-15 grid-cols-5 border-t border-slate-200 bg-white/95 backdrop-blur lg:hidden dark:border-slate-800 dark:bg-[#14171f]/95"
>
	{#each items as item}
		{@const active = isActive(item.href)}
		<a
			href={item.href}
			class="relative flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition-colors {active
				? 'text-brand-600 dark:text-brand-400'
				: 'text-slate-500 dark:text-slate-400'}"
		>
			<div class="relative">
				<item.icon class="size-5" strokeWidth={active ? 2.2 : 1.7} />
				{#if item.badge > 0}
					<span
						class="absolute -top-1.5 -inset-e-2 grid min-w-4 h-4 place-items-center rounded-full bg-brand-500 px-1 text-[9px] font-bold text-white"
					>
						{toFa(item.badge)}
					</span>
				{/if}
			</div>
			<span>{item.label}</span>
		</a>
	{/each}
</nav>
