import { and, desc, eq, ilike, or, sql, type SQL } from 'drizzle-orm';
import { getDb, orders, orderItems, products, users } from '#lib/server/db/index.js';
import { ADMIN_PAGE_SIZE } from '#lib/admin.js';
import { ORDER_TRANSITIONS, type OrderStatus } from '#lib/orders.js';
import { OrderError } from '#lib/server/queries/orders.js';

const escapeLike = (s: string) => s.replace(/[\\%_]/g, (c) => `\\${c}`);

export async function listAdminOrders(opts: { status: OrderStatus | null; q: string; page: number }) {
	const db = getDb();

	const conds: SQL[] = [];
	if (opts.status) conds.push(eq(orders.status, opts.status));
	if (opts.q) {
		const like = `%${escapeLike(opts.q)}%`;
		conds.push(
			or(ilike(orders.trackingCode, like), ilike(orders.shippingName, like), ilike(orders.phone, like))!
		);
	}
	const where = conds.length ? and(...conds) : undefined;

	const [items, [{ total }], counts] = await Promise.all([
		db
			.select({
				id: orders.id,
				trackingCode: orders.trackingCode,
				shippingName: orders.shippingName,
				phone: orders.phone,
				status: orders.status,
				total: orders.total,
				createdAt: orders.createdAt
			})
			.from(orders)
			.where(where)
			.orderBy(desc(orders.createdAt))
			.limit(ADMIN_PAGE_SIZE)
			.offset((opts.page - 1) * ADMIN_PAGE_SIZE),
		db.select({ total: sql<number>`count(*)::int` }).from(orders).where(where),
		db
			.select({ status: orders.status, n: sql<number>`count(*)::int` })
			.from(orders)
			.groupBy(orders.status)
	]);

	return {
		items,
		total,
		counts: Object.fromEntries(counts.map((c) => [c.status, c.n])) as Record<string, number>
	};
}

export async function getAdminOrder(id: number) {
	const db = getDb();
	const [row] = await db
		.select({ order: orders, userName: users.name, userEmail: users.email })
		.from(orders)
		.leftJoin(users, eq(users.id, orders.userId))
		.where(eq(orders.id, id))
		.limit(1);
	if (!row) return null;

	const items = await db.select().from(orderItems).where(eq(orderItems.orderId, id)).orderBy(orderItems.id);
	return { ...row.order, userName: row.userName, userEmail: row.userEmail, items };
}

export async function changeOrderStatus(id: number, next: OrderStatus) {
	await getDb().transaction(async (tx) => {
		// قفل ردیف سفارش تا دو ادمین همزمان وضعیت را خراب نکنند
		const [order] = await tx.select().from(orders).where(eq(orders.id, id)).for('update');
		if (!order) throw new OrderError('سفارش پیدا نشد');
		if (order.status === next) return;
		if (!ORDER_TRANSITIONS[order.status].includes(next)) {
			throw new OrderError('این تغییر وضعیت مجاز نیست');
		}

		await tx.update(orders).set({ status: next }).where(eq(orders.id, id));

		// لغو سفارش: موجودی کالاها به انبار برمی‌گردد
		if (next === 'cancelled') {
			const items = await tx.select().from(orderItems).where(eq(orderItems.orderId, id));
			for (const it of items) {
				if (!it.productId) continue;
				await tx
					.update(products)
					.set({ stock: sql`${products.stock} + ${it.quantity}` })
					.where(eq(products.id, it.productId));
			}
		}
	});
}