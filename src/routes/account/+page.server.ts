import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getOrdersByUser } from '#lib/server/queries/orders.js';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) redirect(303, '/login?redirect=/account');
	const orders = await getOrdersByUser(locals.user.id);
	return { orders };
};