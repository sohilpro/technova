<script lang="ts">
	import { enhance } from '$app/forms';
	import { page } from '$app/state';
	import { Cpu, CircleAlert } from '@lucide/svelte';
	import type { PageProps } from './$types';
	import Button from '#lib/components/ui/Button.svelte';

	let { form }: PageProps = $props();
	let submitting = $state(false);

	const registerHref = $derived('/register' + page.url.search);

	const field =
		'h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 text-sm outline-none transition focus:border-brand-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800/80';
</script>

<svelte:head>
	<title>ورود به حساب کاربری | تک‌نووا</title>
</svelte:head>

<div class="container-page grid place-items-center py-14">
	<div class="w-full max-w-md rounded-2xl border border-slate-200/90 bg-white p-7 shadow-card sm:p-8 dark:border-slate-800 dark:bg-[#161922]">
		<div class="mb-6 flex flex-col items-center text-center">
			<a href="/" class="flex items-center gap-2">
				<span class="grid size-11 place-items-center rounded-xl bg-brand-500 text-white">
					<Cpu class="size-6" />
				</span>
				<span class="text-2xl font-black text-slate-900 dark:text-white">
					تک‌<span class="text-brand-500">نووا</span>
				</span>
			</a>
			<h1 class="mt-5 text-lg font-extrabold text-slate-900 dark:text-white">ورود به حساب کاربری</h1>
			<p class="mt-1 text-xs text-slate-500 dark:text-slate-400">سلام! برای ادامه ایمیل و رمز عبور خود را وارد کنید</p>
		</div>

		{#if form?.message}
			<div class="mb-4 flex items-center gap-2 rounded-lg bg-brand-50 px-3.5 py-2.5 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-300">
				<CircleAlert class="size-4 shrink-0" /> {form.message}
			</div>
		{/if}

		<form
			method="POST"
			class="space-y-4"
			use:enhance={() => {
				submitting = true;
				return async ({ update }) => {
					await update({ reset: false });
					submitting = false;
				};
			}}
		>
			<div>
				<label for="email" class="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">ایمیل</label>
				<input id="email" name="email" type="email" dir="ltr" autocomplete="email" value={form?.email ?? ''} class="{field} text-end" />
			</div>
			<div>
				<label for="password" class="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">رمز عبور</label>
				<input id="password" name="password" type="password" dir="ltr" autocomplete="current-password" class="{field} text-end" />
			</div>
			<Button type="submit" size="lg" class="w-full" disabled={submitting}>
				{submitting ? 'در حال ورود...' : 'ورود به تک‌نووا'}
			</Button>
		</form>

		<div class="mt-6 border-t border-slate-100 pt-5 text-center text-xs text-slate-500 dark:border-slate-800">
			هنوز حساب کاربری ندارید؟
			<a href={registerHref} class="font-bold text-brand-600 hover:underline dark:text-brand-400">ثبت‌نام کنید</a>
		</div>
	</div>
</div>
