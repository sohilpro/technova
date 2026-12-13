type Toast = { id: number; message: string; type: 'success' | 'error' };

class ToastStore {
	items = $state<Toast[]>([]);
	#id = 0;

	show(message: string, type: Toast['type'] = 'success', ms = 2500) {
		const id = ++this.#id;
		this.items.push({ id, message, type });
		setTimeout(() => this.dismiss(id), ms);
	}

	dismiss(id: number) {
		this.items = this.items.filter((t) => t.id !== id);
	}
}

export const toast = new ToastStore();