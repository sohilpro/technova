<script lang="ts">
	import { enhance } from '$app/forms';
	import { page } from '$app/state';
	import { Cpu } from '@lucide/svelte';
	import type { PageProps } from './$types';
	import Button from '#lib/components/ui/Button.svelte';

	let { form }: PageProps = $props();
	let submitting = $state(false);

	const loginHref = $derived('/login' + page.url.search);

	const field =
		'h-11 w-full rounded-lg border bg-slate-50 px-3.5 text-sm outline-none transition focus:bg-white dark:bg-slate-800/80';
	const ok = 'border-slate-200 focus:border-brand-400 dark:border-slate-700';
	const bad = 'border-brand-500';
</script>

<svelte:head>
	<title>ثبت‌نام | تک‌نووا</title>
</svelte:head>

<div class="container-page grid place-items-center py-12">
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
			<h1 class="mt-5 text-lg font-extrabold text-slate-900 dark:text-white">ایجاد حساب کاربری</h1>
			<p class="mt-1 text-xs text-slate-500 dark:text-slate-400">در کمتر از یک دقیقه عضو تک‌نووا شوید</p>
		</div>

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
				<label for="name" class="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">نام و نام خانوادگی</label>
				<input id="name" name="name" autocomplete="name" value={form?.values?.name ?? ''} class="{field} {form?.errors?.name ? bad : ok}" />
				{#if form?.errors?.name}<p class="mt-1 text-xs text-brand-600">{form.errors.name}</p>{/if}
			</div>
			<div>
				<label for="email" class="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">ایمیل</label>
				<input id="email" name="email" type="email" dir="ltr" autocomplete="email" value={form?.values?.email ?? ''} class="{field} text-end {form?.errors?.email ? bad : ok}" />
				{#if form?.errors?.email}<p class="mt-1 text-xs text-brand-600">{form.errors.email}</p>{/if}
			</div>
			<div>
				<label for="password" class="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">رمز عبور</label>
				<input id="password" name="password" type="password" dir="ltr" autocomplete="new-password" class="{field} text-end {form?.errors?.password ? bad : ok}" />
				{#if form?.errors?.password}<p class="mt-1 text-xs text-brand-600">{form.errors.password}</p>{/if}
			</div>
			<div>
				<label for="confirm" class="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">تکرار رمز عبور</label>
				<input id="confirm" name="confirm" type="password" dir="ltr" autocomplete="new-password" class="{field} text-end {form?.errors?.confirm ? bad : ok}" />
				{#if form?.errors?.confirm}<p class="mt-1 text-xs text-brand-600">{form.errors.confirm}</p>{/if}
			</div>

			<Button type="submit" size="lg" class="w-full" disabled={submitting}>
				{submitting ? 'در حال ثبت‌نام...' : 'تکمیل ثبت‌نام'}
			</Button>
		</form>

		<div class="mt-6 border-t border-slate-100 pt-5 text-center text-xs text-slate-500 dark:border-slate-800">
			قبلاً ثبت‌نام کرده‌اید؟
			<a href={loginHref} class="font-bold text-brand-600 hover:underline dark:text-brand-400">وارد شوید</a>
		</div>
	</div>
</div>
