import { error, fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { MAX_IMAGES } from '#lib/admin.js';
import { parseProductForm, toFormValues } from '#lib/server/admin/product-form.js';
import { getAdminProduct, getAllCategories, updateProduct } from '#lib/server/queries/admin.js';
import { pgCode } from '#lib/server/db/errors.js';
import { UploadError, deleteImage, saveImages } from '#lib/server/uploads.js';

function readId(raw: string) {
	const id = Number(raw);
	return Number.isInteger(id) && id > 0 ? id : null;
}

export const load: PageServerLoad = async ({ params }) => {
	const id = readId(params.id);
	if (!id) error(404, 'محصول پیدا نشد');
	const product = await getAdminProduct(id);
	if (!product) error(404, 'محصول پیدا نشد');

	return {
		productId: product.id,
		images: product.images,
		values: toFormValues(product),
		categories: await getAllCategories()
	};
};

export const actions: Actions = {
	save: async ({ request, params }) => {
		const id = readId(params.id);
		if (!id) error(404, 'محصول پیدا نشد');
		const product = await getAdminProduct(id);
		if (!product) error(404, 'محصول پیدا نشد');

		const fd = await request.formData();
		const { values, errors, data } = parseProductForm(fd);

		const keep = fd.getAll('keepImage').map(String).filter((u) => product.images.includes(u));
		const files = fd.getAll('newImages').filter((f): f is File => f instanceof File && f.size > 0);
		if (keep.length + files.length > MAX_IMAGES) errors.images = `حداکثر ${MAX_IMAGES} تصویر مجاز است`;
		if (!data || Object.keys(errors).length) return fail(400, { values, errors });

		let added: string[] = [];
		try {
			added = await saveImages(files);
		} catch (e) {
			if (e instanceof UploadError) return fail(400, { values, errors: { images: e.message } });
			throw e;
		}

		try {
			await updateProduct(id, { ...data, images: [...keep, ...added] });
		} catch (e) {
			await Promise.all(added.map(deleteImage));
			const code = pgCode(e);
			if (code === '23505') return fail(400, { values, errors: { slug: 'این اسلاگ قبلاً استفاده شده است' } });
			if (code === '23503') return fail(400, { values, errors: { categoryId: 'دسته‌بندی معتبر نیست' } });
			throw e;
		}

		// حذف فایل تصاویری که برداشته شده‌اند
		await Promise.all(product.images.filter((u) => !keep.includes(u)).map(deleteImage));

		return { success: true };
	}
};