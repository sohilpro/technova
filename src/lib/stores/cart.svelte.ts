import { browser } from '$app/env';
import { toast } from '#lib/stores/toast.svelte.js';

export type CartItem = {
	id: number;
	slug: string;
	name: string;
	brand: string;
	price: number;
	oldPrice: number | null;
	stock: number;
	categoryIcon: string;
	quantity: number;
};

export type CartInput = Omit<CartItem, 'quantity'>;

const KEY = 'technova-cart-v1';
export const MAX_PER_ITEM = 10;

function isValid(i: unknown): i is CartItem {
	const x = i as CartItem;
	return (
		!!x &&
		typeof x.id === 'number' &&
		typeof x.slug === 'string' &&
		typeof x.name === 'string' &&
		typeof x.price === 'number' &&
		typeof x.quantity === 'number' &&
		x.quantity > 0
	);
}

class CartStore {
	items = $state<CartItem[]>([]);
	ready = $state(false);

	count = $derived(this.items.reduce((s, i) => s + i.quantity, 0));
	subtotal = $derived(this.items.reduce((s, i) => s + i.price * i.quantity, 0));
	savings = $derived(
		this.items.reduce(
			(s, i) => s + (i.oldPrice && i.oldPrice > i.price ? (i.oldPrice - i.price) * i.quantity : 0),
			0
		)
	);

	/** حداکثر تعداد مجاز برای یک آیتم */
	limit(item: { stock: number }) {
		return Math.max(1, Math.min(item.stock, MAX_PER_ITEM));
	}

	init() {
		if (!browser || this.ready) return;
		try {
			const raw = localStorage.getItem(KEY);
			if (raw) {
				const parsed = JSON.parse(raw);
				if (Array.isArray(parsed)) this.items = parsed.filter(isValid);
			}
		} catch {}
		this.ready = true;
	}

	#save() {
		try {
			localStorage.setItem(KEY, JSON.stringify(this.items));
		} catch {}
	}

	add(p: CartInput, qty = 1) {
		if (p.stock <= 0) {
			toast.show('این کالا ناموجود است', 'error');
			return;
		}
		const max = this.limit(p);
		const existing = this.items.find((i) => i.id === p.id);

		if (existing) {
			if (existing.quantity >= max) {
				toast.show('به حداکثر تعداد مجاز این کالا رسیده‌ای', 'error');
				return;
			}
			existing.quantity = Math.min(max, existing.quantity + qty);
			existing.price = p.price;
			existing.oldPrice = p.oldPrice;
			existing.stock = p.stock;
		} else {
			this.items.push({
				id: p.id,
				slug: p.slug,
				name: p.name,
				brand: p.brand,
				price: p.price,
				oldPrice: p.oldPrice,
				stock: p.stock,
				categoryIcon: p.categoryIcon,
				quantity: Math.min(max, qty)
			});
		}
		this.#save();
		toast.show('به سبد خرید اضافه شد');
	}

	setQty(id: number, qty: number) {
		const item = this.items.find((i) => i.id === id);
		if (!item) return;
		item.quantity = Math.max(1, Math.min(this.limit(item), qty));
		this.#save();
	}

	remove(id: number) {
		this.items = this.items.filter((i) => i.id !== id);
		this.#save();
	}

	clear() {
		this.items = [];
		this.#save();
	}
}

export const cart = new CartStore();