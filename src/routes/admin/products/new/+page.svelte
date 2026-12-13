<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';
	import ProductForm from '#lib/components/admin/ProductForm.svelte';
	import Button from '#lib/components/ui/Button.svelte';

	let { data, form }: PageProps = $props();
	let submitting = $state(false);
</script>

<svelte:head>
	<title>محصول جدید | پنل مدیریت</title>
</svelte:head>

<div class="mb-6 flex items-center justify-between">
	<h1 class="text-2xl font-extrabold">محصول جدید</h1>
	<a href="/admin/products" class="text-sm text-slate-500 hover:text-brand-600">بازگشت به لیست</a>
</div>

<form
	method="POST"
	enctype="multipart/form-data"
	use:enhance={() => {
		submitting = true;
		return async ({ update }) => {
			await update({ reset: false });
			submitting = false;
		};
	}}
>
	<ProductForm values={form?.values ?? data.values} errors={form?.errors ?? {}} categories={data.categories} />

	<div class="mt-6 flex justify-end gap-3">
		<Button href="/admin/products" variant="outline">انصراف</Button>
		<Button type="submit" disabled={submitting}>{submitting ? 'در حال ذخیره...' : 'ذخیره محصول'}</Button>
	</div>
</form>