<script lang="ts">
	import { enhance } from '$app/forms';
	import { ExternalLink } from '@lucide/svelte';
	import type { PageProps } from './$types';
	import ProductForm from '#lib/components/admin/ProductForm.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import { toast } from '#lib/stores/toast.svelte.js';

	let { data, form }: PageProps = $props();
	let submitting = $state(false);
</script>

<svelte:head>
	<title>ویرایش محصول | پنل مدیریت</title>
</svelte:head>

<div class="mb-6 flex flex-wrap items-center justify-between gap-3">
	<h1 class="text-2xl font-extrabold">ویرایش محصول</h1>
	<div class="flex items-center gap-4 text-sm">
		<a href="/products/{data.values.slug}" target="_blank" class="inline-flex items-center gap-1 text-slate-500 hover:text-brand-600">
			مشاهده در فروشگاه <ExternalLink class="size-4" />
		</a>
		<a href="/admin/products" class="text-slate-500 hover:text-brand-600">بازگشت به لیست</a>
	</div>
</div>

<form
	method="POST"
	action="?/save"
	enctype="multipart/form-data"
	use:enhance={() => {
		submitting = true;
		return async ({ result, update }) => {
			await update({ reset: false });
			if (result.type === 'success') toast.show('تغییرات ذخیره شد');
			submitting = false;
		};
	}}
>
	<ProductForm
		values={form?.values ?? data.values}
		errors={form?.errors ?? {}}
		categories={data.categories}
		existingImages={data.images}
	/>

	<div class="mt-6 flex justify-end gap-3">
		<Button href="/admin/products" variant="outline">انصراف</Button>
		<Button type="submit" disabled={submitting}>{submitting ? 'در حال ذخیره...' : 'ذخیره تغییرات'}</Button>
	</div>
</form>