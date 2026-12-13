import { browser } from '$app/env';
import { toast } from '#lib/stores/toast.svelte.js';

export type CompareItem = {
	id: number;
	slug: string;
	name: string;
	brand: string;
	price: number;
	image: string | null;
	categoryIcon: string;
};

const KEY = 'technova-compare-v1';
export const MAX_COMPARE = 4;

function isValid(i: unknown): i is CompareItem {
	const x = i as CompareItem;
	return !!x && typeof x.id === 'number' && typeof x.slug === 'string' && typeof x.name === 'string';
}

class CompareStore {
	items = $state<CompareItem[]>([]);
	ready = $state(false);
	count = $derived(this.items.length);

	init() {
		if (!browser || this.ready) return;
		try {
			const raw = localStorage.getItem(KEY);
			if (raw) {
				const parsed = JSON.parse(raw);
				if (Array.isArray(parsed)) this.items = parsed.filter(isValid).slice(0, MAX_COMPARE);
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

	toggle(item: CompareItem) {
		if (!this.ready) this.init();
		if (this.has(item.id)) {
			this.items = this.items.filter((i) => i.id !== item.id);
			this.#save();
			toast.show('از لیست مقایسه حذف شد');
			return;
		}
		if (this.items.length >= MAX_COMPARE) {
			toast.show('حداکثر ۴ کالا را می‌توانید هم‌زمان مقایسه کنید', 'error');
			return;
		}
		this.items = [...this.items, item];
		this.#save();
		toast.show('به لیست مقایسه اضافه شد');
	}

	remove(id: number) {
		this.items = this.items.filter((i) => i.id !== id);
		this.#save();
	}

	clear() {
		this.items = [];
		this.#save();
	}

	href() {
		if (this.items.length === 0) return '/compare';
		return '/compare?ids=' + this.items.map((i) => i.id).join(',');
	}
}

export const compare = new CompareStore();
