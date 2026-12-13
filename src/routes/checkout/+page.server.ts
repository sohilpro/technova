import { fail, redirect } from '@sveltejs/kit';
import type { Actions } from './$types';
import { createOrder, OrderError } from '#lib/server/queries/orders.js';
import { normalizeDigits } from '#lib/listing.js';

const str = (fd: FormData, key: string) => String(fd.get(key) ?? '').trim();

export const actions: Actions = {
	default: async ({ request, locals }) => {
		const fd = await request.formData();

		const values = {
			name: str(fd, 'name'),
			phone: normalizeDigits(str(fd, 'phone')).replace(/\s|-/g, ''),
			address: str(fd, 'address')
		};

		const errors: Record<string, string> = {};
		if (values.name.length < 3) errors.name = 'نام و نام خانوادگی را کامل وارد کن';
		if (!/^09\d{9}$/.test(values.phone)) errors.phone = 'شماره موبایل معتبر نیست (مثال: 09123456789)';
		if (values.address.length < 10) errors.address = 'آدرس را کامل‌تر وارد کن';

		// آیتم‌های سبد (فقط شناسه و تعداد؛ قیمت از دیتابیس خوانده می‌شود)
		const merged = new Map<number, number>();
		try {
			const raw = JSON.parse(String(fd.get('items') ?? '[]'));
			if (!Array.isArray(raw)) throw new Error();
			for (const r of raw.slice(0, 30)) {
				const id = Number(r?.productId);
				const qty = Number(r?.quantity);
				if (!Number.isInteger(id) || !Number.isInteger(qty) || qty < 1 || qty > 10) throw new Error();
				merged.set(id, Math.min(10, (merged.get(id) ?? 0) + qty));
			}
		} catch {
			errors.items = 'اطلاعات سبد خرید نامعتبر است';
		}
		if (!merged.size && !errors.items) errors.items = 'سبد خرید خالی است';

		if (Object.keys(errors).length) return fail(400, { errors, values });

		let code: string;
		try {
			code = await createOrder({
				...values,
                userId: locals.user?.id,
				items: [...merged].map(([productId, quantity]) => ({ productId, quantity }))
			});
		} catch (e) {
			if (e instanceof OrderError) {
				return fail(409, { errors: { items: e.message } as Record<string, string>, values });
			}
			throw e;
		}

		redirect(303, `/order/${code}`);
	}
};