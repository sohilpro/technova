<script lang="ts">
	import { enhance } from '$app/forms';
	import { Search } from '@lucide/svelte';
	import type { PageProps } from './$types';
	import Pagination from '#lib/components/ui/Pagination.svelte';
	import { toast } from '#lib/stores/toast.svelte.js';
	import { formatDate, toFa } from '#lib/utils.js';

	let { data }: PageProps = $props();
	const totalPages = $derived(Math.max(1, Math.ceil(data.total / data.pageSize)));
</script>

<svelte:head>
	<title>کاربران | پنل مدیریت</title>
</svelte:head>

<div class="mb-6">
	<h1 class="text-2xl font-extrabold">کاربران</h1>
	<p class="mt-1 text-sm text-slate-500">{toFa(data.total)} کاربر</p>
</div>

<form method="GET" class="relative mb-5 max-w-sm">
	<Search class="pointer-events-none absolute inset-s-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
	<input
		type="search"
		name="q"
		value={data.q}
		placeholder="جستجوی نام یا ایمیل..."
		class="h-11 w-full rounded-xl border border-slate-200 bg-white ps-10 pe-4 text-sm outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-500/10 dark:border-slate-800 dark:bg-slate-900"
	/>
</form>

<div class="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900">
	<table class="w-full min-w-[40rem] text-sm">
		<thead class="bg-slate-50 text-slate-500 dark:bg-slate-800/50">
			<tr>
				<th class="px-4 py-3 text-start font-medium">کاربر</th>
				<th class="px-4 py-3 text-start font-medium">تاریخ عضویت</th>
				<th class="px-4 py-3 text-start font-medium">سفارش‌ها</th>
				<th class="px-4 py-3 text-start font-medium">نقش</th>
			</tr>
		</thead>
		<tbody class="divide-y divide-slate-100 dark:divide-slate-800">
			{#each data.items as u (u.id)}
				<tr class="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
					<td class="px-4 py-3.5">
						<p class="font-semibold">{u.name}</p>
						<p class="text-xs text-slate-400" dir="ltr">{u.email}</p>
					</td>
					<td class="px-4 py-3.5 text-slate-500">{formatDate(u.createdAt)}</td>
					<td class="px-4 py-3.5">{toFa(u.ordersCount)}</td>
					<td class="px-4 py-3.5">
						{#if u.id === data.user?.id}
							<span class="rounded-lg bg-brand-500/10 px-2 py-1 text-xs font-semibold text-brand-600">مدیر (شما)</span>
						{:else}
							<form
								method="POST"
								action="?/role"
								use:enhance={() => async ({ result, update }) => {
									await update({ reset: false });
									if (result.type === 'success') toast.show('نقش کاربر تغییر کرد');
									else if (result.type === 'failure') {
										toast.show((result.data as { message?: string } | undefined)?.message ?? 'خطا', 'error');
									}
								}}
							>
								<input type="hidden" name="id" value={u.id} />
								<select
									name="role"
									value={u.role}
									onchange={(e) => e.currentTarget.form?.requestSubmit()}
									class="h-9 rounded-lg border border-slate-200 bg-slate-50 px-2 text-xs outline-none focus:border-brand-400 dark:border-slate-700 dark:bg-slate-800"
									aria-label="نقش"
								>
									<option value="customer">مشتری</option>
									<option value="admin">مدیر</option>
								</select>
							</form>
						{/if}
					</td>
				</tr>
			{:else}
				<tr><td colspan="4" class="px-4 py-14 text-center text-slate-500">کاربری پیدا نشد.</td></tr>
			{/each}
		</tbody>
	</table>
</div>

<Pagination current={data.page} total={totalPages} />