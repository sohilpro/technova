import { randomBytes } from 'node:crypto';
import { normalizeDigits } from '#lib/listing.js';
import type { ProductFormValues } from '#lib/admin.js';

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function toNumber(s: string): number {
	return Number(normalizeDigits(s).replace(/[,٬\s]/g, ''));
}

export function parseProductForm(fd: FormData) {
	const get = (k: string) => String(fd.get(k) ?? '').trim();

	const keys = fd.getAll('specKey').map(String);
	const vals = fd.getAll('specValue').map(String);
	const specPairs = keys
		.map((k, i) => [k.trim(), (vals[i] ?? '').trim()] as [string, string])
		.filter(([k, v]) => k || v);

	const values: ProductFormValues = {
		name: get('name'),
		slug: get('slug').toLowerCase(),
		brand: get('brand'),
		categoryId: get('categoryId'),
		description: get('description'),
		price: get('price'),
		oldPrice: get('oldPrice'),
		stock: get('stock') || '0',
		badge: get('badge'),
		isFeatured: fd.get('isFeatured') === 'on',
		isActive: fd.get('isActive') === 'on',
		specs: specPairs
	};

	const errors: Record<string, string> = {};

	if (values.name.length < 3) errors.name = 'نام محصول حداقل ۳ کاراکتر باشد';
	if (!values.brand) errors.brand = 'برند را وارد کن';
	if (values.slug && !SLUG_RE.test(values.slug)) {
		errors.slug = 'فقط حروف انگلیسی کوچک، عدد و خط تیره (مثلاً galaxy-s25)';
	}

	const categoryId = Number(values.categoryId);
	if (!Number.isInteger(categoryId) || categoryId < 1) errors.categoryId = 'دسته‌بندی را انتخاب کن';

	const price = toNumber(values.price);
	if (!Number.isInteger(price) || price < 1 || price > 2_000_000_000) errors.price = 'قیمت معتبر نیست';

	let oldPrice: number | null = null;
	if (values.oldPrice) {
		oldPrice = toNumber(values.oldPrice);
		if (!Number.isInteger(oldPrice) || oldPrice > 2_000_000_000) errors.oldPrice = 'قیمت قبل معتبر نیست';
		else if (!errors.price && oldPrice <= price) errors.oldPrice = 'قیمت قبل باید از قیمت فعلی بیشتر باشد';
	}

	const stock = toNumber(values.stock);
	if (!Number.isInteger(stock) || stock < 0 || stock > 1_000_000) errors.stock = 'موجودی معتبر نیست';

	if (values.badge.length > 20) errors.badge = 'برچسب حداکثر ۲۰ کاراکتر باشد';
	if (values.description.length > 3000) errors.description = 'توضیحات خیلی طولانی است';

	if (specPairs.length > 20) errors.specs = 'حداکثر ۲۰ مشخصه';
	else if (specPairs.some(([k, v]) => !k || !v)) errors.specs = 'هر مشخصه باید هم عنوان داشته باشد هم مقدار';

	if (Object.keys(errors).length) return { values, errors, data: null };

	return {
		values,
		errors,
		data: {
			slug: values.slug || `product-${randomBytes(3).toString('hex')}`,
			name: values.name,
			brand: values.brand,
			categoryId,
			description: values.description,
			price,
			oldPrice,
			stock,
			badge: values.badge || null,
			specs: Object.fromEntries(specPairs) as Record<string, string>,
			isFeatured: values.isFeatured,
			isActive: values.isActive
		}
	};
}

export function toFormValues(p: {
	name: string;
	slug: string;
	brand: string;
	categoryId: number;
	description: string;
	price: number;
	oldPrice: number | null;
	stock: number;
	badge: string | null;
	isFeatured: boolean;
	isActive: boolean;
	specs: Record<string, string>;
}): ProductFormValues {
	return {
		name: p.name,
		slug: p.slug,
		brand: p.brand,
		categoryId: String(p.categoryId),
		description: p.description,
		price: String(p.price),
		oldPrice: p.oldPrice ? String(p.oldPrice) : '',
		stock: String(p.stock),
		badge: p.badge ?? '',
		isFeatured: p.isFeatured,
		isActive: p.isActive,
		specs: Object.entries(p.specs)
	};
}