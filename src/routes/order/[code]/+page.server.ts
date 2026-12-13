import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getOrderByCode } from '#lib/server/queries/orders.js';

export const load: PageServerLoad = async ({ params }) => {
	const order = await getOrderByCode(params.code);
	if (!order) error(404, 'سفارش مورد نظر پیدا نشد');
	return { order };
};