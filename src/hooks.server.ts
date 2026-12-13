import { error, redirect } from '@sveltejs/kit';
import type { Handle, ServerInit } from '@sveltejs/kit/hooks';
import { building } from '$app/env';
import { getDb } from '#lib/server/db/index.js';
import { runMigrations } from '#lib/server/db/migrate.js';
import { isEmpty, seedDatabase, ensureAdmin } from '#lib/server/db/seed-data.js';
import {
	SESSION_COOKIE,
	validateSession,
	setSessionCookie,
	clearSessionCookie
} from '#lib/server/auth/session.js';

const PRIVATE_PREFIXES = ['/admin', '/account', '/cart', '/checkout', '/login', '/register', '/order', '/logout'];

export const init: ServerInit = async () => {
	if (building) return;

	await runMigrations();

	const db = getDb();
	if (await isEmpty(db)) {
		await seedDatabase(db);
		console.log('✅ دیتابیس seed شد');
	}

	const adminEmail = await ensureAdmin(db);
	if (adminEmail) console.log(`👤 ادمین ساخته شد: ${adminEmail}`);
};

export const handle: Handle = async ({ event, resolve }) => {
	event.locals.user = null;

	const token = event.cookies.get(SESSION_COOKIE);
	if (token) {
		const result = await validateSession(token);
		if (result) {
			event.locals.user = result.user;
			if (result.renewedExpires) {
				setSessionCookie(event.cookies, token, result.renewedExpires, event.url);
			}
		} else {
			clearSessionCookie(event.cookies);
		}
	}

	const path = event.url.pathname;

	// محافظت از کل بخش ادمین (صفحه‌ها و درخواست‌های POST)
	if (path === '/admin' || path.startsWith('/admin/')) {
		if (!event.locals.user) {
			redirect(303, `/login?redirect=${encodeURIComponent(path + event.url.search)}`);
		}
		if (event.locals.user.role !== 'admin') {
			error(403, 'دسترسی به این بخش برای شما مجاز نیست');
		}
	}

	// هدرهای امنیتی
	const headers: Record<string, string> = {
		'X-Content-Type-Options': 'nosniff',
		'X-Frame-Options': 'SAMEORIGIN',
		'Referrer-Policy': 'strict-origin-when-cross-origin',
		'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
	};
	if (event.url.protocol === 'https:') {
		headers['Strict-Transport-Security'] = 'max-age=31536000; includeSubDomains';
	}
	if (PRIVATE_PREFIXES.some((p) => path === p || path.startsWith(p + '/'))) {
		headers['X-Robots-Tag'] = 'noindex, nofollow';
	}
	event.setHeaders(headers);

	return resolve(event);
};