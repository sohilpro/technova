import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { ADMIN_PAGE_SIZE } from '#lib/admin.js';
import { normalizeDigits } from '#lib/listing.js';
import { listAdminUsers, setUserRole } from '#lib/server/queries/admin-users.js';

export const load: PageServerLoad = async ({ url }) => {
	const q = (url.searchParams.get('q') ?? '').trim().slice(0, 100);
	const page = Math.max(1, parseInt(normalizeDigits(url.searchParams.get('page') ?? '1'), 10) || 1);
	const { items, total } = await listAdminUsers(q, page);
	return { items, total, q, page, pageSize: ADMIN_PAGE_SIZE };
};

export const actions: Actions = {
	role: async ({ request, locals }) => {
		const fd = await request.formData();
		const id = Number(fd.get('id'));
		const role = String(fd.get('role') ?? '');

		if (!Number.isInteger(id) || id < 1) return fail(400, { message: 'شناسه نامعتبر است' });
		if (role !== 'customer' && role !== 'admin') return fail(400, { message: 'نقش نامعتبر است' });
		if (locals.user?.id === id) {
			return fail(400, { message: 'نقش حساب خودت را نمی‌توانی تغییر بدهی' });
		}

		await setUserRole(id, role);
		return { success: true };
	}
};