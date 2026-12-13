<script lang="ts">
	import { onMount } from 'svelte';
	import {
		ChevronLeft,
		Flame,
		Truck,
		ShieldCheck,
		BadgePercent,
		Headset,
		Smartphone,
		Laptop,
		Sparkles
	} from '@lucide/svelte';
	import ProductCard from '#lib/components/shop/ProductCard.svelte';
	import { getCategoryIcon } from '#lib/icons.js';
	import type { PageProps } from './$types';
	import { formatPrice, discountPercent, toFa } from '#lib/utils.js';

	let { data }: PageProps = $props();

	// تایمر شمارش معکوس برای باکس شگفت‌انگیزها (تا پایان روز)
	let secondsLeft = $state(5 * 3600 + 42 * 60 + 18);

	onMount(() => {
		const id = setInterval(() => {
			secondsLeft = secondsLeft > 0 ? secondsLeft - 1 : 6 * 3600;
		}, 1000);
		return () => clearInterval(id);
	});

	const pad2 = (n: number) => (n < 10 ? '۰' + toFa(n) : toFa(n));
	const hh = $derived(pad2(Math.floor(secondsLeft / 3600)));
	const mm = $derived(pad2(Math.floor((secondsLeft % 3600) / 60)));
	const ss = $derived(pad2(secondsLeft % 60));

	const features = [
		{ icon: Truck, title: 'ارسال اکسپرس رایگان', desc: 'تحویل فوری در تهران و ارسال به سراسر کشور' },
		{ icon: ShieldCheck, title: 'ضمانت اصالت و رجیستری', desc: 'تمامی کالاها با گارانتی معتبر شرکتی' },
		{ icon: BadgePercent, title: 'تضمین بهترین قیمت', desc: 'قیمت‌گذاری شفاف و تخفیف‌های روزانه' },
		{ icon: Headset, title: 'مشاوره تخصصی خرید', desc: 'پاسخگویی ۷ روز هفته از ۹ تا ۲۱' }
	];
</script>

<!-- بخش اول: بنر اصلی و باکس‌های تبلیغاتی کنار (سبک فروشگاه‌های دیجیتال ایرانی) -->
<section class="container-page pt-5">
	<div class="grid gap-4 lg:grid-cols-12">
		<!-- بنر بزرگ اصلی -->
		<div
			class="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-[#181c26] p-6 text-white sm:p-10 lg:col-span-8"
		>
			<div class="relative z-10 max-w-xl">
				<span
					class="inline-flex items-center gap-1.5 rounded-md bg-brand-500 px-3 py-1 text-xs font-bold text-white"
				>
					<Sparkles class="size-3.5" /> جشنواره فروش ویژه زمستانه تک‌نووا
				</span>
				<h1 class="mt-4 text-2xl leading-10 font-black sm:text-4xl sm:leading-[1.35]">
					پرچمداران دنیای دیجیتال با گارانتی اصلی و ارسال رایگان
				</h1>
				<p class="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
					جدیدترین گوشی‌های موبایل، لپ‌تاپ‌های مهندسی و گیمینگ، تبلت و ساعت‌های هوشمند را با تضمین اصالت و
					بهترین قیمت بازار تهیه کنید.
				</p>
				<div class="mt-6 flex flex-wrap items-center gap-3">
					<a
						href="/products"
						class="inline-flex h-11 items-center gap-2 rounded-lg bg-brand-500 px-6 text-sm font-bold text-white transition hover:bg-brand-600"
					>
						مشاهده همه کالاها
						<ChevronLeft class="size-4" />
					</a>
					<a
						href="/products?onSale=1"
						class="inline-flex h-11 items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-5 text-sm font-bold text-white transition hover:bg-white/20"
					>
						پیشنهادهای شگفت‌انگیز
					</a>
				</div>
			</div>

			<!-- نوار آمار اعتماد پایین بنر -->
			<div class="relative z-10 mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-5 text-xs sm:max-w-md">
				<div>
					<p class="text-lg font-extrabold text-white sm:text-xl">+{toFa(2500)}</p>
					<p class="text-slate-400">کالای دیجیتال اصل</p>
				</div>
				<div>
					<p class="text-lg font-extrabold text-white sm:text-xl">{toFa(18)} ماه</p>
					<p class="text-slate-400">گارانتی معتبر شرکتی</p>
				</div>
				<div>
					<p class="text-lg font-extrabold text-white sm:text-xl">۷ روز</p>
					<p class="text-slate-400">ضمانت بازگشت کالا</p>
				</div>
			</div>
		</div>

		<!-- دو بنر کوچک کناری -->
		<div class="grid gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
			<a
				href="/products?category=mobile"
				class="group relative flex items-center justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-brand-300 hover:shadow-soft dark:border-slate-800 dark:bg-[#161922]"
			>
				<div>
					<span class="rounded-md bg-brand-50 px-2.5 py-1 text-[11px] font-bold text-brand-600 dark:bg-brand-500/15 dark:text-brand-300">
						رجیستر شده + گارانتی
					</span>
					<h2 class="mt-3 text-lg font-extrabold text-slate-900 dark:text-white">گوشی‌های پرچمدار و میان‌رده</h2>
					<p class="mt-1 text-xs text-slate-500 dark:text-slate-400">اپل، سامسونگ، شیائومی و پیکسل</p>
					<span class="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-600 group-hover:gap-2 transition-all dark:text-brand-400">
						خرید موبایل <ChevronLeft class="size-4" />
					</span>
				</div>
				<div class="grid size-16 shrink-0 place-items-center rounded-2xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
					<Smartphone class="size-8" strokeWidth={1.5} />
				</div>
			</a>

			<a
				href="/products?category=laptop"
				class="group relative flex items-center justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-brand-300 hover:shadow-soft dark:border-slate-800 dark:bg-[#161922]"
			>
				<div>
					<span class="rounded-md bg-sky-50 px-2.5 py-1 text-[11px] font-bold text-sky-700 dark:bg-sky-500/15 dark:text-sky-300">
						تا {toFa(30)}٪ تخفیف ویژه
					</span>
					<h2 class="mt-3 text-lg font-extrabold text-slate-900 dark:text-white">لپ‌تاپ‌های گیمینگ و مهندسی</h2>
					<p class="mt-1 text-xs text-slate-500 dark:text-slate-400">مک‌بوک، ایسوس، لنوو و اچ‌پی</p>
					<span class="mt-4 inline-flex items-center gap-1 text-xs font-bold text-sky-600 group-hover:gap-2 transition-all dark:text-sky-400">
						مشاهده لپ‌تاپ‌ها <ChevronLeft class="size-4" />
					</span>
				</div>
				<div class="grid size-16 shrink-0 place-items-center rounded-2xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
					<Laptop class="size-8" strokeWidth={1.5} />
				</div>
			</a>
		</div>
	</div>
