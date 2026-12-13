import type { PageServerLoad } from './$types';
import { ADMIN_PAGE_SIZE } from '#lib/admin.js';
import { normalizeDigits } from '#lib/listing.js';
import { isOrderStatus } from '#lib/orders.js';
import { listAdminOrders } from '#lib/server/queries/admin-orders.js';

export const load: PageServerLoad = async ({ url }) => {
	const statusRaw = url.searchParams.get('status') ?? '';
	const status = isOrderStatus(statusRaw) ? statusRaw : null;
	const q = normalizeDigits((url.searchParams.get('q') ?? '').trim()).slice(0, 100);
	const page = Math.max(1, parseInt(normalizeDigits(url.searchParams.get('page') ?? '1'), 10) || 1);

	const { items, total, counts } = await listAdminOrders({ status, q, page });
	return { items, total, counts, status, q, page, pageSize: ADMIN_PAGE_SIZE };
};