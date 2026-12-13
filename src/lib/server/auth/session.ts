import { createHash, randomBytes } from 'node:crypto';
import { eq } from 'drizzle-orm';
import type { Cookies } from '@sveltejs/kit';
import { getDb, sessions, users } from '#lib/server/db/index.js';

export const SESSION_COOKIE = 'session';

const DAY = 86_400_000;
const LIFETIME = 30 * DAY;
const RENEW_BELOW = 15 * DAY;

const hash = (token: string) => createHash('sha256').update(token).digest('hex');

export function setSessionCookie(cookies: Cookies, token: string, expires: Date, url: URL) {
	cookies.set(SESSION_COOKIE, token, {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		secure: url.protocol === 'https:',
		expires
	});
}

export function clearSessionCookie(cookies: Cookies) {
	cookies.delete(SESSION_COOKIE, { path: '/' });
}

export async function createSession(cookies: Cookies, userId: number, url: URL) {
	const token = randomBytes(32).toString('base64url');
	const expiresAt = new Date(Date.now() + LIFETIME);
	await getDb().insert(sessions).values({ id: hash(token), userId, expiresAt });
	setSessionCookie(cookies, token, expiresAt, url);
}

export async function validateSession(token: string) {
	const db = getDb();
	const id = hash(token);

	const [row] = await db
		.select({
			expiresAt: sessions.expiresAt,
			user: { id: users.id, name: users.name, email: users.email, role: users.role }
		})
		.from(sessions)
		.innerJoin(users, eq(users.id, sessions.userId))
		.where(eq(sessions.id, id))
		.limit(1);

	if (!row) return null;

	const left = row.expiresAt.getTime() - Date.now();
	if (left <= 0) {
		await db.delete(sessions).where(eq(sessions.id, id));
		return null;
	}

	let renewedExpires: Date | null = null;
	if (left < RENEW_BELOW) {
		renewedExpires = new Date(Date.now() + LIFETIME);
		await db.update(sessions).set({ expiresAt: renewedExpires }).where(eq(sessions.id, id));
	}

	return { user: row.user, renewedExpires };
}

export async function invalidateSession(token: string) {
	await getDb().delete(sessions).where(eq(sessions.id, hash(token)));
}

/** فقط مسیرهای داخلی سایت مجاز هستند (جلوگیری از open redirect) */
export function safeRedirect(value: string | null, fallback = '/account') {
	return value && value.startsWith('/') && !value.startsWith('//') && !value.includes('\\')
		? value
		: fallback;
}