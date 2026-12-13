<script lang="ts">
	import { enhance } from '$app/forms';
	import { Plus, Search, Pencil, Trash2, Eye, EyeOff, Star } from '@lucide/svelte';
	import type { PageProps } from './$types';
	import Button from '#lib/components/ui/Button.svelte';
	import Pagination from '#lib/components/ui/Pagination.svelte';
	import { toast } from '#lib/stores/toast.svelte.js';
	import { formatPrice, toFa } from '#lib/utils.js';

    type SubmitFn = NonNullable<Parameters<typeof enhance>[1]>;

	let { data }: PageProps = $props();

	const totalPages = $derived(Math.max(1, Math.ceil(data.total / data.pageSize)));

	const rowEnhance =
		(confirmMsg?: string): SubmitFn =>
		({ cancel }) => {
			if (confirmMsg && !confirm(confirmMsg)) {
				cancel();
				return;
			}
			return async ({ result, update }) => {
				await update();
				if (result.type === 'success') toast.show('انجام شد');
				else if (result.type === 'failure') {
					toast.show((result.data as { message?: string } | undefined)?.message ?? 'خطا', 'error');
				}
			};
		};
</script>

<svelte:head>
	<title>محصولات | پنل مدیریت</title>
</svelte:head>

<div class="mb-6 flex flex-wrap items-center justify-between gap-3">
	<div>
		<h1 class="text-2xl font-extrabold">محصولات</h1>
		<p class="mt-1 text-sm text-slate-500">{toFa(data.total)} محصول</p>
	</div>
	<Button href="/admin/products/new"><Plus class="size-5" /> محصول جدید</Button>
</div>

<form method="GET" class="relative mb-5 max-w-sm">
	<Search class="pointer-events-none absolute inset-s-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
	<input
		type="search"
		name="q"
		value={data.q}
		placeholder="جستجوی نام، برند یا اسلاگ..."
		class="h-11 w-full rounded-xl border border-slate-200 bg-white ps-10 pe-4 text-sm outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-500/10 dark:border-slate-800 dark:bg-slate-900"
	/>
</form>

<div class="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900">
	<table class="w-full min-w-[44rem] text-sm">
		<thead class="bg-slate-50 text-slate-500 dark:bg-slate-800/50">
			<tr>
				<th class="px-4 py-3 text-start font-medium">محصول</th>
				<th class="px-4 py-3 text-start font-medium">دسته</th>
				<th class="px-4 py-3 text-start font-medium">قیمت (تومان)</th>
				<th class="px-4 py-3 text-start font-medium">موجودی</th>
				<th class="px-4 py-3 text-start font-medium">وضعیت</th>
				<th class="px-4 py-3"></th>
			</tr>
		</thead>
		<tbody class="divide-y divide-slate-100 dark:divide-slate-800">
			{#each data.items as p (p.id)}
				<tr class="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
					<td class="px-4 py-3">
						<div class="flex items-center gap-3">
							<div class="grid size-12 shrink-0 place-items-center overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
								{#if p.image}<img src={p.image} alt="" class="size-full object-contain" />{/if}
							</div>
							<div class="min-w-0">
								<a href="/admin/products/{p.id}" class="line-clamp-1 font-semibold hover:text-brand-600">{p.name}</a>
								<p class="text-xs text-slate-400">{p.brand}</p>
							</div>
							{#if p.isFeatured}<Star class="size-4 shrink-0 fill-amber-400 text-amber-400" />{/if}
						</div>
					</td>
					<td class="px-4 py-3 text-slate-500">{p.categoryName}</td>
					<td class="px-4 py-3 font-medium">{formatPrice(p.price)}</td>
					<td class="px-4 py-3 {p.stock <= 5 ? 'font-bold text-amber-600' : ''}">{toFa(p.stock)}</td>
					<td class="px-4 py-3">
						<span class="rounded-lg px-2 py-1 text-xs font-semibold {p.isActive ? 'bg-emerald-500/10 text-emerald-600' : 'bg-slate-200 text-slate-500 dark:bg-slate-700'}">
							{p.isActive ? 'فعال' : 'غیرفعال'}
						</span>
					</td>
					<td class="px-4 py-3">
						<div class="flex items-center justify-end gap-1">
							<form method="POST" action="?/toggle" use:enhance={rowEnhance()}>
								<input type="hidden" name="id" value={p.id} />
								<button class="grid size-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label={p.isActive ? 'غیرفعال کردن' : 'فعال کردن'}>
									{#if p.isActive}<EyeOff class="size-4" />{:else}<Eye class="size-4" />{/if}
								</button>
							</form>
							<a href="/admin/products/{p.id}" class="grid size-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="ویرایش"><Pencil class="size-4" /></a>
							<form method="POST" action="?/delete" use:enhance={rowEnhance(`محصول «${p.name}» حذف شود؟`)}>
								<input type="hidden" name="id" value={p.id} />
								<button class="grid size-9 place-items-center rounded-lg text-slate-400 hover:bg-spark-500/10 hover:text-spark-600" aria-label="حذف"><Trash2 class="size-4" /></button>
							</form>
						</div>
					</td>
				</tr>
			{:else}
				<tr><td colspan="6" class="px-4 py-14 text-center text-slate-500">محصولی پیدا نشد.</td></tr>
			{/each}
		</tbody>
	</table>
</div>

<Pagination current={data.page} total={totalPages} />