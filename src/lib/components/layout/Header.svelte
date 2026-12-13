<script lang="ts">
	import {
		Search,
		ShoppingCart,
		Sun,
		Moon,
		Menu,
		X,
		Cpu,
		User,
		LayoutDashboard,
		Flame,
		Truck,
		ShieldCheck,
		Phone,
		LayoutGrid,
		Heart,
		ChevronDown,
		GitCompareArrows
	} from '@lucide/svelte';
	import { page } from '$app/state';
	import type { CategoryWithCount } from '#lib/types.js';
	import { getCategoryIcon } from '#lib/icons.js';
	import { theme } from '#lib/stores/theme.svelte.js';
	import { cart } from '#lib/stores/cart.svelte.js';
	import { wishlist } from '#lib/stores/wishlist.svelte.js';
	import { compare } from '#lib/stores/compare.svelte.js';
	import { toFa } from '#lib/utils.js';

	let {
		user,
		categories = []
	}: {
		user: { name: string; role: string } | null;
		categories?: CategoryWithCount[];
	} = $props();

	let menuOpen = $state(false);
	let megaOpen = $state(false);

	function isCatActive(slug?: string) {
		if (page.url.pathname !== '/products') return false;
		if (!slug) return !page.url.searchParams.get('category') && !page.url.searchParams.get('onSale');
		return page.url.searchParams.get('category') === slug;
	}
</script>

<!-- نوار اطلاع‌رسانی بالای سایت -->
<div class="hidden border-b border-slate-800 bg-[#111520] text-xs text-slate-300 md:block dark:bg-black">
	<div class="container-page flex h-9 items-center justify-between gap-4">
		<div class="flex items-center gap-5">
			<span class="flex items-center gap-1.5">
				<Truck class="size-3.5 text-brand-400" />
				ارسال رایگان به سراسر ایران
			</span>
			<span class="h-3 w-px bg-slate-700"></span>
			<span class="flex items-center gap-1.5">
				<ShieldCheck class="size-3.5 text-emerald-400" />
				ضمانت اصالت و گارانتی ۱۸ ماهه شرکتی
			</span>
		</div>
		<div class="flex items-center gap-4">
			<a href="/compare" class="transition-colors hover:text-white">مقایسه کالاها</a>
			<span class="h-3 w-px bg-slate-700"></span>
			<a href="/about" class="transition-colors hover:text-white">درباره تک‌نووا</a>
			<span class="h-3 w-px bg-slate-700"></span>
			<span class="flex items-center gap-1.5">
				<Phone class="size-3.5 text-slate-400" />
				پشتیبانی: <span dir="ltr" class="font-medium text-white">۰{toFa(21)}-{toFa(12345678)}</span>
			</span>
		</div>
	</div>
</div>

<header
	class="sticky top-0 z-40 border-b border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-[#14171f]"
