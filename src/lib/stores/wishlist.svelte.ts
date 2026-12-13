import { browser } from '$app/env';
import type { ProductListItem } from '#lib/types.js';
import { toast } from '#lib/stores/toast.svelte.js';

const KEY = 'technova-wishlist-v1';

function isValid(i: unknown): i is ProductListItem {
	const x = i as ProductListItem;
	return !!x && typeof x.id === 'number' && typeof x.slug === 'string' && typeof x.name === 'string';
}

class WishlistStore {
	items = $state<ProductListItem[]>([]);
	ready = $state(false);
	count = $derived(this.items.length);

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

	has(id: number) {
		return this.items.some((i) => i.id === id);
	}

	toggle(product: ProductListItem) {
		if (!this.ready) this.init();
		if (this.has(product.id)) {
			this.items = this.items.filter((i) => i.id !== product.id);
			this.#save();
			toast.show('از لیست علاقه‌مندی‌ها حذف شد');
		} else {
			this.items = [product, ...this.items];
			this.#save();
			toast.show('به لیست علاقه‌مندی‌ها اضافه شد');
		}
	}

	remove(id: number) {
		this.items = this.items.filter((i) => i.id !== id);
		this.#save();
		toast.show('از لیست علاقه‌مندی‌ها حذف شد');
	}

	clear() {
		this.items = [];
		this.#save();
	}
}

export const wishlist = new WishlistStore();
