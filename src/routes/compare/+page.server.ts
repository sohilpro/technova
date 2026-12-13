import type { PageServerLoad } from './$types';
import { getProductsByIds } from '#lib/server/queries/products.js';
import { MAX_COMPARE } from '#lib/stores/compare.svelte.js';

export const load: PageServerLoad = async ({ url }) => {
	const raw = url.searchParams.get('ids') ?? '';
	const ids = raw
		.split(',')
		.map((x) => Number(x.trim()))
		.filter((n) => Number.isInteger(n) && n > 0)
		.slice(0, MAX_COMPARE);

	const rows = await getProductsByIds(ids);
	// حفظ ترتیب انتخاب کاربر
	const byId = new Map(rows.map((r) => [r.product.id, r]));
	const items = ids.map((id) => byId.get(id)).filter((x): x is NonNullable<typeof x> => !!x);

	return { items };
};
