<script lang="ts">
	import { page } from '$app/state';
	import Button from '#lib/components/ui/Button.svelte';
	import { toFa } from '#lib/utils.js';
</script>

<svelte:head>
	<title>{toFa(page.status)} | تک‌نووا</title>
</svelte:head>

<section class="container-page grid min-h-[60vh] place-items-center py-20 text-center">
	<div>
		<p class="gradient-text text-8xl font-extrabold">{toFa(page.status)}</p>
		<h1 class="mt-4 text-2xl font-bold">
			{page.status === 404 ? 'صفحه‌ای که دنبالش بودی پیدا نشد' : 'مشکلی پیش آمد'}
		</h1>
		<p class="mt-2 text-slate-500">{page.error?.message}</p>
		<div class="mt-8 flex justify-center gap-3">
			<Button href="/">صفحه اصلی</Button>
			<Button href="/products" variant="outline">مشاهده محصولات</Button>
		</div>
	</div>
</section>