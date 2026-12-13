import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { MAX_IMAGES, emptyProductValues } from '#lib/admin.js';
import { parseProductForm } from '#lib/server/admin/product-form.js';
import { createProduct, getAllCategories } from '#lib/server/queries/admin.js';
import { pgCode } from '#lib/server/db/errors.js';
import { UploadError, deleteImage, saveImages } from '#lib/server/uploads.js';

export const load: PageServerLoad = async () => {
	return { categories: await getAllCategories(), values: emptyProductValues };
};

export const actions: Actions = {
	default: async ({ request }) => {
		const fd = await request.formData();
		const { values, errors, data } = parseProductForm(fd);

		const files = fd.getAll('newImages').filter((f): f is File => f instanceof File && f.size > 0);
		if (files.length > MAX_IMAGES) errors.images = `حداکثر ${MAX_IMAGES} تصویر مجاز است`;
		if (!data || Object.keys(errors).length) return fail(400, { values, errors });

		let urls: string[] = [];
		try {
			urls = await saveImages(files);
		} catch (e) {
			if (e instanceof UploadError) return fail(400, { values, errors: { images: e.message } });
			throw e;
		}

		try {
			await createProduct({ ...data, images: urls });
		} catch (e) {
			await Promise.all(urls.map(deleteImage));
			const code = pgCode(e);
			if (code === '23505') return fail(400, { values, errors: { slug: 'این اسلاگ قبلاً استفاده شده است' } });
			if (code === '23503') return fail(400, { values, errors: { categoryId: 'دسته‌بندی معتبر نیست' } });
			throw e;
		}

		redirect(303, '/admin/products');
	}
};