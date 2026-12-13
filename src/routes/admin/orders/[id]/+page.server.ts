import { error, fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { ORDER_TRANSITIONS, isOrderStatus } from '#lib/orders.js';
import { changeOrderStatus, getAdminOrder } from '#lib/server/queries/admin-orders.js';
import { OrderError } from '#lib/server/queries/orders.js';

function readId(raw: string) {
	const id = Number(raw);
	return Number.isInteger(id) && id > 0 ? id : null;
}

export const load: PageServerLoad = async ({ params }) => {
	const id = readId(params.id);
	if (!id) error(404, 'سفارش پیدا نشد');
	const order = await getAdminOrder(id);
	if (!order) error(404, 'سفارش پیدا نشد');
	return { order, allowed: ORDER_TRANSITIONS[order.status] };
};

export const actions: Actions = {
	status: async ({ request, params }) => {
		const id = readId(params.id);
		if (!id) error(404, 'سفارش پیدا نشد');

		const next = String((await request.formData()).get('status') ?? '');
		if (!isOrderStatus(next)) return fail(400, { message: 'وضعیت نامعتبر است' });

		try {
			await changeOrderStatus(id, next);
		} catch (e) {
			if (e instanceof OrderError) return fail(400, { message: e.message });
			throw e;
		}
		return { success: true };
	}
};