<script lang="ts">
	import { Cpu, ArrowUp, Truck, Headset, RotateCcw, ShieldCheck, Phone, Mail, MapPin } from '@lucide/svelte';
	import type { CategoryWithCount } from '#lib/types.js';
	import { toFa } from '#lib/utils.js';

	let { categories = [] }: { categories?: CategoryWithCount[] } = $props();

	const year = toFa(1405);

	const guarantees = [
		{ icon: Truck, title: 'امکان تحویل اکسپرس', desc: 'ارسال سریع به سراسر کشور' },
		{ icon: Headset, title: 'پشتیبانی ۲۴ ساعته', desc: '۷ روز هفته، پاسخگوی شما هستیم' },
		{ icon: RotateCcw, title: 'ضمانت ۷ روز بازگشت', desc: 'بازگشت کالا در صورت مغایرت' },
		{ icon: ShieldCheck, title: 'ضمانت اصل بودن کالا', desc: 'گارانتی معتبر شرکتی و رجیستری' }
	];

	function scrollToTop() {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}
</script>

<footer class="mt-16 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#14171f]">
	<div class="container-page py-10">
		<div class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6 dark:border-slate-800">
			<div class="flex items-center gap-3">
				<span class="grid size-10 place-items-center rounded-xl bg-brand-500 text-white">
					<Cpu class="size-5" />
				</span>
				<div>
					<p class="text-xl font-black text-slate-900 dark:text-white">
						تک‌<span class="text-brand-500">نووا</span>
					</p>
					<p class="text-xs text-slate-500 dark:text-slate-400">مرجع تخصصی خرید موبایل، لپ‌تاپ و گجت‌های هوشمند</p>
				</div>
			</div>

			<button
				onclick={scrollToTop}
				class="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 px-4 text-xs font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
			>
				بازگشت به بالا
				<ArrowUp class="size-4" />
			</button>
		</div>

		<div class="flex flex-wrap items-center gap-x-6 gap-y-2 py-5 text-xs text-slate-500 dark:text-slate-400">
			<span class="flex items-center gap-1.5">
				<Phone class="size-4 text-slate-400" />
				تلفن پشتیبانی: <strong dir="ltr" class="text-slate-800 dark:text-slate-200">۰{toFa(21)}-{toFa(12345678)}</strong>
			</span>
			<span class="hidden h-3.5 w-px bg-slate-200 sm:block dark:bg-slate-700"></span>
			<span>۷ روز هفته، از ساعت {toFa(9)} تا {toFa(21)} پاسخگوی شما هستیم</span>
			<span class="hidden h-3.5 w-px bg-slate-200 sm:block dark:bg-slate-700"></span>
			<span class="flex items-center gap-1.5">
				<Mail class="size-4 text-slate-400" />
				ایمیل: <span dir="ltr">support@technova.example</span>
			</span>
		</div>

		<div class="grid grid-cols-2 gap-4 border-y border-slate-100 py-7 lg:grid-cols-4 dark:border-slate-800">
			{#each guarantees as g}
				<div class="flex items-center gap-3">
					<div class="grid size-12 shrink-0 place-items-center rounded-xl bg-slate-50 text-brand-500 dark:bg-slate-800/80">
						<g.icon class="size-6" strokeWidth={1.6} />
					</div>
					<div>
						<p class="text-xs font-bold text-slate-800 sm:text-sm dark:text-slate-100">{g.title}</p>
						<p class="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{g.desc}</p>
					</div>
				</div>
			{/each}
		</div>

		<div class="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
			<div>
				<h3 class="mb-4 text-sm font-extrabold text-slate-900 dark:text-white">با تک‌نووا</h3>
				<ul class="space-y-2.5 text-[13px] text-slate-500 dark:text-slate-400">
					<li><a class="transition hover:text-brand-500" href="/about">درباره تک‌نووا</a></li>
					<li><a class="transition hover:text-brand-500" href="/products">فروشگاه کالاهای دیجیتال</a></li>
					<li><a class="transition hover:text-brand-500" href="/products?onSale=1">پیشنهادهای شگفت‌انگیز</a></li>
					<li><a class="transition hover:text-brand-500" href="/compare">مقایسه محصولات</a></li>
					<li><a class="transition hover:text-brand-500" href="/wishlist">لیست علاقه‌مندی‌ها</a></li>
				</ul>
			</div>

			<div>
				<h3 class="mb-4 text-sm font-extrabold text-slate-900 dark:text-white">دسته‌بندی‌های فروشگاه</h3>
				<ul class="space-y-2.5 text-[13px] text-slate-500 dark:text-slate-400">
					{#each categories.slice(0, 5) as cat}
						<li>
							<a class="transition hover:text-brand-500" href="/products?category={cat.slug}">{cat.name}</a>
						</li>
					{/each}
				</ul>
			</div>

			<div>
				<h3 class="mb-4 text-sm font-extrabold text-slate-900 dark:text-white">خدمات مشتریان</h3>
				<ul class="space-y-2.5 text-[13px] text-slate-500 dark:text-slate-400">
					<li><a class="transition hover:text-brand-500" href="/account">پیگیری سفارش‌ها</a></li>
					<li><a class="transition hover:text-brand-500" href="/cart">مشاهده سبد خرید</a></li>
					<li><a class="transition hover:text-brand-500" href="/products?sort=discount">تخفیف‌های ویژه</a></li>
					<li class="flex items-center gap-1.5 text-slate-500">
						<MapPin class="size-4 shrink-0 text-slate-400" />
						تهران، خیابان ولیعصر، برج فناوری
					</li>
				</ul>
			</div>

			<div>
				<h3 class="mb-4 text-sm font-extrabold text-slate-900 dark:text-white">مجوزها و اعتماد</h3>
				<div class="flex flex-wrap gap-3">
					<div class="flex h-24 w-24 flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50/70 p-2 text-center dark:border-slate-700 dark:bg-slate-800/50">
						<ShieldCheck class="size-7 text-sky-600 dark:text-sky-400" strokeWidth={1.6} />
						<span class="mt-1.5 text-[10px] font-bold text-slate-700 dark:text-slate-300">نماد اعتماد</span>
						<span class="text-[9px] text-slate-400">الکترونیکی (نمایشی)</span>
					</div>
					<div class="flex h-24 w-24 flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50/70 p-2 text-center dark:border-slate-700 dark:bg-slate-800/50">
						<ShieldCheck class="size-7 text-emerald-600 dark:text-emerald-400" strokeWidth={1.6} />
						<span class="mt-1.5 text-[10px] font-bold text-slate-700 dark:text-slate-300">نشان ساماندهی</span>
						<span class="text-[9px] text-slate-400">فروشگاه معتبر</span>
					</div>
				</div>
				<p class="mt-3 text-[11px] leading-5 text-slate-400">
					تمامی کالاها دارای ضمانت اصالت و کد رجیستری معتبر هستند.
				</p>
			</div>
		</div>
	</div>

	<div class="border-t border-slate-100 bg-slate-50 py-4 text-xs text-slate-500 dark:border-slate-800 dark:bg-[#0f1117] dark:text-slate-400">
		<div class="container-page flex flex-wrap items-center justify-between gap-3 text-center sm:text-start">
			<p>
				© {year} فروشگاه اینترنتی <strong class="text-slate-700 dark:text-slate-200">تک‌نووا</strong> — تمامی حقوق محفوظ است.
			</p>
			<div class="mx-auto flex flex-wrap items-center justify-center gap-3 sm:mx-0">
				<span>
					طراحی و توسعه: <strong dir="ltr" class="text-slate-700 dark:text-slate-200">sohilpro</strong>
				</span>
				<span class="h-3 w-px bg-slate-300 dark:bg-slate-700"></span>
				<a
					href="https://github.com/sohilpro"
					target="_blank"
					rel="noopener noreferrer"
					dir="ltr"
					class="font-semibold text-slate-600 transition hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-400"
				>
					GitHub: @sohilpro
				</a>
				<span class="h-3 w-px bg-slate-300 dark:bg-slate-700"></span>
				<a
					href="https://t.me/sohilpro"
					target="_blank"
					rel="noopener noreferrer"
					dir="ltr"
					class="font-semibold text-sky-600 transition hover:underline dark:text-sky-400"
				>
					Telegram: @sohilpro
				</a>
			</div>
		</div>
	</div>
</footer>
