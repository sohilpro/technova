import { and, asc, desc, eq, gt, gte, ilike, inArray, lte, ne, or, sql, type SQL } from 'drizzle-orm';
import { getDb, categories, products } from '#lib/server/db/index.js';
import type { CategoryWithCount, ProductListItem } from '#lib/types.js';
import { PAGE_SIZE, type ListingParams } from '#lib/listing.js';

const listFields = {
	id: products.id,
	slug: products.slug,
	name: products.name,
	brand: products.brand,
	price: products.price,
	oldPrice: products.oldPrice,
	rating: products.rating,
	reviewsCount: products.reviewsCount,
	badge: products.badge,
    stock: products.stock,
	image: sql<string | null>`${products.images}->>0`,
	categorySlug: categories.slug,
	categoryIcon: categories.icon
};

export async function getCategoriesWithCount(): Promise<CategoryWithCount[]> {
	return getDb()
		.select({
			id: categories.id,
			slug: categories.slug,
			name: categories.name,
			icon: categories.icon,
			productCount: sql<number>`count(${products.id})::int`
		})
		.from(categories)
		.leftJoin(products, and(eq(products.categoryId, categories.id), eq(products.isActive, true)))
		.groupBy(categories.id)
		.orderBy(categories.sortOrder);
}

export async function getFeaturedProducts(limit = 8): Promise<ProductListItem[]> {
	return getDb()
		.select(listFields)
		.from(products)
		.innerJoin(categories, eq(products.categoryId, categories.id))
		.where(and(eq(products.isFeatured, true), eq(products.isActive, true)))
		.orderBy(desc(products.id))
		.limit(limit);
}

export async function getDiscountedProducts(limit = 8): Promise<ProductListItem[]> {
	return getDb()
		.select(listFields)
		.from(products)
		.innerJoin(categories, eq(products.categoryId, categories.id))
		.where(and(eq(products.isActive, true), sql`${products.oldPrice} > ${products.price}`))
		.orderBy(desc(sql`coalesce(${products.oldPrice}, ${products.price}) - ${products.price}`), desc(products.id))
		.limit(limit);
}

function escapeLike(s: string) {
	return s.replace(/[\\%_]/g, (c) => `\\${c}`);
}

function buildOrderBy(sort: ListingParams['sort']): SQL[] {
	switch (sort) {
		case 'cheapest':
			return [asc(products.price), desc(products.id)];
		case 'expensive':
			return [desc(products.price), desc(products.id)];
		case 'rating':
			return [desc(products.rating), desc(products.reviewsCount)];
		case 'discount':
			return [
				desc(sql`coalesce(${products.oldPrice}, ${products.price}) - ${products.price}`),
				desc(products.id)
			];
		default:
			return [desc(products.id)];
	}
}

export async function searchProducts(p: ListingParams) {
	const db = getDb();

	const conds: SQL[] = [eq(products.isActive, true)];
	if (p.q) {
		const like = `%${escapeLike(p.q)}%`;
		conds.push(or(ilike(products.name, like), ilike(products.brand, like))!);
	}
	if (p.category) conds.push(eq(categories.slug, p.category));
	if (p.brands.length) conds.push(inArray(products.brand, p.brands));
	if (p.minPrice !== null) conds.push(gte(products.price, p.minPrice));
	if (p.maxPrice !== null) conds.push(lte(products.price, p.maxPrice));
	if (p.inStock) conds.push(gt(products.stock, 0));
	if (p.onSale) conds.push(sql`${products.oldPrice} > ${products.price}`);
	const where = and(...conds);

	const [items, [{ count }]] = await Promise.all([
		db
			.select(listFields)
			.from(products)
			.innerJoin(categories, eq(products.categoryId, categories.id))
			.where(where)
			.orderBy(...buildOrderBy(p.sort))
			.limit(PAGE_SIZE)
			.offset((p.page - 1) * PAGE_SIZE),
		db
			.select({ count: sql<number>`count(*)::int` })
			.from(products)
			.innerJoin(categories, eq(products.categoryId, categories.id))
			.where(where)
	]);

	return { items: items as ProductListItem[], total: count };
}

export async function getBrands(categorySlug?: string) {
	return getDb()
		.select({ brand: products.brand, count: sql<number>`count(*)::int` })
		.from(products)
		.innerJoin(categories, eq(products.categoryId, categories.id))
		.where(and(eq(products.isActive, true), categorySlug ? eq(categories.slug, categorySlug) : undefined))
		.groupBy(products.brand)
		.orderBy(products.brand);
}

export async function getProductBySlug(slug: string) {
	const [row] = await getDb()
		.select({
			product: products,
			category: { slug: categories.slug, name: categories.name, icon: categories.icon }
		})
		.from(products)
		.innerJoin(categories, eq(products.categoryId, categories.id))
		.where(and(eq(products.slug, slug), eq(products.isActive, true)))
		.limit(1);
	return row ?? null;
}

export async function getRelatedProducts(
	categorySlug: string,
	excludeId: number,
	limit = 4
): Promise<ProductListItem[]> {
	return getDb()
		.select(listFields)
		.from(products)
		.innerJoin(categories, eq(products.categoryId, categories.id))
		.where(and(eq(categories.slug, categorySlug), ne(products.id, excludeId), eq(products.isActive, true)))
		.orderBy(desc(products.rating))
		.limit(limit);
}

export async function getProductsByIds(ids: number[]) {
	if (ids.length === 0) return [];
	return getDb()
		.select({
			product: products,
			category: { slug: categories.slug, name: categories.name, icon: categories.icon }
		})
		.from(products)
		.innerJoin(categories, eq(products.categoryId, categories.id))
		.where(and(inArray(products.id, ids), eq(products.isActive, true)));
}