</section>

<!-- بخش دوم: نوار اعتماد ۴ گانه -->
<section class="container-page mt-6">
	<div class="grid grid-cols-2 gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 lg:grid-cols-4 dark:border-slate-800 dark:bg-[#161922]">
		{#each features as f}
			<div class="flex items-center gap-3 p-1.5">
				<span class="grid size-11 shrink-0 place-items-center rounded-xl bg-slate-100 text-brand-500 dark:bg-slate-800">
					<f.icon class="size-5" />
				</span>
				<div>
					<h3 class="text-xs font-bold text-slate-800 sm:text-sm dark:text-slate-100">{f.title}</h3>
					<p class="mt-0.5 hidden text-[11px] text-slate-500 sm:block dark:text-slate-400">{f.desc}</p>
				</div>
			</div>
		{/each}
	</div>
</section>

<!-- بخش سوم: پیشنهاد شگفت‌انگیز (نوار قرمز معروف فروشگاه‌های ایرانی) -->
{#if data.discountedProducts.length > 0}
	<section class="container-page mt-8">
		<div class="rounded-2xl bg-brand-500 p-4 sm:p-5">
			<div class="no-scrollbar flex items-stretch gap-3 overflow-x-auto pb-1">
				<!-- ستون عنوان و تایمر -->
				<div class="flex w-40 shrink-0 flex-col items-center justify-between py-4 text-center text-white sm:w-44">
					<div>
						<Flame class="mx-auto size-9" />
						<h2 class="mt-2 text-lg leading-7 font-black">پیشنهاد شگفت‌انگیز</h2>
					</div>

					<div class="my-4 flex items-center gap-1 text-xs font-bold" dir="ltr">
						<span class="grid size-8 place-items-center rounded-md bg-white text-slate-900">{hh}</span>
						<span>:</span>
						<span class="grid size-8 place-items-center rounded-md bg-white text-slate-900">{mm}</span>
						<span>:</span>
						<span class="grid size-8 place-items-center rounded-md bg-white text-slate-900">{ss}</span>
					</div>

					<a
						href="/products?onSale=1"
						class="inline-flex items-center gap-1 text-xs font-bold text-white/95 hover:text-white"
					>
						مشاهده همه
						<ChevronLeft class="size-4" />
					</a>
				</div>

				<!-- کارت‌های تخفیف‌دار -->
				{#each data.discountedProducts as product (product.id)}
					{@const Icon = getCategoryIcon(product.categoryIcon)}
					{@const discount = discountPercent(product.price, product.oldPrice)}
					<a
						href="/products/{product.slug}"
						class="group flex w-44 shrink-0 flex-col rounded-xl bg-white p-3 transition hover:shadow-md sm:w-48 dark:bg-[#161922]"
					>
						<div class="relative grid aspect-square place-items-center rounded-lg bg-slate-50 p-3 dark:bg-slate-800/50">
							{#if product.image}
								<img
									src={product.image}
									alt={product.name}
									loading="lazy"
									class="size-full object-contain transition-transform duration-300 group-hover:scale-105"
								/>
							{:else}
								<Icon class="size-16 text-slate-400" strokeWidth={1.3} />
							{/if}
						</div>

						<h3 class="mt-2.5 line-clamp-2 min-h-[2.4rem] text-xs leading-5 font-semibold text-slate-800 dark:text-slate-100">
							{product.name}
						</h3>

						<div class="mt-auto pt-3">
							<div class="flex items-center justify-between gap-1">
								{#if discount > 0}
									<span class="rounded-full bg-brand-500 px-2 py-0.5 text-[11px] font-bold text-white">
										{toFa(discount)}٪
									</span>
								{:else}
									<span></span>
								{/if}
								<p class="text-sm font-extrabold text-slate-900 dark:text-white">
									{formatPrice(product.price)} <span class="text-[10px] font-normal text-slate-500">تومان</span>
								</p>
							</div>
							{#if product.oldPrice}
								<p class="mt-0.5 text-end text-[11px] text-slate-400 line-through">
									{formatPrice(product.oldPrice)}
								</p>
							{/if}
						</div>
					</a>
				{/each}
			</div>
		</div>
	</section>
{/if}

<!-- بخش چهارم: دسته‌بندی‌های فروشگاه -->
<section class="container-page mt-12">
	<div class="mb-5 flex items-center justify-between">
		<h2 class="text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">خرید بر اساس دسته‌بندی</h2>
		<a href="/products" class="inline-flex items-center gap-1 text-xs font-bold text-brand-600 hover:underline dark:text-brand-400">
			همه دسته‌ها <ChevronLeft class="size-4" />
		</a>
	</div>

	<div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
		{#each data.categories as cat}
			{@const Icon = getCategoryIcon(cat.icon)}
			<a
				href="/products?category={cat.slug}"
				class="group flex flex-col items-center gap-3 rounded-xl border border-slate-200/80 bg-white p-4 text-center transition hover:border-brand-300 hover:shadow-soft dark:border-slate-800 dark:bg-[#161922]"
			>
				<span
					class="grid size-14 place-items-center rounded-full bg-slate-100 text-slate-700 transition-colors group-hover:bg-brand-50 group-hover:text-brand-600 dark:bg-slate-800 dark:text-slate-200 dark:group-hover:bg-brand-500/15 dark:group-hover:text-brand-400"
				>
					<Icon class="size-7" strokeWidth={1.5} />
				</span>
				<div>
					<h3 class="text-sm font-bold text-slate-800 dark:text-slate-100">{cat.name}</h3>
					<p class="mt-0.5 text-[11px] text-slate-400">{toFa(cat.productCount)} کالا</p>
				</div>
			</a>
		{/each}
	</div>
</section>

<!-- بخش پنجم: محصولات منتخب و پرفروش -->
<section class="container-page mt-12">
	<div class="mb-5 flex items-center justify-between">
		<div>
			<h2 class="text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">منتخب و پرفروش‌ترین کالاها</h2>
			<p class="mt-0.5 text-xs text-slate-500 dark:text-slate-400">پیشنهاد کارشناسان تک‌نووا با گارانتی معتبر</p>
		</div>
		<a
			href="/products"
			class="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:border-brand-300 hover:text-brand-600 dark:border-slate-700 dark:bg-[#161922] dark:text-slate-200"
		>
			مشاهده همه <ChevronLeft class="size-4" />
		</a>
	</div>

	<div class="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
		{#each data.featuredProducts as product (product.id)}
			<ProductCard {product} />
		{/each}
	</div>
</section>

<!-- بخش ششم: بنرهای تبلیغاتی دوگانه -->
<section class="container-page mt-12">
	<div class="grid gap-4 md:grid-cols-2">
		<div class="flex items-center justify-between rounded-2xl bg-slate-900 p-6 text-white sm:p-8 dark:bg-[#1a1f2c]">
			<div>
				<span class="text-xs font-bold text-brand-400">لوازم جانبی و صدا</span>
				<h3 class="mt-1.5 text-xl font-extrabold">بهترین هدفون‌ها و ساعت‌های هوشمند</h3>
				<p class="mt-1.5 text-xs text-slate-300">کیفیت صدای بی‌نظیر و پایش سلامت روزانه</p>
				<a
					href="/products?category=audio"
					class="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-bold text-slate-900 transition hover:bg-slate-100"
				>
					مشاهده محصولات <ChevronLeft class="size-4" />
				</a>
			</div>
		</div>

		<div class="flex items-center justify-between rounded-2xl bg-brand-600 p-6 text-white sm:p-8">
			<div>
				<span class="text-xs font-bold text-brand-100">دنیای گیمینگ</span>
				<h3 class="mt-1.5 text-xl font-extrabold">تجهیزات حرفه‌ای بازی و کنسول</h3>
				<p class="mt-1.5 text-xs text-brand-100">ارسال فوری با بسته‌بندی ایمن و بیمه کالا</p>
				<a
					href="/products?category=gaming"
					class="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-bold text-brand-600 transition hover:bg-brand-50"
				>
					خرید تجهیزات گیمینگ <ChevronLeft class="size-4" />
				</a>
			</div>
		</div>
	</div>
</section>
