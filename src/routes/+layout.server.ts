import type { LayoutServerLoad } from './$types';
import { getCategoriesWithCount } from '#lib/server/queries/products.js';

export const load: LayoutServerLoad = async ({ locals }) => {
	const categories = await getCategoriesWithCount();
	return { user: locals.user, categories };
};
