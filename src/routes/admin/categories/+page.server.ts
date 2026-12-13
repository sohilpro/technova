import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { categoryIconKeys } from '#lib/icons.js';
import { normalizeDigits } from '#lib/listing.js';
import { pgCode } from '#lib/server/db/errors.js';
import {
	createCategory,
	deleteCategory,
	getAdminCategories,
	updateCategory
} from '#lib/server/queries/admin.js';

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function parse(fd: FormData) {
	const name = String(fd.get('name') ?? '').trim();
	const slug = String(fd.get('slug') ?? '').trim().toLowerCase();
	const icon = String(fd.get('icon') ?? '');
	const sortOrder = Number(normalizeDigits(String(fd.get('sortOrder') ?? '0')));

	if (name.length < 2) return { error: 'نام دسته‌بندی را وارد کن' };
	if (!SLUG_RE.test(slug)) return { error: 'اسلاگ فقط انگلیسی کوچک، عدد و خط تیره باشد (مثلاً mobile)' };
	if (!categoryIconKeys.includes(icon)) return { error: 'آیکون معتبر نیست' };
	if (!Number.isInteger(sortOrder) || sortOrder < 0 || sortOrder > 999) return { error: 'ترتیب معتبر نیست' };
	return { data: { name, slug, icon, sortOrder } };
}

export const load: PageServerLoad = async () => {
	return { categories: await getAdminCategories(), icons: categoryIconKeys };
};

export const actions: Actions = {
	create: async ({ request }) => {
		const res = parse(await request.formData());
		if (!res.data) return fail(400, { message: res.error });
		try {
			await createCategory(res.data);
		} catch (e) {
			if (pgCode(e) === '23505') return fail(400, { message: 'این اسلاگ قبلاً استفاده شده است' });
			throw e;
		}
	},

	update: async ({ request }) => {
		const fd = await request.formData();
		const id = Number(fd.get('id'));
		const res = parse(fd);
		if (!Number.isInteger(id) || !res.data) return fail(400, { message: res.error ?? 'شناسه نامعتبر است' });
		try {
			await updateCategory(id, res.data);
		} catch (e) {
			if (pgCode(e) === '23505') return fail(400, { message: 'این اسلاگ قبلاً استفاده شده است' });
			throw e;
		}
	},

	delete: async ({ request }) => {
		const id = Number((await request.formData()).get('id'));
		if (!Number.isInteger(id)) return fail(400, { message: 'شناسه نامعتبر است' });
		try {
			await deleteCategory(id);
		} catch (e) {
			if (pgCode(e) === '23503') {
				return fail(400, { message: 'این دسته محصول دارد. اول محصولاتش را حذف یا منتقل کن.' });
			}
			throw e;
		}
	}
};