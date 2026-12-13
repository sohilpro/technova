import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getProductBySlug, getRelatedProducts } from '#lib/server/queries/products.js';

export const load: PageServerLoad = async ({ params }) => {
	const found = await getProductBySlug(params.slug);
	if (!found) error(404, 'محصول مورد نظر پیدا نشد');

	const related = await getRelatedProducts(found.category.slug, found.product.id, 4);

	return { product: found.product, category: found.category, related };
};