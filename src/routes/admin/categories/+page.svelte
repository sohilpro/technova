<script lang="ts">
	import { enhance } from '$app/forms';
	import { Plus, Save, Trash2 } from '@lucide/svelte';
	import type { PageProps } from './$types';
	import { toast } from '#lib/stores/toast.svelte.js';
	import { toFa } from '#lib/utils.js';

    type SubmitFn = NonNullable<Parameters<typeof enhance>[1]>;

	let { data }: PageProps = $props();

	const submit =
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

	const input =
		'h-10 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm outline-none focus:border-brand-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800';
</script>

<svelte:head>
	<title>دسته‌بندی‌ها | پنل مدیریت</title>
</svelte:head>

<h1 class="mb-6 text-2xl font-extrabold">دسته‌بندی‌ها</h1>

<section class="mb-6 rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
	<h2 class="mb-3 font-bold">دسته‌ی جدید</h2>
	<form method="POST" action="?/create" use:enhance={submit()} class="flex flex-wrap items-end gap-3">
		<div><label class="mb-1 block text-xs text-slate-500" for="c-name">نام</label><input id="c-name" name="name" class="{input} w-44" /></div>
		<div><label class="mb-1 block text-xs text-slate-500" for="c-slug">اسلاگ</label><input id="c-slug" name="slug" dir="ltr" class="{input} w-40 text-end" /></div>
		<div>
			<label class="mb-1 block text-xs text-slate-500" for="c-icon">آیکون</label>
			<select id="c-icon" name="icon" class="{input} w-36">
				{#each data.icons as i}<option value={i}>{i}</option>{/each}
			</select>
		</div>
		<div><label class="mb-1 block text-xs text-slate-500" for="c-sort">ترتیب</label><input id="c-sort" name="sortOrder" value="0" dir="ltr" class="{input} w-20 text-end" /></div>
		<button class="gradient-brand inline-flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-semibold text-white"><Plus class="size-4" /> افزودن</button>
	</form>
</section>

<section class="overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900">
	<ul class="divide-y divide-slate-100 dark:divide-slate-800">
		{#each data.categories as c (c.id)}
			<li class="flex flex-wrap items-center gap-3 p-4">
				<form method="POST" action="?/update" use:enhance={submit()} class="flex flex-1 flex-wrap items-center gap-2">
					<input type="hidden" name="id" value={c.id} />
					<input name="name" value={c.name} aria-label="نام" class="{input} w-40" />
					<input name="slug" value={c.slug} dir="ltr" aria-label="اسلاگ" class="{input} w-36 text-end" />
					<select name="icon" aria-label="آیکون" class="{input} w-32">
						{#each data.icons as i}<option value={i} selected={i === c.icon}>{i}</option>{/each}
					</select>
					<input name="sortOrder" value={c.sortOrder} dir="ltr" aria-label="ترتیب" class="{input} w-16 text-end" />
					<span class="text-xs text-slate-400">{toFa(c.productCount)} محصول</span>
					<button class="grid size-10 place-items-center rounded-lg text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-500/15" aria-label="ذخیره"><Save class="size-4" /></button>
				</form>
				<form method="POST" action="?/delete" use:enhance={submit(`دسته «${c.name}» حذف شود؟`)}>
					<input type="hidden" name="id" value={c.id} />
					<button class="grid size-10 place-items-center rounded-lg text-slate-400 hover:bg-spark-500/10 hover:text-spark-600" aria-label="حذف"><Trash2 class="size-4" /></button>
				</form>
			</li>
		{/each}
	</ul>
</section>