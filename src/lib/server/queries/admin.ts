import { and, asc, desc, eq, ilike, lte, or, sql } from 'drizzle-orm';
import { getDb, categories, orders, products, users } from '#lib/server/db/index.js';
import { ADMIN_PAGE_SIZE } from '#lib/admin.js';

const escapeLike = (s: string) => s.replace(/[\\%_]/g, (c) => `\\${c}`);

/* ---------- داشبورد ---------- */

export async function getDashboardStats() {
	const db = getDb();
	const count = sql<number>`count(*)::int`;

	const [[p], [c], [o], [u], recentOrders, lowStock] = await Promise.all([
		db.select({ n: count }).from(products),
		db.select({ n: count }).from(categories),
		db
			.select({
				n: count,
				revenue: sql<number>`coalesce(sum(${orders.total}) filter (where ${orders.status} <> 'cancelled'), 0)::float8`
			})
			.from(orders),
		db.select({ n: count }).from(users),
		db
			.select({
				id: orders.id,
				trackingCode: orders.trackingCode,
				shippingName: orders.shippingName,
				status: orders.status,
				total: orders.total,
				createdAt: orders.createdAt
			})
			.from(orders)
			.orderBy(desc(orders.createdAt))
			.limit(6),
		db
			.select({ id: products.id, name: products.name, stock: products.stock })
			.from(products)
			.where(and(eq(products.isActive, true), lte(products.stock, 5)))
			.orderBy(asc(products.stock))
			.limit(6)
	]);

	return {
		products: p.n,
		categories: c.n,
		orders: o.n,
		revenue: o.revenue,
		users: u.n,
		recentOrders,
		lowStock
	};
}

/* ---------- محصولات ---------- */

export async function listAdminProducts(q: string, page: number) {
	const db = getDb();
	const like = q ? `%${escapeLike(q)}%` : null;
	const where = like
		? or(ilike(products.name, like), ilike(products.brand, like), ilike(products.slug, like))
		: undefined;

	const [items, [{ total }]] = await Promise.all([
		db
			.select({
				id: products.id,
				slug: products.slug,
				name: products.name,
				brand: products.brand,
				price: products.price,
				stock: products.stock,
				isActive: products.isActive,
				isFeatured: products.isFeatured,
				categoryName: categories.name,
				image: sql<string | null>`${products.images}->>0`
			})
			.from(products)
			.innerJoin(categories, eq(products.categoryId, categories.id))
			.where(where)
			.orderBy(desc(products.id))
			.limit(ADMIN_PAGE_SIZE)
			.offset((page - 1) * ADMIN_PAGE_SIZE),
		db.select({ total: sql<number>`count(*)::int` }).from(products).where(where)
	]);

	return { items, total };
}

export async function getAdminProduct(id: number) {
	const [row] = await getDb().select().from(products).where(eq(products.id, id)).limit(1);
	return row ?? null;
}

type ProductData = Omit<typeof products.$inferInsert, 'id' | 'createdAt' | 'rating' | 'reviewsCount'>;

export async function createProduct(data: ProductData) {
	const [row] = await getDb().insert(products).values(data).returning({ id: products.id });
	return row;
}

export async function updateProduct(id: number, data: ProductData) {
	await getDb().update(products).set(data).where(eq(products.id, id));
}

export async function toggleProductActive(id: number) {
	await getDb()
		.update(products)
		.set({ isActive: sql`not ${products.isActive}` })
		.where(eq(products.id, id));
}

/** محصول را حذف می‌کند و لیست تصاویرش را برمی‌گرداند */
export async function deleteProduct(id: number): Promise<string[]> {
	const rows = await getDb()
		.delete(products)
		.where(eq(products.id, id))
		.returning({ images: products.images });
	return rows[0]?.images ?? [];
}

/* ---------- دسته‌بندی‌ها ---------- */

export async function getAllCategories() {
	return getDb()
		.select({ id: categories.id, name: categories.name })
		.from(categories)
		.orderBy(categories.sortOrder);
}

export async function getAdminCategories() {
	return getDb()
		.select({
			id: categories.id,
			slug: categories.slug,
			name: categories.name,
			icon: categories.icon,
			sortOrder: categories.sortOrder,
			productCount: sql<number>`count(${products.id})::int`
		})
		.from(categories)
		.leftJoin(products, eq(products.categoryId, categories.id))
		.groupBy(categories.id)
		.orderBy(categories.sortOrder);
}

type CategoryData = { name: string; slug: string; icon: string; sortOrder: number };

export async function createCategory(data: CategoryData) {
	await getDb().insert(categories).values(data);
}

export async function updateCategory(id: number, data: CategoryData) {
	await getDb().update(categories).set(data).where(eq(categories.id, id));
}

export async function deleteCategory(id: number) {
	await getDb().delete(categories).where(eq(categories.id, id));
}

/** فروش و تعداد سفارش در N روز اخیر (سفارش‌های لغوشده حساب نمی‌شوند) */
export async function getSalesChart(days = 14) {
	const rows = await getDb().execute<{ day: string; revenue: number; orders: number }>(sql`
		select to_char(d, 'YYYY-MM-DD') as day,
		       coalesce(sum(o.total) filter (where o.status <> 'cancelled'), 0)::float8 as revenue,
		       (count(o.id) filter (where o.status <> 'cancelled'))::int as orders
		from generate_series(current_date - ${days - 1}::int, current_date, interval '1 day') as d
		left join orders o on o.created_at >= d and o.created_at < d + interval '1 day'
		group by d
		order by d
	`);
	return Array.from(rows, (r) => ({
		day: String(r.day),
		revenue: Number(r.revenue),
		orders: Number(r.orders)
	}));
}

export async function getStatusCounts() {
	const rows = await getDb()
		.select({ status: orders.status, n: sql<number>`count(*)::int` })
		.from(orders)
		.groupBy(orders.status);
	return rows;
}