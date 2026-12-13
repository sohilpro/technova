import { browser } from '$app/env';

type Theme = 'light' | 'dark';

class ThemeStore {
	current = $state<Theme>('light');

	init() {
		if (!browser) return;
		this.current = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
	}

	toggle() {
		this.current = this.current === 'dark' ? 'light' : 'dark';
		document.documentElement.classList.toggle('dark', this.current === 'dark');
		try {
			localStorage.setItem('theme', this.current);
		} catch {}
	}
}

export const theme = new ThemeStore();