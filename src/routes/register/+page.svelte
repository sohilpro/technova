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
		'h-12 w-full rounded-xl border bg-slate-50 px-4 text-sm outline-none transition focus:bg-white focus:ring-4 focus:ring-brand-500/10 dark:bg-slate-800';
	const ok = 'border-slate-200 focus:border-brand-400 dark:border-slate-700';
	const bad = 'border-spark-500';
</script>

<svelte:head>
	<title>ثبت‌نام | تک‌نووا</title>
</svelte:head>

<div class="container-page grid place-items-center py-12">
	<div class="w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-8 shadow-card dark:border-slate-800 dark:bg-slate-900">
		<div class="mb-6 text-center">
			<span class="gradient-brand mx-auto grid size-14 place-items-center rounded-2xl text-white shadow-soft"><Cpu class="size-7" /></span>
			<h1 class="mt-4 text-2xl font-extrabold">ساخت حساب کاربری</h1>
			<p class="mt-1 text-sm text-slate-500">در چند ثانیه عضو تک‌نووا شو</p>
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
				<label for="name" class="mb-2 block text-sm font-medium">نام و نام خانوادگی</label>
				<input id="name" name="name" autocomplete="name" value={form?.values?.name ?? ''} class="{field} {form?.errors?.name ? bad : ok}" />
				{#if form?.errors?.name}<p class="mt-1.5 text-xs text-spark-600">{form.errors.name}</p>{/if}
			</div>
			<div>
				<label for="email" class="mb-2 block text-sm font-medium">ایمیل</label>
				<input id="email" name="email" type="email" dir="ltr" autocomplete="email" value={form?.values?.email ?? ''} class="{field} text-end {form?.errors?.email ? bad : ok}" />
				{#if form?.errors?.email}<p class="mt-1.5 text-xs text-spark-600">{form.errors.email}</p>{/if}
			</div>
			<div>
				<label for="password" class="mb-2 block text-sm font-medium">رمز عبور</label>
				<input id="password" name="password" type="password" dir="ltr" autocomplete="new-password" class="{field} text-end {form?.errors?.password ? bad : ok}" />
				{#if form?.errors?.password}<p class="mt-1.5 text-xs text-spark-600">{form.errors.password}</p>{/if}
			</div>
			<div>
				<label for="confirm" class="mb-2 block text-sm font-medium">تکرار رمز عبور</label>
				<input id="confirm" name="confirm" type="password" dir="ltr" autocomplete="new-password" class="{field} text-end {form?.errors?.confirm ? bad : ok}" />
				{#if form?.errors?.confirm}<p class="mt-1.5 text-xs text-spark-600">{form.errors.confirm}</p>{/if}
			</div>

			<Button type="submit" size="lg" class="w-full" disabled={submitting}>{submitting ? 'در حال ثبت‌نام...' : 'ثبت‌نام'}</Button>
		</form>

		<p class="mt-6 text-center text-sm text-slate-500">
			قبلاً ثبت‌نام کرده‌ای؟ <a href={loginHref} class="font-semibold text-brand-600 hover:underline">وارد شو</a>
		</p>
	</div>
</div>