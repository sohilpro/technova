<script lang="ts">
	import { page } from '$app/state';
	import {
		LayoutDashboard, Package, Tags, ShoppingBag, Users, Cpu, Store, Menu, X, Sun, Moon
	} from '@lucide/svelte';
	import { theme } from '#lib/stores/theme.svelte.js';

	let { children, data } = $props();
	let open = $state(false);

	const nav = [
	{ href: '/admin', label: 'داشبورد', icon: LayoutDashboard, exact: true },
	{ href: '/admin/products', label: 'محصولات', icon: Package },
	{ href: '/admin/categories', label: 'دسته‌بندی‌ها', icon: Tags },
	{ href: '/admin/orders', label: 'سفارش‌ها', icon: ShoppingBag },
	{ href: '/admin/users', label: 'کاربران', icon: Users }
    ];

	const isActive = (item: (typeof nav)[number]) =>
		item.exact ? page.url.pathname === item.href : page.url.pathname.startsWith(item.href);

	$effect(() => {
		page.url.pathname;
		open = false;
	});
</script>

{#if open}
	<button class="fixed inset-0 z-30 bg-black/40 lg:hidden" onclick={() => (open = false)} aria-label="بستن منو"></button>
{/if}

<div class="min-h-screen lg:flex">
	<aside
		class="fixed inset-y-0 inset-s-0 z-40 flex w-64 flex-col border-e border-slate-200 bg-white transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 dark:border-slate-800 dark:bg-slate-900 {open ? 'translate-x-0' : 'translate-x-full'}"
	>
		<div class="flex h-16 items-center gap-2.5 border-b border-slate-200 px-5 dark:border-slate-800">
			<span class="gradient-brand grid size-9 place-items-center rounded-xl text-white"><Cpu class="size-5" /></span>
			<div class="leading-tight">
				<p class="font-extrabold">تک‌<span class="gradient-text">نووا</span></p>
				<p class="text-[11px] text-slate-400">پنل مدیریت</p>
			</div>
		</div>

		<nav class="flex-1 space-y-1 p-3">
			{#each nav as item}
                <a
                    href={item.href}
                    class="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors {isActive(item)
                        ? 'gradient-brand text-white shadow-soft'
                        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}"
                >
                    <item.icon class="size-5" /> {item.label}
                </a>
            {/each}
		</nav>

		<div class="border-t border-slate-200 p-3 dark:border-slate-800">
			<a href="/" class="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
				<Store class="size-5" /> مشاهده فروشگاه
			</a>
		</div>
	</aside>

	<div class="min-w-0 flex-1">
		<header class="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/80 px-4 backdrop-blur-xl sm:px-6 dark:border-slate-800 dark:bg-slate-950/80">
			<button onclick={() => (open = !open)} class="grid size-10 place-items-center rounded-xl hover:bg-slate-100 lg:hidden dark:hover:bg-slate-800" aria-label="منو">
				{#if open}<X class="size-5" />{:else}<Menu class="size-5" />{/if}
			</button>
			<p class="text-sm text-slate-500">سلام، <span class="font-semibold text-slate-800 dark:text-slate-100">{data.user?.name}</span></p>
			<button onclick={() => theme.toggle()} class="ms-auto grid size-10 place-items-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="تغییر تم">
				{#if theme.current === 'dark'}<Sun class="size-5" />{:else}<Moon class="size-5" />{/if}
			</button>
		</header>

		<div class="p-4 sm:p-6">
			{@render children()}
		</div>
	</div>
</div>