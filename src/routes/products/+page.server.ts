import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { PAGE_SIZE, parseListingParams } from '#lib/listing.js';
import { getBrands, getCategoriesWithCount, searchProducts } from '#lib/server/queries/products.js';

export const load: PageServerLoad = async ({ url }) => {
	const parsed = parseListingParams(url);

	// برندهای انتخاب‌شده‌ای که در این دسته وجود ندارند حذف می‌شوند
	const brands = await getBrands(parsed.category || undefined);
	const params = {
		...parsed,
		brands: parsed.brands.filter((b) => brands.some((x) => x.brand === b))
	};

	const [{ items, total }, categories] = await Promise.all([
		searchProducts(params),
		getCategoriesWithCount()
	]);

	// اگر شماره صفحه بیشتر از تعداد صفحات بود، به آخرین صفحه برو
	const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
	if (params.page > totalPages) {
		const u = new URL(url);
		u.searchParams.set('page', String(totalPages));
		redirect(303, u.pathname + u.search);
	}

	return { params, items, total, brands, categories, pageSize: PAGE_SIZE };
};