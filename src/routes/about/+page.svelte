<script lang="ts">
	import { Boxes, Database, Container, ShieldCheck, Languages, Gauge, ShoppingCart, LayoutDashboard, Code2, Send } from '@lucide/svelte';
	import Breadcrumb from '#lib/components/ui/Breadcrumb.svelte';
	import Button from '#lib/components/ui/Button.svelte';

	const stack = [
		{ name: 'SvelteKit 3', desc: 'فریم‌ورک فول‌استک؛ SSR، فرم‌اکشن‌ها و hooks' },
		{ name: 'Svelte 5 (Runes)', desc: '$state، $derived و $effect برای state واکنشی' },
		{ name: 'Tailwind CSS 4', desc: 'سیستم طراحی سفارشی، RTL کامل و Dark Mode' },
		{ name: 'PostgreSQL + Drizzle ORM', desc: 'اسکیمای تایپ‌شده، مایگریشن خودکار و Transaction' },
		{ name: 'TypeScript', desc: 'تایپ‌سیف از دیتابیس تا رابط کاربری' },
		{ name: 'Docker', desc: 'ایمیج چندمرحله‌ای، Compose و health check' }
	];

	const features = [
		{ icon: ShoppingCart, title: 'فروشگاه کامل', text: 'لیست محصولات با فیلتر و مرتب‌سازی در URL، صفحه محصول، سبد خرید و ثبت سفارش.' },
		{ icon: LayoutDashboard, title: 'پنل مدیریت', text: 'داشبورد با نمودار، مدیریت محصولات با آپلود تصویر، دسته‌ها، سفارش‌ها و کاربران.' },
		{ icon: ShieldCheck, title: 'امنیت', text: 'هش رمز با scrypt، سشن امن در دیتابیس، محدودیت تلاش ورود، اعتبارسنجی سمت سرور و هدرهای امنیتی.' },
		{ icon: Database, title: 'یکپارچگی داده', text: 'ثبت سفارش در Transaction، کسر موجودی شرطی، و بازگشت موجودی هنگام لغو سفارش.' },
		{ icon: Languages, title: 'فارسی و RTL', text: 'ارقام و تاریخ شمسی، فونت وزیرمتن به‌صورت محلی (بدون CDN) و لایه‌ی کاملاً راست‌چین.' },
		{ icon: Gauge, title: 'سئو و کارایی', text: 'متاتگ‌های OpenGraph، داده ساختاریافته‌ی محصول، sitemap و robots پویا.' }
	];
</script>

<svelte:head>
	<title>درباره تک‌نووا | فروشگاه تخصصی لوازم دیجیتال</title>
	<meta name="description" content="تک‌نووا یک فروشگاه اینترنتی لوازم دیجیتال با SvelteKit، Drizzle و Docker است." />
</svelte:head>

<div class="container-page py-8">
	<Breadcrumb items={[{ label: 'خانه', href: '/' }, { label: 'درباره تک‌نووا' }]} />

	<section class="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-[#161922]">
		<span class="inline-flex items-center gap-2 rounded-md bg-brand-50 px-3 py-1 text-xs font-bold text-brand-600 dark:bg-brand-500/15 dark:text-brand-300">
			<Boxes class="size-4" /> معرفی فروشگاه تک‌نووا
		</span>
		<h1 class="mt-4 text-2xl leading-10 font-black text-slate-900 sm:text-3xl dark:text-white">
			فروشگاه تخصصی <span class="text-brand-500">تک‌نووا</span>؛ خرید مطمئن کالای دیجیتال
		</h1>
		<p class="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
			تک‌نووا یک فروشگاه اینترنتی لوازم دیجیتال است که با هدف ارائه تجربه خرید سریع، شفاف و مشابه فروشگاه‌های
			معتبر ایرانی طراحی و پیاده‌سازی شده است. این پروژه به‌عنوان نمونه‌کار کامل با SvelteKit ساخته شده و
			داده‌های آن آزمایشی است.
		</p>
		<div class="mt-6 flex flex-wrap items-center gap-3">
			<Button href="/products">مشاهده فروشگاه</Button>
			<Button href="/login" variant="outline">ورود به حساب / پنل</Button>
		</div>

		<div class="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5 text-xs dark:border-slate-800">
			<span class="font-bold text-slate-700 dark:text-slate-200">
				توسعه‌دهنده: <span dir="ltr" class="text-brand-600 dark:text-brand-400">sohilpro</span>
			</span>
			<a
				href="https://github.com/sohilpro"
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
			>
				<Code2 class="size-3.5 text-slate-500" />
				<span dir="ltr">github.com/sohilpro</span>
			</a>
			<a
				href="https://t.me/sohilpro"
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 font-semibold text-sky-700 transition hover:bg-sky-100 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300"
			>
				<Send class="size-3.5" />
				<span dir="ltr">t.me/sohilpro</span>
			</a>
		</div>
	</section>

	<section class="mt-10">
		<h2 class="mb-5 text-lg font-extrabold text-slate-900 dark:text-white">امکانات و قابلیت‌های فروشگاه</h2>
		<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{#each features as f}
				<div class="rounded-xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#161922]">
					<span class="grid size-10 place-items-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300">
						<f.icon class="size-5" />
					</span>
					<h3 class="mt-3.5 text-sm font-extrabold">{f.title}</h3>
					<p class="mt-1.5 text-xs leading-6 text-slate-500 dark:text-slate-400">{f.text}</p>
				</div>
			{/each}
		</div>
	</section>

	<section class="mt-10">
		<h2 class="mb-5 flex items-center gap-2 text-lg font-extrabold text-slate-900 dark:text-white">
			<Container class="size-5 text-brand-500" /> تکنولوژی‌های به‌کاررفته
		</h2>
		<div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
			{#each stack as s}
				<div class="rounded-xl border border-slate-200/90 bg-white p-4 dark:border-slate-800 dark:bg-[#161922]">
					<p class="text-sm font-bold text-brand-600 dark:text-brand-400" dir="ltr">{s.name}</p>
					<p class="mt-1 text-xs text-slate-500 dark:text-slate-400">{s.desc}</p>
				</div>
			{/each}
		</div>
	</section>
</div>
