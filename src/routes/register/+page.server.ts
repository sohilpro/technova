import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { hashPassword } from '#lib/server/auth/password.js';
import { createSession, safeRedirect } from '#lib/server/auth/session.js';
import { createUser, findUserByEmail } from '#lib/server/queries/users.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const load: PageServerLoad = ({ locals }) => {
	if (locals.user) redirect(303, '/account');
};

export const actions: Actions = {
	default: async ({ request, cookies, url }) => {
		const fd = await request.formData();
		const values = {
			name: String(fd.get('name') ?? '').trim(),
			email: String(fd.get('email') ?? '').trim().toLowerCase()
		};
		const password = String(fd.get('password') ?? '');
		const confirm = String(fd.get('confirm') ?? '');

		const errors: Record<string, string> = {};
		if (values.name.length < 3) errors.name = 'نام را کامل وارد کن';
		if (!EMAIL_RE.test(values.email)) errors.email = 'ایمیل معتبر نیست';
		if (password.length < 8) errors.password = 'رمز عبور حداقل ۸ کاراکتر باشد';
		else if (password !== confirm) errors.confirm = 'تکرار رمز عبور مطابقت ندارد';

		if (!errors.email && (await findUserByEmail(values.email))) {
			errors.email = 'با این ایمیل قبلاً ثبت‌نام شده است';
		}
		if (Object.keys(errors).length) return fail(400, { errors, values });

		let userId: number;
		try {
			const user = await createUser({
				name: values.name,
				email: values.email,
				passwordHash: await hashPassword(password)
			});
			userId = user.id;
		} catch (e) {
			const code = (e as { code?: string; cause?: { code?: string } })?.code ??
				(e as { cause?: { code?: string } })?.cause?.code;
			if (code === '23505') {
				return fail(400, {
					errors: { email: 'با این ایمیل قبلاً ثبت‌نام شده است' } as Record<string, string>,
					values
				});
			}
			throw e;
		}

		await createSession(cookies, userId, url);
		redirect(303, safeRedirect(url.searchParams.get('redirect')));
	}
};