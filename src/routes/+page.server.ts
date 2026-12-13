import type { PageServerLoad } from './$types';
import { getCategoriesWithCount, getFeaturedProducts } from '#lib/server/queries/products.js';

export const load: PageServerLoad = async () => {
	const [categories, featuredProducts] = await Promise.all([
		getCategoriesWithCount(),
		getFeaturedProducts(8)
	]);
	return { categories, featuredProducts };
};