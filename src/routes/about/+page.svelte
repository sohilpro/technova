<script lang="ts">
	import { Boxes, Database, Container, ShieldCheck, Languages, Gauge, ShoppingCart, LayoutDashboard } from '@lucide/svelte';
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
	<title>درباره پروژه | تک‌نووا</title>
	<meta name="description" content="تک‌نووا یک نمونه‌کار فروشگاه اینترنتی لوازم دیجیتال با SvelteKit، Drizzle و Docker است." />
</svelte:head>

<div class="container-page py-10">
	<Breadcrumb items={[{ label: 'خانه', href: '/' }, { label: 'درباره پروژه' }]} />

	<section class="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-8 sm:p-12 dark:border-slate-800 dark:bg-slate-900">
		<div class="pointer-events-none absolute -top-20 inset-e-10 size-64 rounded-full bg-brand-400/20 blur-3xl"></div>
		<span class="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 text-xs font-semibold text-brand-700 dark:bg-brand-500/15 dark:text-brand-200">
			<Boxes class="size-4" /> نمونه‌کار SvelteKit
		</span>
		<h1 class="mt-5 text-3xl leading-[1.5] font-extrabold sm:text-4xl">
			فروشگاه <span class="gradient-text">تک‌نووا</span>؛ یک پروژه‌ی کامل از صفر تا Docker
		</h1>
		<p class="mt-4 max-w-2xl leading-8 text-slate-500 dark:text-slate-400">
			تک‌نووا یک فروشگاه اینترنتی لوازم دیجیتال است که به‌عنوان نمونه‌کار ساخته شده تا نشان دهد یک محصول واقعی با
			SvelteKit و مدرن‌ترین ابزارهای اکوسیستم آن چگونه طراحی، پیاده‌سازی و دیپلوی می‌شود. داده‌های فروشگاه نمونه است و
			درگاه پرداخت واقعی ندارد.
		</p>
		<div class="mt-7 flex flex-wrap gap-3">
			<Button href="/products">مشاهده فروشگاه</Button>
			<Button href="/login" variant="outline">ورود به پنل مدیریت</Button>
		</div>
	</section>

	<section class="mt-14">
		<h2 class="mb-6 text-xl font-extrabold">امکانات</h2>
		<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{#each features as f}
				<div class="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
					<span class="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-200"><f.icon class="size-6" /></span>
					<h3 class="mt-4 font-bold">{f.title}</h3>
					<p class="mt-2 text-sm leading-7 text-slate-500 dark:text-slate-400">{f.text}</p>
				</div>
			{/each}
		</div>
	</section>

	<section class="mt-14">
		<h2 class="mb-6 flex items-center gap-2 text-xl font-extrabold"><Container class="size-6 text-brand-500" /> تکنولوژی‌ها</h2>
		<div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
			{#each stack as s}
				<div class="rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
					<p class="font-bold text-brand-700 dark:text-brand-300" dir="ltr">{s.name}</p>
					<p class="mt-1 text-sm text-slate-500 dark:text-slate-400">{s.desc}</p>
				</div>
			{/each}
		</div>
	</section>
</div>