import { randomBytes } from 'node:crypto';
import { and, desc, eq, gte, inArray, sql } from 'drizzle-orm';
import { getDb, orders, orderItems, products } from '#lib/server/db/index.js';

export class OrderError extends Error {}

type CreateOrderInput = {
	name: string;
	phone: string;
	address: string;
    userId?: number | null;
	items: { productId: number; quantity: number }[];
};

export async function createOrder(input: CreateOrderInput): Promise<string> {
	const db = getDb();
	const ids = input.items.map((i) => i.productId);

	return db.transaction(async (tx) => {
		const rows = await tx
			.select()
			.from(products)
			.where(and(inArray(products.id, ids), eq(products.isActive, true)));
		const byId = new Map(rows.map((r) => [r.id, r]));

		let total = 0;
		const lines: { productId: number; name: string; price: number; quantity: number }[] = [];

		for (const it of input.items) {
			const p = byId.get(it.productId);
			if (!p) throw new OrderError('یکی از کالاهای سبد خرید دیگر موجود نیست');
			if (p.stock < it.quantity) throw new OrderError(`موجودی «${p.name}» کافی نیست`);
			total += p.price * it.quantity;
			lines.push({ productId: p.id, name: p.name, price: p.price, quantity: it.quantity });
		}
		if (total > 2_000_000_000) throw new OrderError('مبلغ سفارش بیش از سقف مجاز است');

		// کاهش موجودی؛ فقط اگر هنوز موجودی کافی باشد
		for (const l of lines) {
			const updated = await tx
				.update(products)
				.set({ stock: sql`${products.stock} - ${l.quantity}` })
				.where(and(eq(products.id, l.productId), gte(products.stock, l.quantity)))
				.returning({ id: products.id });
			if (updated.length === 0) throw new OrderError(`موجودی «${l.name}» کافی نیست`);
		}

		const trackingCode = 'TN-' + randomBytes(4).toString('hex').toUpperCase();
		const [order] = await tx
			.insert(orders)
			.values({
				trackingCode,
                userId: input.userId ?? null,
				total,
				shippingName: input.name,
				phone: input.phone,
				address: input.address
			})
			.returning({ id: orders.id });

		await tx.insert(orderItems).values(lines.map((l) => ({ ...l, orderId: order.id })));

		return trackingCode;
	});
}

export async function getOrderByCode(code: string) {
	const db = getDb();
	const [order] = await db.select().from(orders).where(eq(orders.trackingCode, code)).limit(1);
	if (!order) return null;
	const items = await db.select().from(orderItems).where(eq(orderItems.orderId, order.id));
	return { ...order, items };
}

export async function getOrdersByUser(userId: number) {
	return getDb()
		.select({
			id: orders.id,
			trackingCode: orders.trackingCode,
			status: orders.status,
			total: orders.total,
			createdAt: orders.createdAt
		})
		.from(orders)
		.where(eq(orders.userId, userId))
		.orderBy(desc(orders.createdAt))
		.limit(50);
}