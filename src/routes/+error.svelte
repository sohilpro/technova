<script lang="ts">
	import { page } from '$app/state';
	import Button from '#lib/components/ui/Button.svelte';
	import { toFa } from '#lib/utils.js';
</script>

<svelte:head>
	<title>{toFa(page.status)} | تک‌نووا</title>
</svelte:head>

<section class="container-page grid min-h-[60vh] place-items-center py-16 text-center">
	<div class="max-w-md rounded-2xl border border-slate-200/90 bg-white p-8 sm:p-10 dark:border-slate-800 dark:bg-[#161922]">
		<p class="text-7xl font-black text-brand-500">{toFa(page.status)}</p>
		<h1 class="mt-4 text-xl font-extrabold text-slate-900 dark:text-white">
			{page.status === 404 ? 'صفحه‌ای که دنبالش بودید پیدا نشد!' : 'خطایی رخ داد'}
		</h1>
		<p class="mt-2 text-xs leading-6 text-slate-500 dark:text-slate-400">
			{page.error?.message || 'ممکن است آدرس صفحه تغییر کرده باشد یا کالا حذف شده باشد.'}
		</p>
		<div class="mt-6 flex justify-center gap-3">
			<Button href="/">بازگشت به صفحه اصلی</Button>
			<Button href="/products" variant="outline">مشاهده محصولات</Button>
		</div>
	</div>
</section>
