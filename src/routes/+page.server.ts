import type { PageServerLoad } from './$types';
import { getCategoriesWithCount, getFeaturedProducts, getDiscountedProducts } from '#lib/server/queries/products.js';

export const load: PageServerLoad = async () => {
	const [categories, featuredProducts, discountedProducts] = await Promise.all([
		getCategoriesWithCount(),
		getFeaturedProducts(8),
		getDiscountedProducts(8)
	]);
	return { categories, featuredProducts, discountedProducts };
};
