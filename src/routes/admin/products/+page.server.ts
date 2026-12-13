import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { ADMIN_PAGE_SIZE } from '#lib/admin.js';
import { normalizeDigits } from '#lib/listing.js';
import { deleteProduct, listAdminProducts, toggleProductActive } from '#lib/server/queries/admin.js';
import { deleteImage } from '#lib/server/uploads.js';

export const load: PageServerLoad = async ({ url }) => {
	const q = (url.searchParams.get('q') ?? '').trim().slice(0, 100);
	const page = Math.max(1, parseInt(normalizeDigits(url.searchParams.get('page') ?? '1'), 10) || 1);
	const { items, total } = await listAdminProducts(q, page);
	return { items, total, q, page, pageSize: ADMIN_PAGE_SIZE };
};

function readId(fd: FormData) {
	const id = Number(fd.get('id'));
	return Number.isInteger(id) && id > 0 ? id : null;
}

export const actions: Actions = {
	toggle: async ({ request }) => {
		const id = readId(await request.formData());
		if (!id) return fail(400, { message: 'شناسه نامعتبر است' });
		await toggleProductActive(id);
	},

	delete: async ({ request }) => {
		const id = readId(await request.formData());
		if (!id) return fail(400, { message: 'شناسه نامعتبر است' });
		const images = await deleteProduct(id);
		await Promise.all(images.map(deleteImage));
	}
};