const faNumber = new Intl.NumberFormat('fa-IR');

/** قیمت به تومان با ارقام فارسی و جداکننده هزارگان */
export function formatPrice(toman: number): string {
	return faNumber.format(toman);
}

/** عدد ساده به ارقام فارسی */
export function toFa(n: number): string {
	return faNumber.format(n);
}

/** درصد تخفیف */
export function discountPercent(price: number, oldPrice?: number | null): number {
	if (!oldPrice || oldPrice <= price) return 0;
	return Math.round(((oldPrice - price) / oldPrice) * 100);
}

const faDate = new Intl.DateTimeFormat('fa-IR', { dateStyle: 'medium', timeStyle: 'short' });

/** تاریخ شمسی */
export function formatDate(d: Date | string): string {
	return faDate.format(new Date(d));
}