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
		'h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-brand-400 focus:bg-white focus:ring-4 focus:ring-brand-500/10 dark:border-slate-700 dark:bg-slate-800';
</script>

<svelte:head>
	<title>ورود | تک‌نووا</title>
</svelte:head>

<div class="container-page grid place-items-center py-16">
	<div class="w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-8 shadow-card dark:border-slate-800 dark:bg-slate-900">
		<div class="mb-6 text-center">
			<span class="gradient-brand mx-auto grid size-14 place-items-center rounded-2xl text-white shadow-soft"><Cpu class="size-7" /></span>
			<h1 class="mt-4 text-2xl font-extrabold">ورود به حساب</h1>
			<p class="mt-1 text-sm text-slate-500">خوش برگشتی!</p>
		</div>

		{#if form?.message}
			<div class="mb-4 flex items-center gap-2 rounded-xl bg-spark-500/10 px-4 py-3 text-sm text-spark-600">
				<CircleAlert class="size-5 shrink-0" /> {form.message}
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
				<label for="email" class="mb-2 block text-sm font-medium">ایمیل</label>
				<input id="email" name="email" type="email" dir="ltr" autocomplete="email" value={form?.email ?? ''} class="{field} text-end" />
			</div>
			<div>
				<label for="password" class="mb-2 block text-sm font-medium">رمز عبور</label>
				<input id="password" name="password" type="password" dir="ltr" autocomplete="current-password" class="{field} text-end" />
			</div>
			<Button type="submit" size="lg" class="w-full" disabled={submitting}>{submitting ? 'در حال ورود...' : 'ورود'}</Button>
		</form>

		<p class="mt-6 text-center text-sm text-slate-500">
			حساب نداری؟ <a href={registerHref} class="font-semibold text-brand-600 hover:underline">ثبت‌نام کن</a>
		</p>
	</div>
</div>