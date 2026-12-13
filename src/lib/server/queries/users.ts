import { eq } from 'drizzle-orm';
import { getDb, users } from '#lib/server/db/index.js';

export async function findUserByEmail(email: string) {
	const [user] = await getDb().select().from(users).where(eq(users.email, email)).limit(1);
	return user ?? null;
}

export async function createUser(input: { name: string; email: string; passwordHash: string }) {
	const [user] = await getDb()
		.insert(users)
		.values({ ...input, role: 'customer' })
		.returning({ id: users.id });
	return user;
}