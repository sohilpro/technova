import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { hashPassword, verifyPassword } from '#lib/server/auth/password.js';
import { createSession, safeRedirect } from '#lib/server/auth/session.js';
import { isLimited, registerFailure, resetFailures } from '#lib/server/auth/rate-limit.js';
import { findUserByEmail } from '#lib/server/queries/users.js';

export const load: PageServerLoad = ({ locals, url }) => {
	if (locals.user) redirect(303, safeRedirect(url.searchParams.get('redirect')));
};

export const actions: Actions = {
	default: async ({ request, cookies, url, getClientAddress }) => {
		const fd = await request.formData();
		const email = String(fd.get('email') ?? '').trim().toLowerCase();
		const password = String(fd.get('password') ?? '');

		const key = `${getClientAddress()}|${email}`;
		if (isLimited(key)) {
			return fail(429, { message: 'تلاش‌های ناموفق زیاد بود. ده دقیقه دیگر دوباره امتحان کن.', email });
		}

		const user = email ? await findUserByEmail(email) : null;
		let valid = false;
		if (user) {
			valid = await verifyPassword(password, user.passwordHash);
		} else {
			await hashPassword(password); // یکسان‌سازی زمان پاسخ
		}

		if (!user || !valid) {
			registerFailure(key);
			return fail(400, { message: 'ایمیل یا رمز عبور اشتباه است', email });
		}

		resetFailures(key);
		await createSession(cookies, user.id, url);
		redirect(303, safeRedirect(url.searchParams.get('redirect'), user.role === 'admin' ? '/admin' : '/account'));
	}
};