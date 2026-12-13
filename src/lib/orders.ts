export const ORDER_STATUSES = [
	'pending',
	'paid',
	'processing',
	'shipped',
	'delivered',
	'cancelled'
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const ORDER_STATUS_LABELS: Record<string, string> = {
	pending: 'در انتظار بررسی',
	paid: 'پرداخت شده',
	processing: 'در حال پردازش',
	shipped: 'ارسال شده',
	delivered: 'تحویل داده شده',
	cancelled: 'لغو شده'
};

export const ORDER_STATUS_STYLES: Record<string, string> = {
	pending: 'bg-amber-500/10 text-amber-600',
	paid: 'bg-emerald-500/10 text-emerald-600',
	processing: 'bg-brand-500/10 text-brand-600',
	shipped: 'bg-accent-400/15 text-accent-600',
	delivered: 'bg-emerald-500/10 text-emerald-700',
	cancelled: 'bg-spark-500/10 text-spark-600'
};

/** انتقال‌های مجاز وضعیت؛ «لغو شده» و «تحویل داده شده» نهایی هستند */
export const ORDER_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
	pending: ['paid', 'processing', 'cancelled'],
	paid: ['processing', 'cancelled'],
	processing: ['shipped', 'cancelled'],
	shipped: ['delivered'],
	delivered: [],
	cancelled: []
};

export function isOrderStatus(v: string): v is OrderStatus {
	return (ORDER_STATUSES as readonly string[]).includes(v);
}