>
	<!-- ردیف اصلی هدر -->
	<div class="container-page flex h-16 items-center gap-3 sm:gap-4">
		<!-- دکمه منوی موبایل -->
		<button
			onclick={() => (menuOpen = !menuOpen)}
			class="grid size-10 shrink-0 place-items-center rounded-lg text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
			aria-label="منو"
		>
			{#if menuOpen}<X class="size-5" />{:else}<Menu class="size-5" />{/if}
		</button>

		<!-- لوگو -->
		<a href="/" class="flex shrink-0 items-center gap-2.5">
			<span class="grid size-10 place-items-center rounded-xl bg-brand-500 text-white">
				<Cpu class="size-5" />
			</span>
			<div class="leading-tight">
				<span class="block text-xl font-black tracking-tight text-slate-900 dark:text-white">
					تک‌<span class="text-brand-500">نووا</span>
				</span>
				<span class="hidden text-[10px] font-medium text-slate-400 sm:block">فروشگاه تخصصی دیجیتال</span>
			</div>
		</a>

		<!-- باکس جستجوی عریض -->
		<form action="/products" class="relative hidden max-w-xl flex-1 md:block">
			<Search class="pointer-events-none absolute inset-s-3.5 top-1/2 size-4.5 -translate-y-1/2 text-slate-400" />
			<input
				type="search"
				name="q"
				value={page.url.pathname === '/products' ? (page.url.searchParams.get('q') ?? '') : ''}
				placeholder="جستجو در هزاران کالای دیجیتال (آیفون، مک‌بوک، گلکسی...)"
				class="h-11 w-full rounded-lg border border-transparent bg-slate-100 ps-11 pe-20 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-slate-300 focus:bg-white dark:bg-slate-800/80 dark:text-slate-100 dark:focus:border-slate-600 dark:focus:bg-slate-900"
			/>
			<button
				type="submit"
				class="absolute inset-e-1.5 top-1/2 -translate-y-1/2 rounded-md bg-brand-500 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-brand-600"
			>
				جستجو
			</button>
		</form>

		<!-- دکمه‌های کاربری و سبد خرید -->
		<div class="ms-auto flex items-center gap-1 sm:gap-1.5">
			<button
				onclick={() => theme.toggle()}
				class="grid size-10 place-items-center rounded-lg text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
				aria-label="تغییر تم"
				title="تغییر تم روشن/تاریک"
			>
				{#if theme.current === 'dark'}
					<Sun class="size-5" />
				{:else}
					<Moon class="size-5" />
				{/if}
			</button>

			<a
				href="/wishlist"
				class="relative hidden size-10 place-items-center rounded-lg text-slate-600 transition hover:bg-slate-100 sm:grid dark:text-slate-300 dark:hover:bg-slate-800"
				aria-label="علاقه‌مندی‌ها"
				title="علاقه‌مندی‌ها"
			>
				<Heart class="size-5" />
				{#if wishlist.count > 0}
					<span
						class="absolute top-1 inset-e-1 grid min-w-4 h-4 place-items-center rounded-full bg-brand-500 px-1 text-[10px] font-bold text-white"
					>
						{toFa(wishlist.count)}
					</span>
				{/if}
			</a>

			{#if user?.role === 'admin'}
				<a
					href="/admin"
					class="hidden items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-200 xl:inline-flex dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
					aria-label="پنل مدیریت"
				>
					<LayoutDashboard class="size-4 text-brand-500" />
					پنل مدیریت
				</a>
			{/if}

			{#if user}
				<a
					href="/account"
					class="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 text-xs font-bold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
					aria-label="حساب کاربری"
				>
					<User class="size-4 text-slate-500 dark:text-slate-400" />
					<span class="hidden max-w-24 truncate sm:inline">{user.name}</span>
				</a>
			{:else}
				<a
					href="/login"
					class="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 text-xs font-bold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
				>
					<User class="size-4 text-slate-500 dark:text-slate-400" />
					<span>ورود <span class="hidden sm:inline text-slate-300 dark:text-slate-600">|</span> <span class="hidden sm:inline">ثبت‌نام</span></span>
				</a>
			{/if}

			<span class="mx-1 hidden h-6 w-px bg-slate-200 sm:block dark:bg-slate-700"></span>

			<a
				href="/cart"
				class="relative inline-flex h-10 items-center gap-2 rounded-lg px-2.5 text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
				aria-label="سبد خرید"
			>
				<div class="relative">
					<ShoppingCart class="size-5" />
					{#if cart.count > 0}
						<span
							class="absolute -top-2 -inset-e-2 grid min-w-4.5 h-4.5 place-items-center rounded-md bg-brand-500 px-1 text-[10px] font-bold text-white"
						>
							{toFa(cart.count)}
						</span>
					{/if}
				</div>
				<span class="hidden text-xs font-bold xl:inline">سبد خرید</span>
			</a>
		</div>
	</div>

	<!-- نوار جستجوی موبایل (زیر ردیف اصلی در موبایل) -->
	<div class="border-t border-slate-100 px-4 py-2 md:hidden dark:border-slate-800">
		<form action="/products" class="relative">
			<Search class="pointer-events-none absolute inset-s-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
			<input
				type="search"
				name="q"
				value={page.url.pathname === '/products' ? (page.url.searchParams.get('q') ?? '') : ''}
				placeholder="جستجوی موبایل، لپ‌تاپ، هدفون..."
				class="h-10 w-full rounded-lg bg-slate-100 ps-9 pe-3 text-xs text-slate-800 outline-none placeholder:text-slate-400 focus:bg-white focus:ring-1 focus:ring-slate-300 dark:bg-slate-800 dark:text-slate-100"
			/>
		</form>
	</div>

	<!-- نوار دسته‌بندی‌ها و مگامنو در دسکتاپ -->
	<div class="hidden border-t border-slate-100 bg-white lg:block dark:border-slate-800/80 dark:bg-[#14171f]">
		<div class="container-page relative flex h-11 items-center justify-between gap-4">
			<nav class="flex items-center gap-1 text-[13px]">
				<div
					class="relative"
					role="group"
					onmouseenter={() => (megaOpen = true)}
					onmouseleave={() => (megaOpen = false)}
				>
					<button
						type="button"
						onclick={() => (megaOpen = !megaOpen)}
						class="inline-flex h-11 items-center gap-1.5 border-e border-slate-200 pe-4 me-2 font-bold text-slate-800 transition hover:text-brand-500 dark:border-slate-700 dark:text-slate-100"
					>
						<LayoutGrid class="size-4 text-brand-500" />
						دسته‌بندی کالاها
						<ChevronDown class="size-3.5 text-slate-400 transition-transform {megaOpen ? 'rotate-180' : ''}" />
					</button>

					{#if megaOpen && categories.length}
						<div class="absolute top-full inset-s-0 z-50 w-[34rem] rounded-b-xl border border-t-0 border-slate-200 bg-white p-4 shadow-lg dark:border-slate-700 dark:bg-[#161922]">
							<div class="grid grid-cols-2 gap-2">
								{#each categories as cat}
									{@const Icon = getCategoryIcon(cat.icon)}
									<a
										href="/products?category={cat.slug}"
										onclick={() => (megaOpen = false)}
										class="flex items-center gap-3 rounded-lg p-2.5 transition hover:bg-slate-50 dark:hover:bg-slate-800"
									>
										<span class="grid size-10 shrink-0 place-items-center rounded-lg bg-slate-100 text-brand-500 dark:bg-slate-800">
											<Icon class="size-5" />
										</span>
										<div>
											<p class="text-xs font-bold text-slate-800 dark:text-slate-100">{cat.name}</p>
											<p class="text-[11px] text-slate-400">{toFa(cat.productCount)} کالا</p>
										</div>
									</a>
								{/each}
							</div>
							<div class="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
								<a href="/products" onclick={() => (megaOpen = false)} class="font-bold text-brand-600 hover:underline">
									مشاهده همه کالاهای فروشگاه
								</a>
								<a href="/products?onSale=1" onclick={() => (megaOpen = false)} class="font-semibold text-slate-500 hover:text-brand-600">
									کالاهای تخفیف‌دار
								</a>
							</div>
						</div>
					{/if}
				</div>

				<a
					href="/products"
					class="rounded-md px-2.5 py-1.5 font-medium transition-colors {isCatActive()
						? 'font-bold text-brand-600 dark:text-brand-400'
						: 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-white'}"
				>
					همه کالاها
				</a>
				{#each categories as cat}
					<a
						href="/products?category={cat.slug}"
						class="rounded-md px-2.5 py-1.5 font-medium transition-colors {isCatActive(cat.slug)
							? 'font-bold text-brand-600 dark:text-brand-400'
							: 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-white'}"
					>
						{cat.name}
					</a>
				{/each}
				<a
					href="/products?onSale=1"
					class="ms-1 inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 font-bold text-brand-600 transition hover:bg-brand-50 dark:text-brand-400 dark:hover:bg-brand-500/10"
				>
					<Flame class="size-4" />
					شگفت‌انگیزها
				</a>
			</nav>

			<div class="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
				<a href={compare.href()} class="inline-flex items-center gap-1 transition hover:text-brand-600">
					<GitCompareArrows class="size-3.5" />
					مقایسه {#if compare.count > 0}({toFa(compare.count)}){/if}
				</a>
				<a href="/products?sort=discount" class="transition hover:text-brand-600">تخفیف‌های امروز</a>
			</div>
		</div>
	</div>

	<!-- منوی کشویی موبایل -->
	{#if menuOpen}
		<div class="border-t border-slate-200 bg-white p-4 lg:hidden dark:border-slate-800 dark:bg-[#14171f]">
			<nav class="flex flex-col divide-y divide-slate-100 dark:divide-slate-800">
				<a
					href="/products"
					onclick={() => (menuOpen = false)}
					class="px-2 py-3 text-sm font-bold text-slate-800 hover:text-brand-600 dark:text-slate-100"
				>
					همه محصولات
				</a>
				{#each categories as cat}
					<a
						href="/products?category={cat.slug}"
						onclick={() => (menuOpen = false)}
						class="flex items-center justify-between px-2 py-3 text-sm font-medium text-slate-700 hover:text-brand-600 dark:text-slate-200"
					>
						<span>{cat.name}</span>
						<span class="text-xs text-slate-400">{toFa(cat.productCount)}</span>
					</a>
				{/each}
				<a
					href="/products?onSale=1"
					onclick={() => (menuOpen = false)}
					class="flex items-center gap-2 px-2 py-3 text-sm font-bold text-brand-600"
				>
					<Flame class="size-4" /> پیشنهادهای شگفت‌انگیز
				</a>
				<a
					href="/compare"
					onclick={() => (menuOpen = false)}
					class="flex items-center gap-2 px-2 py-3 text-sm font-medium text-slate-700 dark:text-slate-200"
				>
					<GitCompareArrows class="size-4" /> مقایسه کالاها
				</a>
				<a
					href="/wishlist"
					onclick={() => (menuOpen = false)}
					class="flex items-center gap-2 px-2 py-3 text-sm font-medium text-slate-700 dark:text-slate-200"
				>
					<Heart class="size-4" /> علاقه‌مندی‌ها
				</a>
				<a
					href="/about"
					onclick={() => (menuOpen = false)}
					class="px-2 py-3 text-sm font-medium text-slate-700 hover:text-brand-600 dark:text-slate-200"
				>
					درباره ما
				</a>
			</nav>
		</div>
	{/if}
</header>
