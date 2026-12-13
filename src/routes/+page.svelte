<script lang="ts">
	import { ArrowLeft, Truck, ShieldCheck, BadgePercent, Headset, Sparkles } from '@lucide/svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import ProductCard from '#lib/components/shop/ProductCard.svelte';
    import { getCategoryIcon } from '#lib/icons.js';
    import type { PageProps } from './$types';
	import { toFa } from '#lib/utils.js';

	const features = [
		{ icon: Truck, title: 'ارسال سریع', desc: 'ارسال در همان روز برای تهران' },
		{ icon: ShieldCheck, title: 'ضمانت اصالت', desc: 'تضمین اصل بودن همه کالاها' },
		{ icon: BadgePercent, title: 'بهترین قیمت', desc: 'قیمت‌گذاری رقابتی و تخفیف‌های ویژه' },
		{ icon: Headset, title: 'پشتیبانی ۷ روز هفته', desc: 'مشاوره خرید و پاسخگویی سریع' }
	];
    let { data }: PageProps = $props();
</script>

<!-- Hero -->
<section class="relative overflow-hidden">
	<div class="pointer-events-none absolute inset-0 -z-10">
		<div class="absolute -top-32 inset-s-1/4 size-[28rem] rounded-full bg-brand-400/25 blur-3xl"></div>
		<div class="absolute top-20 inset-e-10 size-80 rounded-full bg-accent-400/25 blur-3xl"></div>
	</div>

	<div class="container-page grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
		<div>
			<span class="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-xs font-semibold text-brand-700 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-200">
				<Sparkles class="size-4" /> جشنواره زمستانه تک‌نووا
			</span>
			<h1 class="mt-6 text-4xl leading-[1.4] font-extrabold sm:text-5xl lg:text-6xl lg:leading-[1.35]">
				دنیای <span class="gradient-text">هوشمند</span> را<br />به خانه‌ات بیاور
			</h1>
			<p class="mt-5 max-w-xl text-base leading-8 text-slate-500 dark:text-slate-400">
				جدیدترین موبایل‌ها، تبلت‌ها، لپ‌تاپ‌ها و گجت‌های هوشمند را با ضمانت اصالت، قیمت رقابتی و ارسال سریع از
				تک‌نووا بخر.
			</p>
			<div class="mt-8 flex flex-wrap gap-3">
				<Button href="/products" size="lg">
					مشاهده محصولات <ArrowLeft class="size-5" />
				</Button>
				<Button href="/products?sort=discount" variant="outline" size="lg">تخفیف‌های ویژه</Button>
			</div>

			<dl class="mt-10 grid max-w-md grid-cols-3 gap-4">
				<div>
					<dt class="text-2xl font-extrabold">{toFa(2500)}+</dt>
					<dd class="text-xs text-slate-500">محصول متنوع</dd>
				</div>
				<div>
					<dt class="text-2xl font-extrabold">{toFa(50)}K+</dt>
					<dd class="text-xs text-slate-500">مشتری راضی</dd>
				</div>
				<div>
					<dt class="text-2xl font-extrabold">{toFa(24)}h</dt>
					<dd class="text-xs text-slate-500">ارسال سریع</dd>
				</div>
			</dl>
		</div>

		<!-- بصری هیرو (دو بعدی با کارت‌های شناور) -->
		<div class="relative mx-auto h-[26rem] w-full max-w-lg">
			<div class="gradient-brand absolute inset-6 rotate-3 rounded-[2.5rem] opacity-90 shadow-soft"></div>
			<div class="absolute inset-6 -rotate-3 rounded-[2.5rem] border border-white/40 bg-white/20 backdrop-blur-sm"></div>
			{#each data.categories.slice(0, 4) as cat, i}
            {@const Icon = getCategoryIcon(cat.icon)}
				<div
					class="absolute grid size-24 place-items-center rounded-3xl bg-white text-brand-600 shadow-soft dark:bg-slate-900 dark:text-brand-300"
					style="top: {[6, 12, 60, 66][i]}%; inset-inline-{i % 2 ? 'start' : 'end'}: {[4, 10, 8, 2][i]}%;"
				>
					<Icon class="size-10" strokeWidth={1.4} />
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- ویژگی‌ها -->
<section class="container-page">
	<div class="grid grid-cols-2 gap-4 lg:grid-cols-4">
		{#each features as f}
			<div class="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
				<span class="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-200">
					<f.icon class="size-6" />
				</span>
				<div>
					<h3 class="text-sm font-bold">{f.title}</h3>
					<p class="mt-0.5 hidden text-xs text-slate-500 sm:block">{f.desc}</p>
				</div>
			</div>
		{/each}
	</div>
</section>

<!-- دسته‌بندی‌ها -->
<section class="container-page mt-20">
	<div class="mb-8 flex items-end justify-between">
		<div>
			<h2 class="text-2xl font-extrabold">دسته‌بندی محصولات</h2>
			<p class="mt-1 text-sm text-slate-500">هر چه می‌خواهی، اینجا پیدا می‌شود</p>
		</div>
	</div>
	<div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
		{#each data.categories as cat}
        {@const Icon = getCategoryIcon(cat.icon)}
			<a
				href="/products?category={cat.slug}"
				class="group flex flex-col items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 text-center transition-all hover:-translate-y-1 hover:border-brand-300 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900"
			>
				<span class="grid size-16 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors group-hover:gradient-brand group-hover:text-white dark:bg-brand-500/15 dark:text-brand-200">
					<Icon class="size-8" strokeWidth={1.5} />
				</span>
				<div>
					<h3 class="text-sm font-bold">{cat.name}</h3>
					<p class="mt-0.5 text-xs text-slate-400">{toFa(cat.productCount)} کالا</p>
				</div>
			</a>
		{/each}
	</div>
</section>

<!-- محصولات ویژه -->
<section class="container-page mt-20">
	<div class="mb-8 flex items-end justify-between">
		<div>
			<h2 class="text-2xl font-extrabold">محصولات ویژه</h2>
			<p class="mt-1 text-sm text-slate-500">منتخب تیم تک‌نووا</p>
		</div>
		<Button href="/products" variant="soft" size="sm">
			مشاهده همه <ArrowLeft class="size-4" />
		</Button>
	</div>
	<div class="grid grid-cols-2 gap-4 lg:grid-cols-4">
		{#each data.featuredProducts as product (product.id)}
			<ProductCard {product} />
		{/each}
	</div>
</section>

<!-- بنر -->
<section class="container-page mt-20">
	<div class="gradient-brand relative overflow-hidden rounded-3xl p-8 text-white shadow-soft sm:p-12">
		<div class="absolute -top-16 inset-e-10 size-64 rounded-full bg-white/10 blur-2xl"></div>
		<h2 class="text-2xl font-extrabold sm:text-3xl">تا {toFa(30)}٪ تخفیف روی لپ‌تاپ‌های گیمینگ</h2>
		<p class="mt-2 max-w-lg text-white/80">فرصت محدود؛ همین حالا بهترین مدل‌ها را با ضمانت معتبر سفارش بده.</p>
		<div class="mt-6">
			<a href="/products?category=laptop" class="inline-flex h-11 items-center rounded-xl bg-white px-6 text-sm font-bold text-brand-700 transition hover:bg-brand-50">
				خرید لپ‌تاپ
			</a>
		</div>
	</div>
</section>