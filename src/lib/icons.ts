import { Smartphone, Tablet, Laptop, Watch, Headphones, Gamepad2 } from '@lucide/svelte';

const categoryIcons: Record<string, typeof Smartphone> = {
	smartphone: Smartphone,
	tablet: Tablet,
	laptop: Laptop,
	watch: Watch,
	headphones: Headphones,
	gamepad: Gamepad2
};

export function getCategoryIcon(key: string) {
	return categoryIcons[key] ?? Smartphone;
}

export const categoryIconKeys = Object.keys(categoryIcons);