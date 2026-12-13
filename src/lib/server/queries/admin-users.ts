import { desc, eq, ilike, or, sql } from 'drizzle-orm';
import { getDb, orders, users } from '#lib/server/db/index.js';
import { ADMIN_PAGE_SIZE } from '#lib/admin.js';

const escapeLike = (s: string) => s.replace(/[\\%_]/g, (c) => `\\${c}`);

export async function listAdminUsers(q: string, page: number) {
	const db = getDb();
	const like = q ? `%${escapeLike(q)}%` : null;
	const where = like ? or(ilike(users.name, like), ilike(users.email, like)) : undefined;

	const [items, [{ total }]] = await Promise.all([
		db
			.select({
				id: users.id,
				name: users.name,
				email: users.email,
				role: users.role,
				createdAt: users.createdAt,
				ordersCount: sql<number>`count(${orders.id})::int`
			})
			.from(users)
			.leftJoin(orders, eq(orders.userId, users.id))
			.where(where)
			.groupBy(users.id)
			.orderBy(desc(users.createdAt))
			.limit(ADMIN_PAGE_SIZE)
			.offset((page - 1) * ADMIN_PAGE_SIZE),
		db.select({ total: sql<number>`count(*)::int` }).from(users).where(where)
	]);

	return { items, total };
}

export async function setUserRole(id: number, role: 'customer' | 'admin') {
	await getDb().update(users).set({ role }).where(eq(users.id, id));
}