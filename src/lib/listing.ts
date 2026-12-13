export const PAGE_SIZE = 12;

export const SORTS = {
	newest: 'جدیدترین',
	cheapest: 'ارزان‌ترین',
	expensive: 'گران‌ترین',
	rating: 'بیشترین امتیاز',
	discount: 'بیشترین تخفیف'
} as const;

export type SortKey = keyof typeof SORTS;

export type ListingParams = {
	q: string;
	category: string;
	brands: string[];
	minPrice: number | null;
	maxPrice: number | null;
	inStock: boolean;
	onSale: boolean;
	sort: SortKey;
	page: number;
};

const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const MAX_PRICE = 2_000_000_000;

export function normalizeDigits(s: string): string {
	return s
		.replace(/[۰-۹]/g, (d) => String(FA_DIGITS.indexOf(d)))
		.replace(/[٠-٩]/g, (d) => String(AR_DIGITS.indexOf(d)));
}

function parsePrice(v: string | null): number | null {
	if (!v) return null;
	const n = Number(normalizeDigits(v).replace(/[,٬\s]/g, ''));
	if (!Number.isFinite(n) || n < 0) return null;
	return Math.min(Math.floor(n), MAX_PRICE);
}

export function parseListingParams(url: URL): ListingParams {
	const sp = url.searchParams;
	const sortRaw = sp.get('sort') ?? 'newest';
	const sort: SortKey = Object.hasOwn(SORTS, sortRaw) ? (sortRaw as SortKey) : 'newest';
	const page = Math.max(1, parseInt(normalizeDigits(sp.get('page') ?? '1'), 10) || 1);

	return {
		q: (sp.get('q') ?? '').trim().slice(0, 100),
		category: sp.get('category') ?? '',
		brands: sp.getAll('brand').filter(Boolean).slice(0, 20),
		minPrice: parsePrice(sp.get('minPrice')),
		maxPrice: parsePrice(sp.get('maxPrice')),
		inStock: sp.get('inStock') === '1',
		onSale: sp.get('onSale') === '1',
		sort,
		page
	};
}